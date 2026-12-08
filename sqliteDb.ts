import fs from 'fs';
import { DatabaseSync } from 'node:sqlite';
import path from 'path';
import { fileURLToPath } from 'url';
import type { ExamAnswerDetail, ExamResultRecord } from './src/types/liveSync.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
export const SQLITE_DB_PATH = path.join(DATA_DIR, 'ujian-slb.db');
const LEGACY_RESULTS_JSON = path.join(DATA_DIR, 'exam-results.json');
const LEGACY_OVERRIDES_JSON = path.join(DATA_DIR, 'teacher-overrides.json');

interface ExamResultRow {
  id: string;
  client_id: string;
  subject: string;
  subject_short: string;
  subject_name: string;
  student_name: string;
  absen: string;
  kelas: string;
  quiz_mode: string;
  mc_right: number;
  mc_total: number;
  mc_points: number;
  essay_right: number;
  essay_total: number;
  essay_points: number;
  final_score: number;
  grade_label: string;
  timed_out: number;
  completed_at: string;
  submitted_at: number;
  mc_summary: string;
  essay_summary: string;
  items_json: string;
}

interface OverrideRow {
  question_id: string;
  override_json: string;
}

function rowToExamResult(row: ExamResultRow): ExamResultRecord {
  let items: ExamAnswerDetail[] = [];
  try {
    const parsed = JSON.parse(row.items_json);
    if (Array.isArray(parsed)) items = parsed as ExamAnswerDetail[];
  } catch {
    items = [];
  }

  return {
    id: row.id,
    clientId: row.client_id,
    subject: row.subject,
    subjectShort: row.subject_short,
    subjectName: row.subject_name,
    studentName: row.student_name,
    absen: row.absen,
    kelas: row.kelas,
    quizMode: row.quiz_mode === 'practice' ? 'practice' : 'exam',
    mcRight: row.mc_right,
    mcTotal: row.mc_total,
    mcPoints: row.mc_points,
    essayRight: row.essay_right,
    essayTotal: row.essay_total,
    essayPoints: row.essay_points,
    finalScore: row.final_score,
    gradeLabel: row.grade_label,
    timedOut: Boolean(row.timed_out),
    completedAt: row.completed_at,
    submittedAt: row.submitted_at,
    mcSummary: row.mc_summary,
    essaySummary: row.essay_summary,
    items,
  };
}

export class ExamSqliteDatabase {
  private db: DatabaseSync;

  constructor(dbPath: string = SQLITE_DB_PATH) {
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    this.db = new DatabaseSync(dbPath);
    this.db.exec('PRAGMA journal_mode = WAL;');
    this.db.exec('PRAGMA synchronous = NORMAL;');
    this.db.exec('PRAGMA foreign_keys = ON;');

    this.initSchema();
    this.migrateLegacyJsonIfNeeded();
  }

  private initSchema(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS exam_results (
        id TEXT PRIMARY KEY,
        client_id TEXT NOT NULL,
        subject TEXT NOT NULL,
        subject_short TEXT NOT NULL,
        subject_name TEXT NOT NULL,
        student_name TEXT NOT NULL,
        absen TEXT NOT NULL,
        kelas TEXT NOT NULL,
        quiz_mode TEXT NOT NULL,
        mc_right INTEGER NOT NULL,
        mc_total INTEGER NOT NULL,
        mc_points INTEGER NOT NULL,
        essay_right INTEGER NOT NULL,
        essay_total INTEGER NOT NULL,
        essay_points INTEGER NOT NULL,
        final_score INTEGER NOT NULL,
        grade_label TEXT NOT NULL,
        timed_out INTEGER NOT NULL DEFAULT 0,
        completed_at TEXT NOT NULL,
        submitted_at INTEGER NOT NULL,
        mc_summary TEXT NOT NULL,
        essay_summary TEXT NOT NULL,
        items_json TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_exam_results_submitted
        ON exam_results(submitted_at DESC);
      CREATE INDEX IF NOT EXISTS idx_exam_results_subject
        ON exam_results(subject);
      CREATE INDEX IF NOT EXISTS idx_exam_results_kelas
        ON exam_results(kelas);

      CREATE TABLE IF NOT EXISTS teacher_overrides (
        question_id TEXT PRIMARY KEY,
        override_json TEXT NOT NULL,
        updated_at INTEGER NOT NULL
      );
    `);
  }

  private migrateLegacyJsonIfNeeded(): void {
    if (fs.existsSync(LEGACY_RESULTS_JSON) && this.getResultsCount() === 0) {
      try {
        const raw = fs.readFileSync(LEGACY_RESULTS_JSON, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            if (item && typeof item === 'object' && item.id && item.subject) {
              this.insertExamResultIfNew(item as ExamResultRecord);
            }
          }
        }
      } catch {
        // ignore invalid legacy json
      }
    }

    if (
      fs.existsSync(LEGACY_OVERRIDES_JSON) &&
      Object.keys(this.getAllTeacherOverrides()).length === 0
    ) {
      try {
        const raw = fs.readFileSync(LEGACY_OVERRIDES_JSON, 'utf8');
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          this.replaceAllTeacherOverrides(parsed as Record<string, unknown>);
        }
      } catch {
        // ignore invalid legacy json
      }
    }
  }

  getResultsCount(): number {
    const stmt = this.db.prepare('SELECT COUNT(*) AS cnt FROM exam_results');
    const row = stmt.get() as { cnt?: number } | undefined;
    return Number(row?.cnt ?? 0);
  }

  getAllExamResults(): ExamResultRecord[] {
    const stmt = this.db.prepare(
      'SELECT * FROM exam_results ORDER BY submitted_at DESC, completed_at DESC'
    );
    const rows = stmt.all() as unknown as ExamResultRow[];
    return rows.map(rowToExamResult);
  }

  getExamResultById(id: string): ExamResultRecord | null {
    const stmt = this.db.prepare('SELECT * FROM exam_results WHERE id = ?');
    const row = stmt.get(id) as unknown as ExamResultRow | undefined;
    return row ? rowToExamResult(row) : null;
  }

  insertExamResultIfNew(incoming: ExamResultRecord): {
    record: ExamResultRecord;
    created: boolean;
  } {
    const existing = this.getExamResultById(incoming.id);
    if (existing) {
      return { record: existing, created: false };
    }

    const normalized: ExamResultRecord = {
      ...incoming,
      studentName: String(incoming.studentName || 'Peserta Siswa').trim(),
      absen: String(incoming.absen || '-').trim(),
      kelas: String(incoming.kelas || '-').trim(),
      submittedAt:
        typeof incoming.submittedAt === 'number' ? incoming.submittedAt : Date.now(),
      items: Array.isArray(incoming.items) ? incoming.items : [],
    };

    const insertStmt = this.db.prepare(`
      INSERT OR IGNORE INTO exam_results (
        id, client_id, subject, subject_short, subject_name,
        student_name, absen, kelas, quiz_mode,
        mc_right, mc_total, mc_points,
        essay_right, essay_total, essay_points,
        final_score, grade_label, timed_out,
        completed_at, submitted_at, mc_summary, essay_summary, items_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = insertStmt.run(
      normalized.id,
      normalized.clientId || '',
      normalized.subject,
      normalized.subjectShort || normalized.subject.toUpperCase(),
      normalized.subjectName || normalized.subject,
      normalized.studentName,
      normalized.absen,
      normalized.kelas,
      normalized.quizMode === 'practice' ? 'practice' : 'exam',
      Number(normalized.mcRight) || 0,
      Number(normalized.mcTotal) || 0,
      Number(normalized.mcPoints) || 0,
      Number(normalized.essayRight) || 0,
      Number(normalized.essayTotal) || 0,
      Number(normalized.essayPoints) || 0,
      Number(normalized.finalScore) || 0,
      normalized.gradeLabel || '-',
      normalized.timedOut ? 1 : 0,
      normalized.completedAt || new Date().toISOString(),
      normalized.submittedAt,
      normalized.mcSummary || '',
      normalized.essaySummary || '',
      JSON.stringify(normalized.items)
    );

    return {
      record: normalized,
      created: Number(result.changes) > 0,
    };
  }

  updateExamResultScore(updated: ExamResultRecord): void {
    const stmt = this.db.prepare(`
      UPDATE exam_results
      SET essay_right = ?,
          mc_points = ?,
          essay_points = ?,
          final_score = ?,
          grade_label = ?,
          items_json = ?
      WHERE id = ?
    `);

    stmt.run(
      updated.essayRight,
      updated.mcPoints,
      updated.essayPoints,
      updated.finalScore,
      updated.gradeLabel,
      JSON.stringify(updated.items),
      updated.id
    );
  }

  deleteExamResultById(id: string): boolean {
    const stmt = this.db.prepare('DELETE FROM exam_results WHERE id = ?');
    const info = stmt.run(id);
    return Number(info.changes) > 0;
  }

  clearAllExamResults(): void {
    this.db.exec('DELETE FROM exam_results');
  }

  getAllTeacherOverrides(): Record<string, unknown> {
    const stmt = this.db.prepare(
      'SELECT question_id, override_json FROM teacher_overrides'
    );
    const rows = stmt.all() as unknown as OverrideRow[];
    const out: Record<string, unknown> = {};
    for (const row of rows) {
      try {
        out[row.question_id] = JSON.parse(row.override_json);
      } catch {
        // ignore corrupt row
      }
    }
    return out;
  }

  replaceAllTeacherOverrides(overrides: Record<string, unknown>): void {
    const now = Date.now();
    this.db.exec('BEGIN IMMEDIATE');
    try {
      this.db.exec('DELETE FROM teacher_overrides');
      const insertStmt = this.db.prepare(`
        INSERT INTO teacher_overrides (question_id, override_json, updated_at)
        VALUES (?, ?, ?)
      `);
      for (const [questionId, value] of Object.entries(overrides)) {
        insertStmt.run(questionId, JSON.stringify(value), now);
      }
      this.db.exec('COMMIT');
    } catch (err) {
      this.db.exec('ROLLBACK');
      throw err;
    }
  }

  checkpointForBackup(): void {
    this.db.exec('PRAGMA wal_checkpoint(TRUNCATE);');
  }
}
