import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Database,
  Download,
  Eye,
  FileDown,
  RefreshCw,
  Search,
  Trash2,
  Users,
  Wifi,
  X,
  XCircle,
} from 'lucide-react';
import { SUBJECT_EXAMS, SubjectId } from '../data/questions';
import { downloadResultsPdf } from '../services/pdfReport';
import {
  buildWsUrl,
  clearAllResultsOnServer,
  deleteResultOnServer,
  fetchNetworkInfo,
  fetchTeacherResults,
  updateEssayScoreOnServer,
} from '../services/liveExamClient';
import type {
  ExamResultRecord,
  LiveStudentProgress,
  NetworkInfoResponse,
} from '../types/liveSync';
import { formatRemainingTime } from '../utils/sessionStorage';

interface TeacherLiveMonitorProps {
  serverAvailable: boolean;
}

export function TeacherLiveMonitor({ serverAvailable }: TeacherLiveMonitorProps) {
  const [networkInfo, setNetworkInfo] = useState<NetworkInfoResponse | null>(null);
  const [results, setResults] = useState<ExamResultRecord[]>([]);
  const [liveStudents, setLiveStudents] = useState<LiveStudentProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [wsConnected, setWsConnected] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedResult, setSelectedResult] = useState<ExamResultRecord | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [updatingEssayKey, setUpdatingEssayKey] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);

  const loadSnapshot = async () => {
    setIsLoading(true);
    const [net, data] = await Promise.all([
      fetchNetworkInfo(),
      fetchTeacherResults(),
    ]);
    if (net) setNetworkInfo(net);
    if (data) {
      setResults(data.results);
      setLiveStudents(data.liveStudents);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (!serverAvailable) {
      setIsLoading(false);
      return;
    }

    void loadSnapshot();

    let closedByEffect = false;
    let reconnectTimer: number | null = null;
    let attempt = 0;

    const connect = () => {
      if (closedByEffect) return;
      try {
        const ws = new WebSocket(buildWsUrl({ role: 'teacher' }));
        wsRef.current = ws;

        ws.onopen = () => {
          attempt = 0;
          setWsConnected(true);
        };

        ws.onmessage = (event) => {
          try {
            const msg = JSON.parse(String(event.data)) as {
              type?: string;
              results?: ExamResultRecord[];
              liveStudents?: LiveStudentProgress[];
              result?: ExamResultRecord;
              id?: string;
            };
            if (!msg || typeof msg !== 'object') return;

            if (msg.type === 'init') {
              if (Array.isArray(msg.results)) setResults(msg.results);
              if (Array.isArray(msg.liveStudents)) setLiveStudents(msg.liveStudents);
            } else if (msg.type === 'live:state') {
              if (Array.isArray(msg.liveStudents)) setLiveStudents(msg.liveStudents);
            } else if (msg.type === 'result:created' && msg.result) {
              const incoming = msg.result;
              setResults((prev) => {
                if (prev.some((r) => r.id === incoming.id)) return prev;
                return [incoming, ...prev];
              });
              if (Array.isArray(msg.liveStudents)) setLiveStudents(msg.liveStudents);
            } else if (msg.type === 'result:updated' && msg.result) {
              const updated = msg.result;
              setResults((prev) =>
                prev.map((r) => (r.id === updated.id ? updated : r))
              );
              setSelectedResult((prev) =>
                prev && prev.id === updated.id ? updated : prev
              );
            } else if (msg.type === 'result:deleted' && msg.id) {
              setResults((prev) => prev.filter((r) => r.id !== msg.id));
              setSelectedResult((prev) =>
                prev && prev.id === msg.id ? null : prev
              );
            } else if (msg.type === 'results:cleared') {
              setResults([]);
              setSelectedResult(null);
            }
          } catch {
            // ignore malformed messages
          }
        };

        ws.onclose = () => {
          setWsConnected(false);
          if (wsRef.current === ws) {
            wsRef.current = null;
          }
          if (!closedByEffect) {
            const delay = Math.min(15000, 2000 * Math.pow(1.5, attempt));
            attempt += 1;
            reconnectTimer = window.setTimeout(connect, delay);
          }
        };

        ws.onerror = () => {
          // handled via onclose
        };
      } catch {
        // ignore WebSocket construction errors
      }
    };

    connect();

    return () => {
      closedByEffect = true;
      if (reconnectTimer !== null) window.clearTimeout(reconnectTimer);
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [serverAvailable]);

  const activeStudents = useMemo(
    () => liveStudents.filter((s) => s.status === 'in_progress'),
    [liveStudents]
  );

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return results.filter((r) => {
      if (subjectFilter !== 'all' && r.subject !== subjectFilter) return false;
      if (!q) return true;
      return (
        r.studentName.toLowerCase().includes(q) ||
        r.kelas.toLowerCase().includes(q) ||
        r.absen.toLowerCase().includes(q) ||
        r.subjectShort.toLowerCase().includes(q)
      );
    });
  }, [results, subjectFilter, searchQuery]);

  const averageScore = useMemo(() => {
    if (filteredResults.length === 0) return null;
    const sum = filteredResults.reduce((acc, item) => acc + item.finalScore, 0);
    return Math.round(sum / filteredResults.length);
  }, [filteredResults]);

  const handleCopyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDeleteRow = async (id: string) => {
    const ok = await deleteResultOnServer(id);
    if (ok) {
      setResults((prev) => prev.filter((r) => r.id !== id));
      if (selectedResult?.id === id) setSelectedResult(null);
    }
  };

  const handleClearAll = async () => {
    const ok = await clearAllResultsOnServer();
    if (ok) {
      setResults([]);
      setSelectedResult(null);
      setConfirmClearAll(false);
    }
  };

  const handleToggleEssayItem = async (
    result: ExamResultRecord,
    itemKey: string,
    nextCorrect: boolean
  ) => {
    const cfg = SUBJECT_EXAMS[result.subject as SubjectId];
    setUpdatingEssayKey(itemKey);
    const updated = await updateEssayScoreOnServer({
      resultId: result.id,
      itemKey,
      isCorrect: nextCorrect,
      mcTotalPoints: cfg?.mcTotalPoints ?? (result.subject === 'inggris' ? 60 : 70),
      essayTotalPoints:
        cfg?.essayTotalPoints ?? (result.subject === 'inggris' ? 40 : 30),
    });
    setUpdatingEssayKey(null);
    if (updated) {
      setSelectedResult(updated);
      setResults((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    }
  };

  const handleDownloadStudentPdf = (r: ExamResultRecord) => {
    const formattedDate = new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(new Date(r.completedAt));
    downloadResultsPdf({
      subjectName: r.subjectName,
      subjectShort: r.subjectShort,
      studentName: r.studentName,
      absen: r.absen,
      kelas: r.kelas,
      modeLabel: r.quizMode === 'exam' ? 'Ujian (PAS)' : 'Latihan',
      completedAtText: formattedDate,
      mcRight: r.mcRight,
      mcTotal: r.mcTotal,
      mcPoints: r.mcPoints,
      essayRight: r.essayRight,
      essayTotal: r.essayTotal,
      essayPoints: r.essayPoints,
      finalScore: r.finalScore,
      gradeLabel: r.gradeLabel,
      items: r.items,
    });
  };

  const handleDownloadFilteredCsv = () => {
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
    const rows = filteredResults.map((r) => [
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
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Rekap_Nilai_SLB_Putera_Bangsa.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!serverAvailable) {
    return (
      <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
        <div className="flex items-start gap-3">
          <Wifi className="mt-0.5 h-6 w-6 text-amber-700 shrink-0" />
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Mode Server Laptop Guru (WiFi Router) Belum Aktif
            </h2>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              Saat ini aplikasi sedang dibuka dari hosting statis (misalnya Netlify),
              sehingga belum terhubung ke server lokal di laptop guru.
            </p>
            <div className="mt-4 rounded-xl border border-amber-200 bg-white p-4 text-sm text-slate-700 space-y-2">
              <p className="font-bold text-slate-900">
                Cara memakai di sekolah lewat WiFi Router (tanpa internet):
              </p>
              <ol className="list-decimal pl-5 space-y-1.5">
                <li>
                  Jalankan aplikasi utama di laptop guru dengan klik ganda file{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold">
                    JALANKAN-UJIAN-WINDOWS.bat
                  </code>{' '}
                  (atau{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold">
                    npm start
                  </code>
                  ).
                </li>
                <li>
                  Pastikan laptop guru dan semua komputer murid terhubung ke WiFi
                  router yang sama.
                </li>
                <li>
                  Alamat WiFi laptop guru (misal{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold">
                    http://192.168.1.x:3000
                  </code>
                  ) akan muncul otomatis di halaman ini agar bisa dibuka dari komputer
                  murid, dan nilai ujian akan masuk otomatis tanpa simpan manual.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const displayUrl = networkInfo?.primaryUrl || window.location.origin;

  return (
    <div className="mt-6 space-y-6">
      {/* WiFi Router Connection Card */}
      <section className="rounded-2xl border border-teal-200 bg-white p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-800">
              <Wifi className="h-4 w-4" />
              <span>
                {wsConnected
                  ? 'Terhubung Live ke Server Laptop Guru'
                  : 'Menghubungkan ke Server Laptop Guru...'}
              </span>
            </div>
            <h2 className="mt-1.5 font-display text-xl font-bold text-slate-900">
              Alamat untuk Komputer Murid (Jalur WiFi Router)
            </h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Pastikan laptop ini dan komputer murid terhubung ke WiFi router yang sama.
              Minta murid membuka alamat di samping pada browser Chrome/Edge. Nilai
              otomatis masuk dan tersimpan di laptop ini begitu murid selesai
              mengerjakan.
            </p>
          </div>

          <div className="flex flex-col items-stretch gap-2 rounded-xl border border-teal-200 bg-teal-50/70 p-4 sm:min-w-[300px]">
            <span className="text-xs font-semibold text-teal-800">
              Ketik alamat ini di komputer murid:
            </span>
            <div className="flex items-center justify-between gap-2 rounded-lg border border-teal-200 bg-white px-3 py-2">
              <span className="font-mono text-sm font-bold text-slate-900 select-all break-all">
                {displayUrl}
              </span>
              <button
                type="button"
                onClick={() => void handleCopyUrl(displayUrl)}
                className="inline-flex items-center gap-1 rounded-md bg-teal-700 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Disalin
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Salin
                  </>
                )}
              </button>
            </div>
            {networkInfo && networkInfo.urls.length > 1 && (
              <p className="text-[11px] text-slate-600">
                Alternatif IP: {networkInfo.urls.slice(1).join(', ')}
              </p>
            )}
          </div>
        </div>

        {/* Summary Metrics */}
        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
            <dt className="text-xs font-medium text-slate-500">
              Murid Sedang Mengerjakan
            </dt>
            <dd className="mt-1 font-display text-2xl font-bold text-teal-800 tabular-nums">
              {activeStudents.length} Siswa
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
            <dt className="text-xs font-medium text-slate-500">
              Total Hasil Ujian Masuk
            </dt>
            <dd className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
              {results.length} Nilai
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
            <dt className="text-xs font-medium text-slate-500">
              Rata-rata Nilai (Tampil)
            </dt>
            <dd className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
              {averageScore !== null ? averageScore : '-'}
            </dd>
          </div>
        </dl>
      </section>

      {/* Live Active Students Section */}
      {activeStudents.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-teal-700" />
              <h3 className="font-display text-lg font-bold text-slate-900">
                Sedang Mengerjakan Sekarang ({activeStudents.length})
              </h3>
            </div>
            <span className="text-xs font-medium text-slate-500">
              Memperbarui otomatis tiap jawaban
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {activeStudents.map((s) => {
              const pct =
                s.totalQuestions > 0
                  ? Math.round((s.answeredCount / s.totalQuestions) * 100)
                  : 0;
              return (
                <div
                  key={s.clientId}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900">
                        {s.studentName}
                      </p>
                      <p className="text-xs text-slate-500">
                        Kelas {s.kelas} · Absen {s.absen}
                      </p>
                    </div>
                    <span className="rounded-md bg-teal-50 px-2 py-0.5 text-xs font-bold text-teal-800 whitespace-nowrap">
                      {s.subjectShort}
                    </span>
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                      <span>
                        Terjawab {s.answeredCount}/{s.totalQuestions} soal
                      </span>
                      <span>Sisa {formatRemainingTime(s.remainingSeconds)}</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-teal-600 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Collected Results Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Rekap Nilai Siswa Otomatis
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Semua nilai tersimpan otomatis di database SQLite laptop guru (
              <span className="font-semibold text-slate-700">
                {networkInfo?.dbFileName || 'ujian-slb.db'}
              </span>
              ) dan siap diekspor ke Excel/CSV atau PDF.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void loadSnapshot()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              Segarkan
            </button>

            <a
              href="/api/database/download"
              download="ujian-slb.db"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              <Database className="h-3.5 w-3.5 text-teal-700" />
              Cadangkan SQLite (.db)
            </a>

            {filteredResults.length > 0 && (
              <button
                type="button"
                onClick={handleDownloadFilteredCsv}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-800 whitespace-nowrap cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Unduh Rekap Excel (CSV)
              </button>
            )}

            {results.length > 0 && !confirmClearAll && (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 whitespace-nowrap cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Bersihkan
              </button>
            )}

            {confirmClearAll && (
              <div className="flex items-center gap-1.5 rounded-xl border border-red-300 bg-red-50 px-2.5 py-1.5">
                <span className="text-xs font-semibold text-red-800">
                  Hapus semua {results.length} nilai?
                </span>
                <button
                  type="button"
                  onClick={() => void handleClearAll()}
                  className="rounded-lg bg-red-700 px-2.5 py-1 text-xs font-bold text-white hover:bg-red-800 cursor-pointer"
                >
                  Ya, Hapus
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama siswa, kelas, atau absen..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
            />
          </div>
          <select
            value={subjectFilter}
            onChange={(e) =>
              setSubjectFilter(e.target.value as 'all' | SubjectId)
            }
            aria-label="Filter mata pelajaran"
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="all">Semua Mata Pelajaran</option>
            {(Object.keys(SUBJECT_EXAMS) as SubjectId[]).map((id) => (
              <option key={id} value={id}>
                {SUBJECT_EXAMS[id].shortLabel} — {SUBJECT_EXAMS[id].subjectName}
              </option>
            ))}
          </select>
        </div>

        {filteredResults.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-10 text-center">
            <p className="text-sm font-semibold text-slate-700">
              {results.length === 0
                ? 'Belum ada nilai ujian yang masuk.'
                : 'Tidak ada data yang cocok dengan pencarian atau filter mapel.'}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Begitu murid menekan &ldquo;Selesai Ujian&rdquo; (atau waktu ujian habis),
              nilainya langsung muncul di tabel ini secara otomatis.
            </p>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Siswa</th>
                  <th className="px-4 py-3">Kelas</th>
                  <th className="px-4 py-3">Mapel</th>
                  <th className="px-4 py-3 text-center">PG</th>
                  <th className="px-4 py-3 text-center">Isian</th>
                  <th className="px-4 py-3 text-center">Nilai Akhir</th>
                  <th className="px-4 py-3">Waktu Selesai</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredResults.map((r) => {
                  const timeStr = new Intl.DateTimeFormat('id-ID', {
                    dateStyle: 'short',
                    timeStyle: 'short',
                  }).format(new Date(r.completedAt));
                  return (
                    <tr key={r.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-900">
                          {r.studentName}
                        </p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          Absen {r.absen} ·{' '}
                          {r.quizMode === 'exam' ? 'Ujian' : 'Latihan'}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-slate-700 whitespace-nowrap">
                        {r.kelas}
                      </td>
                      <td className="px-4 py-3 font-semibold text-teal-800 whitespace-nowrap">
                        {r.subjectShort}
                      </td>
                      <td className="px-4 py-3 text-center tabular-nums text-slate-700 whitespace-nowrap">
                        {r.mcRight}/{r.mcTotal}
                      </td>
                      <td className="px-4 py-3 text-center tabular-nums text-slate-700 whitespace-nowrap">
                        {r.essayRight}/{r.essayTotal}
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-teal-50 px-2.5 py-1 font-display text-sm font-extrabold text-teal-900 tabular-nums">
                          {r.finalScore}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-slate-500">
                          {r.gradeLabel}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500 tabular-nums whitespace-nowrap">
                        {timeStr}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedResult(r)}
                            title="Lihat detail jawaban & koreksi isian"
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Detail
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDownloadStudentPdf(r)}
                            title="Unduh PDF siswa"
                            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 hover:bg-slate-50 cursor-pointer"
                          >
                            <FileDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteRow(r.id)}
                            title="Hapus baris nilai ini"
                            className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-700 hover:bg-red-100 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Student Detail & Manual Essay Correction Modal */}
      {selectedResult && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-detail-title"
        >
          <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <h2
                  id="student-detail-title"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Detail Jawaban: {selectedResult.studentName}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Kelas {selectedResult.kelas} · Absen {selectedResult.absen} ·{' '}
                  {selectedResult.subjectName} · Nilai Akhir:{' '}
                  <strong className="text-teal-800">
                    {selectedResult.finalScore} ({selectedResult.gradeLabel})
                  </strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedResult(null)}
                aria-label="Tutup detail jawaban"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-5 space-y-4">
              <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center">
                <div>
                  <span className="text-xs text-slate-500">Pilihan Ganda</span>
                  <p className="font-display text-base font-bold text-slate-900 tabular-nums">
                    {selectedResult.mcRight}/{selectedResult.mcTotal} (
                    {selectedResult.mcPoints} poin)
                  </p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Isian Singkat</span>
                  <p className="font-display text-base font-bold text-slate-900 tabular-nums">
                    {selectedResult.essayRight}/{selectedResult.essayTotal} (
                    {selectedResult.essayPoints} poin)
                  </p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Nilai Akhir</span>
                  <p className="font-display text-base font-extrabold text-teal-800 tabular-nums">
                    {selectedResult.finalScore} Poin
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {selectedResult.items.map((item) => {
                  const isEssay = item.section === 'Isian Singkat';
                  return (
                    <div
                      key={item.key}
                      className={`rounded-xl border p-3.5 ${
                        item.isCorrect
                          ? 'border-emerald-200 bg-white'
                          : 'border-red-200 bg-red-50/30'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-600">
                          {item.section} No. {item.no} · {item.topic}
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-bold ${
                              item.isCorrect ? 'text-emerald-700' : 'text-red-700'
                            }`}
                          >
                            {item.isCorrect ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Benar
                              </>
                            ) : (
                              <>
                                <XCircle className="h-3.5 w-3.5" />
                                Salah
                              </>
                            )}
                          </span>
                          {isEssay && (
                            <button
                              type="button"
                              disabled={updatingEssayKey === item.key}
                              onClick={() =>
                                void handleToggleEssayItem(
                                  selectedResult,
                                  item.key,
                                  !item.isCorrect
                                )
                              }
                              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
                            >
                              {item.isCorrect ? 'Ubah ke Salah' : 'Tandai Benar'}
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {item.question}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs">
                        <span className="text-slate-600">
                          Jawaban siswa:{' '}
                          <strong
                            className={
                              item.isCorrect ? 'text-emerald-800' : 'text-red-800'
                            }
                          >
                            {item.chosenText}
                          </strong>
                        </span>
                        <span className="text-slate-600">
                          Kunci:{' '}
                          <strong className="text-emerald-800">
                            {item.correctText}
                          </strong>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-3">
              <button
                type="button"
                onClick={() => handleDownloadStudentPdf(selectedResult)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <FileDown className="h-4 w-4" />
                Unduh PDF Siswa
              </button>
              <button
                type="button"
                onClick={() => setSelectedResult(null)}
                className="rounded-xl bg-teal-700 px-5 py-2 text-xs font-bold text-white hover:bg-teal-800 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
