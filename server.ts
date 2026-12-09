import express from 'express';
import fs from 'fs';
import http from 'http';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { WebSocket, WebSocketServer } from 'ws';
import { ExamSqliteDatabase, SQLITE_DB_PATH } from './sqliteDb.ts';
import type {
  ExamResultRecord,
  LiveStudentProgress,
  NetworkInfoResponse,
} from './src/types/liveSync.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const portFlagIdx = process.argv.indexOf('--port');
const cliPort =
  portFlagIdx !== -1 && process.argv[portFlagIdx + 1]
    ? Number(process.argv[portFlagIdx + 1])
    : NaN;
const PORT =
  Number.isFinite(cliPort) && cliPort > 0
    ? cliPort
    : Number(process.env.PORT) || 3000;
const DIST_DIR = path.join(__dirname, 'dist');
const DIST_INDEX = path.join(DIST_DIR, 'index.html');

function getLocalNetworkUrls(port: number): { primaryUrl: string; urls: string[] } {
  const interfaces = os.networkInterfaces();
  const candidates: Array<{ address: string; priority: number }> = [];

  for (const [name, addrs] of Object.entries(interfaces)) {
    if (!addrs) continue;
    for (const addr of addrs) {
      if (
        addr.family !== 'IPv4' ||
        addr.internal ||
        addr.address.startsWith('169.254.')
      ) {
        continue;
      }
      let priority = 3;
      const lower = name.toLowerCase();
      if (lower.includes('wi-fi') || lower.includes('wifi') || lower.includes('wlan')) {
        priority = 0;
      } else if (addr.address.startsWith('192.168.')) {
        priority = 1;
      } else if (addr.address.startsWith('10.') || addr.address.startsWith('172.')) {
        priority = 2;
      }
      candidates.push({ address: addr.address, priority });
    }
  }

  candidates.sort((a, b) => a.priority - b.priority);
  const urls = Array.from(
    new Set(candidates.map((c) => `http://${c.address}:${port}`))
  );
  const primaryUrl = urls[0] ?? `http://localhost:${port}`;
  if (urls.length === 0) {
    urls.push(`http://localhost:${port}`);
  }
  return { primaryUrl, urls };
}

function computeGradeLabelServer(score: number): string {
  if (score >= 90) return 'A (Sangat Baik)';
  if (score >= 75) return 'B (Baik)';
  if (score >= 60) return 'C (Cukup)';
  return 'D (Perlu Bimbingan)';
}

function sanitizeClientIp(rawIp: string | undefined): string {
  if (!rawIp) return '';
  return rawIp.replace(/^::ffff:/, '');
}

const db = new ExamSqliteDatabase();
const liveStudents = new Map<string, LiveStudentProgress>();

interface TrackedSocket extends WebSocket {
  clientRole?: 'teacher' | 'student';
  clientId?: string;
  clientIp?: string;
  isAlive?: boolean;
}

function getSortedLiveStudents(): LiveStudentProgress[] {
  return Array.from(liveStudents.values()).sort(
    (a, b) => b.lastSeenAt - a.lastSeenAt
  );
}

function broadcastToTeachers(wss: WebSocketServer, payload: unknown): void {
  const encoded = JSON.stringify(payload);
  wss.clients.forEach((client) => {
    const tracked = client as TrackedSocket;
    if (
      tracked.readyState === WebSocket.OPEN &&
      tracked.clientRole === 'teacher'
    ) {
      tracked.send(encoded);
    }
  });
}

function upsertExamResult(
  wss: WebSocketServer,
  incoming: ExamResultRecord
): { record: ExamResultRecord; created: boolean } {
  const { record: normalized, created } = db.insertExamResultIfNew(incoming);
  if (!created) {
    return { record: normalized, created: false };
  }

  if (normalized.clientId) {
    const prevLive = liveStudents.get(normalized.clientId);
    liveStudents.set(normalized.clientId, {
      clientId: normalized.clientId,
      studentName: normalized.studentName,
      absen: normalized.absen,
      kelas: normalized.kelas,
      subject: normalized.subject,
      subjectShort: normalized.subjectShort,
      quizMode: normalized.quizMode,
      answeredCount: normalized.mcTotal + normalized.essayTotal,
      totalQuestions: normalized.mcTotal + normalized.essayTotal,
      remainingSeconds: prevLive?.remainingSeconds ?? 0,
      status: 'completed',
      lastSeenAt: Date.now(),
      ipAddress: prevLive?.ipAddress,
    });
  }

  broadcastToTeachers(wss, {
    type: 'result:created',
    result: normalized,
    liveStudents: getSortedLiveStudents(),
  });

  return { record: normalized, created: true };
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '5mb' }));

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (req, socket, head) => {
    try {
      const reqUrl = new URL(
        req.url ?? '/',
        `http://${req.headers.host || 'localhost'}`
      );
      if (reqUrl.pathname === '/ws') {
        wss.handleUpgrade(req, socket, head, (ws) => {
          wss.emit('connection', ws, req);
        });
      } else {
        socket.destroy();
      }
    } catch {
      socket.destroy();
    }
  });

  wss.on('connection', (ws: WebSocket, req) => {
    const tracked = ws as TrackedSocket;
    const reqUrl = new URL(req.url ?? '/ws', `http://${req.headers.host || 'localhost'}`);
    const roleParam = reqUrl.searchParams.get('role');
    tracked.clientRole = roleParam === 'teacher' ? 'teacher' : 'student';
    tracked.clientId = reqUrl.searchParams.get('clientId') || undefined;
    tracked.clientIp = sanitizeClientIp(req.socket.remoteAddress);
    tracked.isAlive = true;

    if (tracked.clientRole === 'teacher') {
      tracked.send(
        JSON.stringify({
          type: 'init',
          results: db.getAllExamResults(),
          liveStudents: getSortedLiveStudents(),
        })
      );
    }

    tracked.on('pong', () => {
      tracked.isAlive = true;
    });

    tracked.on('message', (rawData) => {
      try {
        const msg = JSON.parse(rawData.toString()) as {
          type?: string;
          payload?: Record<string, unknown>;
        };
        if (!msg || typeof msg !== 'object') return;

        if (msg.type === 'student:progress' && msg.payload) {
          const p = msg.payload;
          const clientId = String(p.clientId || tracked.clientId || '');
          if (!clientId) return;
          tracked.clientId = clientId;
          const progress: LiveStudentProgress = {
            clientId,
            studentName: String(p.studentName || '').trim() || 'Peserta Siswa',
            absen: String(p.absen || '').trim() || '-',
            kelas: String(p.kelas || '').trim() || '-',
            subject: String(p.subject || ''),
            subjectShort: String(p.subjectShort || ''),
            quizMode: p.quizMode === 'practice' ? 'practice' : 'exam',
            answeredCount: Number(p.answeredCount) || 0,
            totalQuestions: Number(p.totalQuestions) || 0,
            remainingSeconds: Number(p.remainingSeconds) || 0,
            status: p.status === 'completed' ? 'completed' : 'in_progress',
            lastSeenAt: Date.now(),
            ipAddress: tracked.clientIp,
          };
          liveStudents.set(clientId, progress);
          broadcastToTeachers(wss, {
            type: 'live:state',
            liveStudents: getSortedLiveStudents(),
          });
        } else if (msg.type === 'result:submit' && msg.payload) {
          const incoming = msg.payload as unknown as ExamResultRecord;
          if (incoming && typeof incoming.id === 'string' && incoming.id) {
            upsertExamResult(wss, incoming);
          }
        }
      } catch {
        // ignore malformed frames
      }
    });
  });

  // Keep WebSocket connections clean and prune stale in-progress sessions
  const cleanupTimer = setInterval(() => {
    wss.clients.forEach((client) => {
      const tracked = client as TrackedSocket;
      if (tracked.isAlive === false) {
        tracked.terminate();
        return;
      }
      tracked.isAlive = false;
      tracked.ping();
    });

    const now = Date.now();
    let changed = false;
    for (const [id, entry] of liveStudents.entries()) {
      const maxIdleMs = entry.status === 'completed' ? 30 * 60 * 1000 : 2 * 60 * 1000;
      if (now - entry.lastSeenAt > maxIdleMs) {
        liveStudents.delete(id);
        changed = true;
      }
    }
    if (changed) {
      broadcastToTeachers(wss, {
        type: 'live:state',
        liveStudents: getSortedLiveStudents(),
      });
    }
  }, 15000);

  server.on('close', () => {
    clearInterval(cleanupTimer);
  });

  // API Routes (backed by SQLite)
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      mode: 'lan-server',
      storageEngine: 'sqlite',
      dbFileName: path.basename(SQLITE_DB_PATH),
      resultsCount: db.getResultsCount(),
    });
  });

  app.get('/api/network-info', (_req, res) => {
    const { primaryUrl, urls } = getLocalNetworkUrls(PORT);
    const payload: NetworkInfoResponse = {
      port: PORT,
      hostname: os.hostname(),
      primaryUrl,
      urls,
      resultsCount: db.getResultsCount(),
      liveCount: liveStudents.size,
      storageEngine: 'sqlite',
      dbFileName: path.basename(SQLITE_DB_PATH),
    };
    res.json(payload);
  });

  app.get('/api/results', (_req, res) => {
    res.json({
      results: db.getAllExamResults(),
      liveStudents: getSortedLiveStudents(),
    });
  });

  app.post('/api/results', (req, res) => {
    const incoming = req.body as ExamResultRecord | undefined;
    if (!incoming || typeof incoming !== 'object' || !incoming.id || !incoming.subject) {
      res.status(400).json({ error: 'Data hasil ujian tidak valid.' });
      return;
    }
    const { record, created } = upsertExamResult(wss, incoming);
    res.status(created ? 201 : 200).json({ ok: true, created, result: record });
  });

  app.patch('/api/results/:id/essay', (req, res) => {
    const { id } = req.params;
    const { itemKey, isCorrect, mcTotalPoints, essayTotalPoints } = req.body as {
      itemKey?: string;
      isCorrect?: boolean;
      mcTotalPoints?: number;
      essayTotalPoints?: number;
    };

    const current = db.getExamResultById(id);
    if (!current) {
      res.status(404).json({ error: 'Hasil ujian tidak ditemukan.' });
      return;
    }

    const updatedItems = current.items.map((item) =>
      item.key === itemKey && item.section === 'Isian Singkat'
        ? { ...item, isCorrect: Boolean(isCorrect) }
        : item
    );

    const essayItems = updatedItems.filter((i) => i.section === 'Isian Singkat');
    const essayRight = essayItems.filter((i) => i.isCorrect).length;
    const inferredEssayTotalPts =
      typeof essayTotalPoints === 'number'
        ? essayTotalPoints
        : current.subject === 'inggris'
          ? 40
          : 30;
    const inferredMcTotalPts =
      typeof mcTotalPoints === 'number'
        ? mcTotalPoints
        : current.subject === 'inggris'
          ? 60
          : 70;

    const mcPoints =
      current.mcTotal > 0
        ? Math.round((current.mcRight / current.mcTotal) * inferredMcTotalPts)
        : current.mcPoints;
    const essayPoints =
      essayItems.length > 0
        ? Math.round((essayRight / essayItems.length) * inferredEssayTotalPts)
        : 0;
    const finalScore = mcPoints + essayPoints;

    const updated: ExamResultRecord = {
      ...current,
      essayRight,
      mcPoints,
      essayPoints,
      finalScore,
      gradeLabel: computeGradeLabelServer(finalScore),
      items: updatedItems,
    };

    db.updateExamResultScore(updated);

    broadcastToTeachers(wss, {
      type: 'result:updated',
      result: updated,
    });

    res.json({ ok: true, result: updated });
  });

  app.delete('/api/results/:id', (req, res) => {
    const { id } = req.params;
    const deleted = db.deleteExamResultById(id);
    if (!deleted) {
      res.status(404).json({ error: 'Data tidak ditemukan.' });
      return;
    }
    broadcastToTeachers(wss, { type: 'result:deleted', id });
    res.json({ ok: true });
  });

  app.delete('/api/results', (_req, res) => {
    db.clearAllExamResults();
    broadcastToTeachers(wss, { type: 'results:cleared' });
    res.json({ ok: true });
  });

  app.get('/api/results/export.csv', (_req, res) => {
    const allResults = db.getAllExamResults();
    const headers = [
      'Waktu Selesai',
      'Mata Pelajaran',
      'Nama Siswa',
      'Nomor Absen',
      'Kelas',
      'Mode',
      'Benar PG',
      'Total PG',
      'Poin PG',
      'Benar Isian',
      'Total Isian',
      'Poin Isian',
      'Nilai Akhir',
      'Predikat',
      'Ringkasan PG',
      'Ringkasan Isian',
    ];
    const escapeCell = (val: string) => `"${String(val).replace(/"/g, '""')}"`;
    const rows = allResults.map((r) => [
      new Intl.DateTimeFormat('id-ID', {
        dateStyle: 'short',
        timeStyle: 'short',
      }).format(new Date(r.completedAt)),
      r.subjectShort,
      r.studentName,
      r.absen,
      r.kelas,
      r.quizMode === 'exam' ? 'Ujian (PAS)' : 'Latihan',
      String(r.mcRight),
      String(r.mcTotal),
      String(r.mcPoints),
      String(r.essayRight),
      String(r.essayTotal),
      String(r.essayPoints),
      String(r.finalScore),
      r.gradeLabel,
      r.mcSummary,
      r.essaySummary,
    ]);
    const csv =
      '\uFEFF' +
      [headers, ...rows].map((row) => row.map(escapeCell).join(',')).join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="Rekap_Nilai_SLB_Putera_Bangsa.csv"`
    );
    res.send(csv);
  });

  app.get('/api/database/download', (_req, res) => {
    try {
      db.checkpointForBackup();
      if (!fs.existsSync(SQLITE_DB_PATH)) {
        res.status(404).json({ error: 'File database SQLite belum tersedia.' });
        return;
      }
      res.download(SQLITE_DB_PATH, 'ujian-slb.db');
    } catch {
      res.status(500).json({ error: 'Gagal menyiapkan cadangan database.' });
    }
  });

  app.get('/api/overrides', (_req, res) => {
    res.json({ overrides: db.getAllTeacherOverrides() });
  });

  app.put('/api/overrides', (req, res) => {
    const incoming = req.body as { overrides?: Record<string, unknown> } | undefined;
    if (!incoming || !incoming.overrides || typeof incoming.overrides !== 'object') {
      res.status(400).json({ error: 'Format overrides tidak valid.' });
      return;
    }
    db.replaceAllTeacherOverrides(incoming.overrides);
    res.json({ ok: true, overrides: incoming.overrides });
  });

  // Mount Vite middleware in dev mode, or static dist in production
  const isDevLifecycle = process.env.npm_lifecycle_event === 'dev';
  const hasDist = fs.existsSync(DIST_INDEX);
  const useViteMiddleware =
    isDevLifecycle || (process.env.NODE_ENV !== 'production' && !hasDist);

  if (useViteMiddleware) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR));
    app.get('*', (_req, res) => {
      res.sendFile(DIST_INDEX);
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    const { primaryUrl, urls } = getLocalNetworkUrls(PORT);
    console.log(`\n================================================`);
    console.log(`  Server Ujian SLB Putera Bangsa (SQLite) Aktif!`);
    console.log(`  Di Laptop Guru   : http://localhost:${PORT}`);
    console.log(`  Untuk Murid WiFi : ${primaryUrl}`);
    if (urls.length > 1) {
      console.log(`  Alamat Lainnya   : ${urls.slice(1).join(', ')}`);
    }
    console.log(`  Database SQLite  : ${SQLITE_DB_PATH}`);
    console.log(`================================================\n`);
  });
}

startServer().catch((err) => {
  console.error('Gagal menjalankan server:', err);
  process.exit(1);
});
