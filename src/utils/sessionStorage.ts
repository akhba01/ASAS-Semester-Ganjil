import { SUBJECT_EXAMS, SubjectId } from '../data/questions';
import type { QuizMode, StudentInfo, TextScale } from '../components/StartView';

export const DEFAULT_EXAM_DURATION_MINUTES = 90;
export const FIVE_MINUTES_SECONDS = 5 * 60;

export interface SavedSubjectSession {
  currentIndex: number;
  mcAnswers: Array<number | null>;
  essayAnswers: string[];
  flaggedIndices: number[];
  remainingSeconds: number;
  durationSeconds: number;
  started: boolean;
  hasCompleted: boolean;
  timedOut: boolean;
  completedAt: string | null;
  updatedAt: number;
}

export interface PersistedQuizStore {
  subject: SubjectId;
  studentInfo: StudentInfo;
  quizMode: QuizMode;
  textScale: TextScale;
  durationMinutes: number;
  activeScreen: 'start' | 'quiz' | 'result';
  sessions: Partial<Record<SubjectId, SavedSubjectSession>>;
}

const STORAGE_KEY = 'slb_quiz_session_v1';

export function formatRemainingTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function createFreshSubjectSession(
  subject: SubjectId,
  durationMinutes = DEFAULT_EXAM_DURATION_MINUTES,
  started = false
): SavedSubjectSession {
  const cfg = SUBJECT_EXAMS[subject];
  const durationSeconds = Math.max(60, Math.round(durationMinutes * 60));
  return {
    currentIndex: 0,
    mcAnswers: new Array(cfg.mcQuestions.length).fill(null),
    essayAnswers: new Array(cfg.essayQuestions.length).fill(''),
    flaggedIndices: [],
    remainingSeconds: durationSeconds,
    durationSeconds,
    started,
    hasCompleted: false,
    timedOut: false,
    completedAt: null,
    updatedAt: Date.now(),
  };
}

function normalizeSubjectSession(
  subject: SubjectId,
  raw: Partial<SavedSubjectSession> | undefined,
  fallbackDurationMinutes: number
): SavedSubjectSession {
  const cfg = SUBJECT_EXAMS[subject];
  const mcLen = cfg.mcQuestions.length;
  const essayLen = cfg.essayQuestions.length;
  const totalLen = mcLen + essayLen;
  const fresh = createFreshSubjectSession(subject, fallbackDurationMinutes, false);
  if (!raw || typeof raw !== 'object') return fresh;

  const mcAnswers =
    Array.isArray(raw.mcAnswers) && raw.mcAnswers.length === mcLen
      ? raw.mcAnswers.map((v) =>
          typeof v === 'number' && Number.isInteger(v) && v >= 0 ? v : null
        )
      : fresh.mcAnswers;

  const essayAnswers =
    Array.isArray(raw.essayAnswers) && raw.essayAnswers.length === essayLen
      ? raw.essayAnswers.map((v) => (typeof v === 'string' ? v : ''))
      : fresh.essayAnswers;

  const flaggedIndices = Array.isArray(raw.flaggedIndices)
    ? raw.flaggedIndices.filter(
        (n): n is number =>
          typeof n === 'number' && Number.isInteger(n) && n >= 0 && n < totalLen
      )
    : [];

  const durationSeconds =
    typeof raw.durationSeconds === 'number' && raw.durationSeconds >= 60
      ? Math.round(raw.durationSeconds)
      : fresh.durationSeconds;

  const remainingSeconds =
    typeof raw.remainingSeconds === 'number' && raw.remainingSeconds >= 0
      ? Math.min(durationSeconds, Math.round(raw.remainingSeconds))
      : durationSeconds;

  const currentIndex =
    typeof raw.currentIndex === 'number' &&
    Number.isInteger(raw.currentIndex) &&
    raw.currentIndex >= 0 &&
    raw.currentIndex < totalLen
      ? raw.currentIndex
      : 0;

  return {
    currentIndex,
    mcAnswers,
    essayAnswers,
    flaggedIndices,
    remainingSeconds,
    durationSeconds,
    started: Boolean(raw.started),
    hasCompleted: Boolean(raw.hasCompleted),
    timedOut: Boolean(raw.timedOut),
    completedAt: typeof raw.completedAt === 'string' ? raw.completedAt : null,
    updatedAt: typeof raw.updatedAt === 'number' ? raw.updatedAt : Date.now(),
  };
}

export function loadPersistedQuizStore(): PersistedQuizStore {
  const defaults: PersistedQuizStore = {
    subject: 'pkn',
    studentInfo: { name: '', absen: '', kelas: '' },
    quizMode: 'exam',
    textScale: 'normal',
    durationMinutes: DEFAULT_EXAM_DURATION_MINUTES,
    activeScreen: 'start',
    sessions: {},
  };

  try {
    const rawStr = window.localStorage.getItem(STORAGE_KEY);
    if (!rawStr) return defaults;
    const parsed = JSON.parse(rawStr) as Partial<PersistedQuizStore>;
    if (!parsed || typeof parsed !== 'object') return defaults;

    const validSubject: SubjectId =
      parsed.subject && parsed.subject in SUBJECT_EXAMS ? parsed.subject : 'pkn';
    const durationMinutes =
      typeof parsed.durationMinutes === 'number' &&
      parsed.durationMinutes >= 5 &&
      parsed.durationMinutes <= 180
        ? Math.round(parsed.durationMinutes)
        : DEFAULT_EXAM_DURATION_MINUTES;

    const studentInfo: StudentInfo = {
      name: typeof parsed.studentInfo?.name === 'string' ? parsed.studentInfo.name : '',
      absen: typeof parsed.studentInfo?.absen === 'string' ? parsed.studentInfo.absen : '',
      kelas: typeof parsed.studentInfo?.kelas === 'string' ? parsed.studentInfo.kelas : '',
    };

    const quizMode: QuizMode = parsed.quizMode === 'practice' ? 'practice' : 'exam';
    const textScale: TextScale = parsed.textScale === 'large' ? 'large' : 'normal';
    const activeScreen: 'start' | 'quiz' | 'result' =
      parsed.activeScreen === 'quiz' || parsed.activeScreen === 'result'
        ? parsed.activeScreen
        : 'start';

    const sessions: Partial<Record<SubjectId, SavedSubjectSession>> = {};
    if (parsed.sessions && typeof parsed.sessions === 'object') {
      (Object.keys(SUBJECT_EXAMS) as SubjectId[]).forEach((sid) => {
        if (parsed.sessions?.[sid]) {
          sessions[sid] = normalizeSubjectSession(
            sid,
            parsed.sessions[sid],
            durationMinutes
          );
        }
      });
    }

    // Do not restore into 'result' if active subject is not completed
    const activeSession = sessions[validSubject];
    let safeScreen = activeScreen;
    if (safeScreen === 'result' && !activeSession?.hasCompleted) {
      safeScreen = 'start';
    }

    return {
      subject: validSubject,
      studentInfo,
      quizMode,
      textScale,
      durationMinutes,
      activeScreen: safeScreen,
      sessions,
    };
  } catch {
    return defaults;
  }
}

export function savePersistedQuizStore(store: PersistedQuizStore): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage limits
  }
}
