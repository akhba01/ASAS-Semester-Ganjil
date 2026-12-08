import {
  EssayQuestion,
  MCQuestion,
  SUBJECT_EXAMS,
  SubjectId,
  TeacherOverridesMap,
  checkEssayAnswer,
  getGradeDetails,
} from '../data/questions';
import type {
  ExamAnswerDetail,
  ExamResultRecord,
  LiveStudentProgress,
  NetworkInfoResponse,
} from '../types/liveSync';
import type { QuizMode, StudentInfo } from '../components/StartView';

const CLIENT_ID_KEY = 'slb_quiz_client_id_v1';
const PENDING_QUEUE_KEY = 'slb_quiz_pending_submissions_v1';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function getOrCreateClientId(): string {
  try {
    const existing = window.localStorage.getItem(CLIENT_ID_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `slb-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(CLIENT_ID_KEY, generated);
    return generated;
  } catch {
    return `slb-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }
}

export function buildWsUrl(params: Record<string, string>): string {
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const query = new URLSearchParams(params).toString();
  return `${protocol}//${window.location.host}/ws?${query}`;
}

export function buildExamResultRecord(args: {
  submissionId: string;
  clientId: string;
  subject: SubjectId;
  quizMode: QuizMode;
  mcQuestions: MCQuestion[];
  essayQuestions: EssayQuestion[];
  overrides: TeacherOverridesMap;
  studentInfo: StudentInfo;
  mcAnswers: Array<number | null>;
  essayAnswers: string[];
  completedAt: Date;
  timedOut: boolean;
}): ExamResultRecord {
  const examConfig = SUBJECT_EXAMS[args.subject];

  const mcResults: ExamAnswerDetail[] = args.mcQuestions.map((q, idx) => {
    const chosen = args.mcAnswers[idx];
    const correctIdx = args.overrides[q.id]?.correct ?? q.correct;
    const isCorrect = chosen === correctIdx;
    return {
      key: q.id,
      section: 'Pilihan Ganda',
      no: q.no,
      question: q.question,
      topic: q.topic,
      chosenText:
        chosen !== null
          ? `${OPTION_LETTERS[chosen]}. ${q.options[chosen]}`
          : 'Tidak dijawab',
      correctText: `${OPTION_LETTERS[correctIdx]}. ${q.options[correctIdx]}`,
      isCorrect,
    };
  });

  const essayResults: ExamAnswerDetail[] = args.essayQuestions.map((q, idx) => {
    const raw = (args.essayAnswers[idx] ?? '').trim();
    const isCorrect = checkEssayAnswer(args.subject, idx, raw);
    return {
      key: q.id,
      section: 'Isian Singkat',
      no: q.no,
      question: q.question,
      topic: q.topic,
      chosenText: raw || 'Tidak dijawab',
      correctText: q.ideal,
      isCorrect,
    };
  });

  const mcRight = mcResults.filter((r) => r.isCorrect).length;
  const essayRight = essayResults.filter((r) => r.isCorrect).length;
  const mcPoints = Math.round(
    (mcRight / args.mcQuestions.length) * examConfig.mcTotalPoints
  );
  const essayPoints = Math.round(
    (essayRight / args.essayQuestions.length) * examConfig.essayTotalPoints
  );
  const finalScore = mcPoints + essayPoints;
  const gradeInfo = getGradeDetails(finalScore);

  const mcSummary = args.mcQuestions
    .map((q, idx) => {
      const c = args.mcAnswers[idx];
      return `${q.no}:${c !== null ? OPTION_LETTERS[c] : '-'}`;
    })
    .join(' ');
  const essaySummary = essayResults
    .map((r) => `${r.no}:${r.chosenText}`)
    .join(' | ');

  return {
    id: args.submissionId,
    clientId: args.clientId,
    subject: args.subject,
    subjectShort: examConfig.shortLabel,
    subjectName: examConfig.subjectName,
    studentName: args.studentInfo.name.trim() || 'Peserta Siswa',
    absen: args.studentInfo.absen.trim() || '-',
    kelas: args.studentInfo.kelas.trim() || '-',
    quizMode: args.quizMode,
    mcRight,
    mcTotal: args.mcQuestions.length,
    mcPoints,
    essayRight,
    essayTotal: args.essayQuestions.length,
    essayPoints,
    finalScore,
    gradeLabel: `${gradeInfo.grade} (${gradeInfo.label})`,
    timedOut: args.timedOut,
    completedAt: args.completedAt.toISOString(),
    submittedAt: Date.now(),
    mcSummary,
    essaySummary,
    items: [...mcResults, ...essayResults],
  };
}

function loadPendingQueue(): ExamResultRecord[] {
  try {
    const raw = window.localStorage.getItem(PENDING_QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function savePendingQueue(queue: ExamResultRecord[]): void {
  try {
    window.localStorage.setItem(PENDING_QUEUE_KEY, JSON.stringify(queue));
  } catch {
    // ignore storage errors
  }
}

function enqueuePendingSubmission(record: ExamResultRecord): void {
  const queue = loadPendingQueue();
  if (queue.some((item) => item.id === record.id)) return;
  savePendingQueue([...queue, record]);
}

export async function postExamResultToServer(
  record: ExamResultRecord
): Promise<boolean> {
  try {
    const res = await fetch('/api/results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    if (!res.ok) return false;
    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) return false;
    const data = (await res.json()) as { ok?: boolean };
    return Boolean(data.ok);
  } catch {
    return false;
  }
}

export async function submitExamResultWithRetry(
  record: ExamResultRecord
): Promise<boolean> {
  const sent = await postExamResultToServer(record);
  if (sent) {
    // Also flush any older pending records
    void flushPendingSubmissions();
    return true;
  }
  enqueuePendingSubmission(record);
  return false;
}

export async function flushPendingSubmissions(): Promise<number> {
  const queue = loadPendingQueue();
  if (queue.length === 0) return 0;

  const remaining: ExamResultRecord[] = [];
  let sentCount = 0;

  for (const record of queue) {
    const ok = await postExamResultToServer(record);
    if (ok) {
      sentCount += 1;
    } else {
      remaining.push(record);
    }
  }

  savePendingQueue(remaining);
  return sentCount;
}

export async function checkServerAvailable(): Promise<boolean> {
  try {
    const res = await fetch('/api/health', { cache: 'no-store' });
    if (!res.ok) return false;
    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) return false;
    const data = (await res.json()) as { ok?: boolean };
    return Boolean(data.ok);
  } catch {
    return false;
  }
}

export async function fetchNetworkInfo(): Promise<NetworkInfoResponse | null> {
  try {
    const res = await fetch('/api/network-info', { cache: 'no-store' });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) return null;
    return (await res.json()) as NetworkInfoResponse;
  } catch {
    return null;
  }
}

export async function fetchServerOverrides(): Promise<TeacherOverridesMap | null> {
  try {
    const res = await fetch('/api/overrides', { cache: 'no-store' });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) return null;
    const data = (await res.json()) as { overrides?: TeacherOverridesMap };
    return data.overrides ?? null;
  } catch {
    return null;
  }
}

export async function saveServerOverrides(
  overrides: TeacherOverridesMap
): Promise<boolean> {
  try {
    const res = await fetch('/api/overrides', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ overrides }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchTeacherResults(): Promise<{
  results: ExamResultRecord[];
  liveStudents: LiveStudentProgress[];
} | null> {
  try {
    const res = await fetch('/api/results', { cache: 'no-store' });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) return null;
    return (await res.json()) as {
      results: ExamResultRecord[];
      liveStudents: LiveStudentProgress[];
    };
  } catch {
    return null;
  }
}

export async function updateEssayScoreOnServer(args: {
  resultId: string;
  itemKey: string;
  isCorrect: boolean;
  mcTotalPoints: number;
  essayTotalPoints: number;
}): Promise<ExamResultRecord | null> {
  try {
    const res = await fetch(`/api/results/${encodeURIComponent(args.resultId)}/essay`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        itemKey: args.itemKey,
        isCorrect: args.isCorrect,
        mcTotalPoints: args.mcTotalPoints,
        essayTotalPoints: args.essayTotalPoints,
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: ExamResultRecord };
    return data.result ?? null;
  } catch {
    return null;
  }
}

export async function deleteResultOnServer(id: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/results/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function clearAllResultsOnServer(): Promise<boolean> {
  try {
    const res = await fetch('/api/results', { method: 'DELETE' });
    return res.ok;
  } catch {
    return false;
  }
}
