import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import {
  SCHOOL_INFO,
  SUBJECT_EXAMS,
  SubjectId,
  TeacherOverride,
  TeacherOverridesMap,
} from './data/questions';
import { QuizMode, StartView, StudentInfo, TextScale } from './components/StartView';
import { QuizWorkspace } from './components/QuizWorkspace';
import { ResultsView } from './components/ResultsView';
import { TeacherPanel } from './components/TeacherPanel';
import {
  PersistedQuizStore,
  SavedSubjectSession,
  createFreshSubjectSession,
  loadPersistedQuizStore,
  savePersistedQuizStore,
} from './utils/sessionStorage';
import {
  buildExamResultRecord,
  buildWsUrl,
  checkServerAvailable,
  fetchServerOverrides,
  flushPendingSubmissions,
  getOrCreateClientId,
  saveServerOverrides,
  submitExamResultWithRetry,
} from './services/liveExamClient';

type AppScreen = 'start' | 'quiz' | 'result' | 'teacher';
export type ResultSyncState = 'none' | 'syncing' | 'synced' | 'queued';

const OVERRIDES_STORAGE_KEY = 'slb_quiz_teacher_overrides_v2';
const HIGH_CONTRAST_STORAGE_KEY = 'slb_quiz_high_contrast_v1';

function loadTeacherOverrides(): TeacherOverridesMap {
  try {
    const raw = window.localStorage.getItem(OVERRIDES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function loadHighContrast(): boolean {
  try {
    return window.localStorage.getItem(HIGH_CONTRAST_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export default function App() {
  const [store, setStore] = useState<PersistedQuizStore>(loadPersistedQuizStore);
  const [screen, setScreen] = useState<AppScreen>(() => store.activeScreen);
  const [highContrast, setHighContrast] = useState<boolean>(loadHighContrast);
  const [headerConfirmOpen, setHeaderConfirmOpen] = useState(false);
  const [overrides, setOverrides] = useState<TeacherOverridesMap>(loadTeacherOverrides);
  const [clientId] = useState<string>(getOrCreateClientId);
  const [serverAvailable, setServerAvailable] = useState<boolean>(false);
  const [resultSyncMap, setResultSyncMap] = useState<Record<string, ResultSyncState>>({});

  const submittedIdsRef = useRef<Set<string>>(new Set());
  const studentWsRef = useRef<WebSocket | null>(null);

  const { subject, studentInfo, quizMode, textScale, durationMinutes, sessions } = store;
  const examConfig = SUBJECT_EXAMS[subject];
  const mcQuestions = examConfig.mcQuestions;
  const essayQuestions = examConfig.essayQuestions;

  const currentSession: SavedSubjectSession =
    sessions[subject] ?? createFreshSubjectSession(subject, durationMinutes, false);

  const flaggedSet = new Set(currentSession.flaggedIndices);

  const totalQuestions = mcQuestions.length + essayQuestions.length;
  const answeredCount =
    currentSession.mcAnswers.filter((a) => a !== null).length +
    currentSession.essayAnswers.filter((a) => a.trim().length > 0).length;
  const unansweredCount = totalQuestions - answeredCount;
  const hasInProgressSession =
    !currentSession.hasCompleted &&
    (answeredCount > 0 ||
      (currentSession.started &&
        currentSession.remainingSeconds < currentSession.durationSeconds));

  // Detect local WiFi LAN server on mount, flush queued submissions, and sync verified overrides
  useEffect(() => {
    let active = true;
    const initServerSync = async () => {
      const ok = await checkServerAvailable();
      if (!active) return;
      setServerAvailable(ok);
      if (ok) {
        await flushPendingSubmissions();
        const remoteOverrides = await fetchServerOverrides();
        if (active && remoteOverrides && Object.keys(remoteOverrides).length > 0) {
          setOverrides((prev) => ({ ...remoteOverrides, ...prev }));
        }
      }
    };
    void initServerSync();

    const onOnline = () => {
      void initServerSync();
    };
    window.addEventListener('online', onOnline);
    return () => {
      active = false;
      window.removeEventListener('online', onOnline);
    };
  }, []);

  // Persist entire quiz store automatically on every progress/timer update
  useEffect(() => {
    const nextToSave: PersistedQuizStore = {
      ...store,
      activeScreen: screen === 'teacher' ? store.activeScreen : screen,
    };
    savePersistedQuizStore(nextToSave);
  }, [store, screen]);

  // Persist teacher overrides
  useEffect(() => {
    try {
      window.localStorage.setItem(OVERRIDES_STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // ignore storage limits
    }
  }, [overrides]);

  // Persist High Contrast preference
  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast);
    try {
      window.localStorage.setItem(HIGH_CONTRAST_STORAGE_KEY, String(highContrast));
    } catch {
      // ignore
    }
  }, [highContrast]);

  // Maintain student WebSocket connection while actively taking an exam on the WiFi LAN
  const sendLiveProgress = useCallback(
    (ws: WebSocket | null) => {
      if (!ws || ws.readyState !== WebSocket.OPEN) return;
      ws.send(
        JSON.stringify({
          type: 'student:progress',
          payload: {
            clientId,
            studentName: studentInfo.name.trim() || 'Peserta Siswa',
            absen: studentInfo.absen.trim() || '-',
            kelas: studentInfo.kelas.trim() || '-',
            subject,
            subjectShort: examConfig.shortLabel,
            quizMode,
            answeredCount,
            totalQuestions,
            remainingSeconds: currentSession.remainingSeconds,
            status: currentSession.hasCompleted ? 'completed' : 'in_progress',
          },
        })
      );
    },
    [
      clientId,
      studentInfo.name,
      studentInfo.absen,
      studentInfo.kelas,
      subject,
      examConfig.shortLabel,
      quizMode,
      answeredCount,
      totalQuestions,
      currentSession.remainingSeconds,
      currentSession.hasCompleted,
    ]
  );

  const latestSendProgressRef = useRef(sendLiveProgress);
  useEffect(() => {
    latestSendProgressRef.current = sendLiveProgress;
  }, [sendLiveProgress]);

  useEffect(() => {
    if (!serverAvailable || screen !== 'quiz') {
      if (studentWsRef.current) {
        studentWsRef.current.close();
        studentWsRef.current = null;
      }
      return;
    }

    let closedByEffect = false;
    let reconnectTimer: number | null = null;
    let attempt = 0;

    const connect = () => {
      if (closedByEffect) return;
      try {
        const ws = new WebSocket(buildWsUrl({ role: 'student', clientId }));
        studentWsRef.current = ws;

        ws.onopen = () => {
          attempt = 0;
          latestSendProgressRef.current(ws);
        };

        ws.onclose = () => {
          if (studentWsRef.current === ws) {
            studentWsRef.current = null;
          }
          if (!closedByEffect) {
            const delay = Math.min(15000, 2000 * Math.pow(1.5, attempt));
            attempt += 1;
            reconnectTimer = window.setTimeout(connect, delay);
          }
        };

        ws.onerror = () => {
          // handled cleanly by onclose reconnect
        };
      } catch {
        // ignore WebSocket construction errors
      }
    };

    connect();

    return () => {
      closedByEffect = true;
      if (reconnectTimer !== null) window.clearTimeout(reconnectTimer);
      if (studentWsRef.current) {
        studentWsRef.current.close();
        studentWsRef.current = null;
      }
    };
  }, [serverAvailable, screen, clientId]);

  // Send progress immediately when answeredCount, subject, or student info changes
  useEffect(() => {
    if (screen === 'quiz') {
      sendLiveProgress(studentWsRef.current);
    }
  }, [screen, answeredCount, subject, studentInfo.name, studentInfo.absen, studentInfo.kelas, sendLiveProgress]);

  // Periodic 5-second timer heartbeat while student is taking the exam
  useEffect(() => {
    if (!serverAvailable || screen !== 'quiz' || currentSession.hasCompleted) return;
    const interval = window.setInterval(() => {
      latestSendProgressRef.current(studentWsRef.current);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [serverAvailable, screen, currentSession.hasCompleted]);

  // Auto-submit completed exam results to the teacher's laptop server without manual saving
  useEffect(() => {
    if (!currentSession.hasCompleted || !currentSession.completedAt) return;
    const submissionId = `${clientId}_${subject}_${currentSession.completedAt}`;
    if (submittedIdsRef.current.has(submissionId)) return;
    submittedIdsRef.current.add(submissionId);

    const record = buildExamResultRecord({
      submissionId,
      clientId,
      subject,
      quizMode,
      mcQuestions,
      essayQuestions,
      overrides,
      studentInfo,
      mcAnswers: currentSession.mcAnswers,
      essayAnswers: currentSession.essayAnswers,
      completedAt: new Date(currentSession.completedAt),
      timedOut: currentSession.timedOut,
    });

    setResultSyncMap((prev) => ({ ...prev, [submissionId]: 'syncing' }));

    void submitExamResultWithRetry(record).then((synced) => {
      setResultSyncMap((prev) => ({
        ...prev,
        [submissionId]: synced ? 'synced' : serverAvailable ? 'queued' : 'none',
      }));
      if (synced) {
        setServerAvailable(true);
      }
    });
  }, [
    currentSession.hasCompleted,
    currentSession.completedAt,
    currentSession.mcAnswers,
    currentSession.essayAnswers,
    currentSession.timedOut,
    clientId,
    subject,
    quizMode,
    mcQuestions,
    essayQuestions,
    overrides,
    studentInfo,
    serverAvailable,
  ]);

  // Live 1-second exam countdown timer while actively taking the quiz
  useEffect(() => {
    if (screen !== 'quiz' || currentSession.hasCompleted) return;

    const timerId = window.setInterval(() => {
      let didExpire = false;
      setStore((prev) => {
        const activeSubj = prev.subject;
        const existing =
          prev.sessions[activeSubj] ??
          createFreshSubjectSession(activeSubj, prev.durationMinutes, true);
        if (existing.hasCompleted) return prev;

        if (existing.remainingSeconds <= 1) {
          didExpire = true;
          return {
            ...prev,
            activeScreen: 'result',
            sessions: {
              ...prev.sessions,
              [activeSubj]: {
                ...existing,
                remainingSeconds: 0,
                hasCompleted: true,
                timedOut: true,
                completedAt: new Date().toISOString(),
                updatedAt: Date.now(),
              },
            },
          };
        }

        return {
          ...prev,
          sessions: {
            ...prev.sessions,
            [activeSubj]: {
              ...existing,
              started: true,
              remainingSeconds: existing.remainingSeconds - 1,
              updatedAt: Date.now(),
            },
          },
        };
      });

      if (didExpire) {
        setHeaderConfirmOpen(false);
        setScreen('result');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [screen, subject, currentSession.hasCompleted]);

  const updateCurrentSession = (
    updater: (prev: SavedSubjectSession) => SavedSubjectSession
  ) => {
    setStore((prev) => {
      const subj = prev.subject;
      const base =
        prev.sessions[subj] ??
        createFreshSubjectSession(subj, prev.durationMinutes, true);
      return {
        ...prev,
        sessions: {
          ...prev.sessions,
          [subj]: updater(base),
        },
      };
    });
  };

  const handleChangeSubject = (nextSubject: SubjectId) => {
    if (nextSubject === subject) return;
    setStore((prev) => ({
      ...prev,
      subject: nextSubject,
    }));
  };

  const handleChangeStudentInfo = (next: StudentInfo) => {
    setStore((prev) => ({ ...prev, studentInfo: next }));
  };

  const handleChangeQuizMode = (nextMode: QuizMode) => {
    setStore((prev) => ({ ...prev, quizMode: nextMode }));
  };

  const handleChangeTextScale = (nextScale: TextScale) => {
    setStore((prev) => ({ ...prev, textScale: nextScale }));
  };

  const handleChangeDurationMinutes = (nextDuration: number) => {
    setStore((prev) => {
      const subj = prev.subject;
      const existing = prev.sessions[subj];
      const nextSessions = { ...prev.sessions };
      // If session hasn't started yet, keep its countdown aligned with the chosen duration
      if (!existing || (!existing.started && !existing.hasCompleted)) {
        nextSessions[subj] = createFreshSubjectSession(subj, nextDuration, false);
      }
      return {
        ...prev,
        durationMinutes: nextDuration,
        sessions: nextSessions,
      };
    });
  };

  const startFreshQuiz = () => {
    setStore((prev) => ({
      ...prev,
      activeScreen: 'quiz',
      sessions: {
        ...prev.sessions,
        [prev.subject]: createFreshSubjectSession(
          prev.subject,
          prev.durationMinutes,
          true
        ),
      },
    }));
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resumeQuiz = () => {
    updateCurrentSession((prev) => ({
      ...prev,
      started: true,
      hasCompleted: false,
      updatedAt: Date.now(),
    }));
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeIndex = (index: number) => {
    updateCurrentSession((prev) => ({
      ...prev,
      currentIndex: index,
      updatedAt: Date.now(),
    }));
  };

  const handleSelectMCAnswer = (mcIdx: number, optionIdx: number) => {
    updateCurrentSession((prev) => {
      const nextMc = [...prev.mcAnswers];
      nextMc[mcIdx] = optionIdx;
      return {
        ...prev,
        started: true,
        mcAnswers: nextMc,
        updatedAt: Date.now(),
      };
    });
  };

  const handleChangeEssayAnswer = (essayIdx: number, value: string) => {
    updateCurrentSession((prev) => {
      const nextEssay = [...prev.essayAnswers];
      nextEssay[essayIdx] = value;
      return {
        ...prev,
        started: true,
        essayAnswers: nextEssay,
        updatedAt: Date.now(),
      };
    });
  };

  const handleToggleFlag = (index: number) => {
    updateCurrentSession((prev) => {
      const next = new Set(prev.flaggedIndices);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return {
        ...prev,
        flaggedIndices: Array.from(next),
        updatedAt: Date.now(),
      };
    });
  };

  const completeQuizNow = (timedOut = false) => {
    updateCurrentSession((prev) => ({
      ...prev,
      hasCompleted: true,
      timedOut,
      completedAt: new Date().toISOString(),
      updatedAt: Date.now(),
    }));
    setHeaderConfirmOpen(false);
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeaderFinish = () => {
    if (unansweredCount > 0) {
      setHeaderConfirmOpen(true);
    } else {
      completeQuizNow(false);
    }
  };

  const handleUpdateOverride = (questionId: string, patch: TeacherOverride | null) => {
    setOverrides((prev) => {
      const next = { ...prev };
      if (!patch) {
        delete next[questionId];
      } else {
        const cleaned: TeacherOverride = { ...patch };
        if (cleaned.customImageDataUrl === undefined) {
          delete cleaned.customImageDataUrl;
        }
        if (Object.keys(cleaned).length === 0) {
          delete next[questionId];
        } else {
          next[questionId] = cleaned;
        }
      }
      if (serverAvailable) {
        void saveServerOverrides(next);
      }
      return next;
    });
  };

  const handleResetAllOverrides = () => {
    setOverrides({});
    if (serverAvailable) {
      void saveServerOverrides({});
    }
  };

  const handlePrimaryHeaderAction = () => {
    if (screen === 'quiz') {
      handleHeaderFinish();
    } else if (screen === 'result') {
      startFreshQuiz();
    } else if (hasInProgressSession) {
      resumeQuiz();
    } else {
      startFreshQuiz();
    }
  };

  const primaryHeaderLabel =
    screen === 'quiz'
      ? 'Selesai Ujian'
      : screen === 'result'
        ? 'Ulangi Ujian'
        : hasInProgressSession
          ? 'Lanjutkan Ujian'
          : `Mulai Ujian ${examConfig.shortLabel}`;

  const completedAtDate = currentSession.completedAt
    ? new Date(currentSession.completedAt)
    : new Date();
  const currentSubmissionId = currentSession.completedAt
    ? `${clientId}_${subject}_${currentSession.completedAt}`
    : '';
  const currentSyncState: ResultSyncState = currentSubmissionId
    ? resultSyncMap[currentSubmissionId] ?? 'none'
    : 'none';

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Clean 3-Zone Top Bar */}
      <header className="no-print border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => setScreen('start')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ujian SLB Putera Bangsa
          </button>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => setScreen('start')}
              className={`whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-slate-900 hover:underline cursor-pointer ${
                screen === 'start' ? 'font-semibold text-teal-800 underline' : ''
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => {
                if (!currentSession.started) {
                  resumeQuiz();
                } else {
                  setScreen('quiz');
                }
              }}
              className={`whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-slate-900 hover:underline cursor-pointer ${
                screen === 'quiz' ? 'font-semibold text-teal-800 underline' : ''
              }`}
            >
              Kerjakan
            </button>
            <button
              type="button"
              onClick={() => {
                if (currentSession.hasCompleted) {
                  setScreen('result');
                } else {
                  handleHeaderFinish();
                }
              }}
              className={`whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-slate-900 hover:underline cursor-pointer ${
                screen === 'result' ? 'font-semibold text-teal-800 underline' : ''
              }`}
            >
              Hasil
            </button>
            <button
              type="button"
              onClick={() => setScreen('teacher')}
              className={`whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-slate-900 hover:underline cursor-pointer ${
                screen === 'teacher' ? 'font-semibold text-teal-800 underline' : ''
              }`}
            >
              Panel Guru
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrimaryHeaderAction}
              className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {primaryHeaderLabel}
            </button>
          </div>
        </div>

        <nav
          aria-label="Navigasi seluler"
          className="flex md:hidden items-center gap-5 overflow-x-auto border-t border-slate-100 px-4 py-2.5 text-xs font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => setScreen('start')}
            className={`whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'start' ? 'font-bold text-teal-800' : ''
            }`}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => {
              if (!currentSession.started) {
                resumeQuiz();
              } else {
                setScreen('quiz');
              }
            }}
            className={`whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'quiz' ? 'font-bold text-teal-800' : ''
            }`}
          >
            Kerjakan
          </button>
          <button
            type="button"
            onClick={() =>
              currentSession.hasCompleted ? setScreen('result') : handleHeaderFinish()
            }
            className={`whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'result' ? 'font-bold text-teal-800' : ''
            }`}
          >
            Hasil
          </button>
          <button
            type="button"
            onClick={() => setScreen('teacher')}
            className={`whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'teacher' ? 'font-bold text-teal-800' : ''
            }`}
          >
            Panel Guru
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <div className="flex-1">
        {screen === 'start' && (
          <StartView
            subject={subject}
            onChangeSubject={handleChangeSubject}
            studentInfo={studentInfo}
            onChangeStudentInfo={handleChangeStudentInfo}
            quizMode={quizMode}
            onChangeQuizMode={handleChangeQuizMode}
            durationMinutes={durationMinutes}
            onChangeDurationMinutes={handleChangeDurationMinutes}
            textScale={textScale}
            onChangeTextScale={handleChangeTextScale}
            highContrast={highContrast}
            onChangeHighContrast={setHighContrast}
            onStartQuiz={startFreshQuiz}
            onOpenTeacherGuide={() => setScreen('teacher')}
            hasInProgressSession={hasInProgressSession}
            savedAnsweredCount={answeredCount}
            savedTotalQuestions={totalQuestions}
            savedRemainingSeconds={currentSession.remainingSeconds}
            onResumeQuiz={resumeQuiz}
          />
        )}

        {screen === 'quiz' && (
          <QuizWorkspace
            subject={subject}
            mcQuestions={mcQuestions}
            essayQuestions={essayQuestions}
            overrides={overrides}
            studentInfo={studentInfo}
            quizMode={quizMode}
            textScale={textScale}
            onChangeTextScale={handleChangeTextScale}
            highContrast={highContrast}
            onChangeHighContrast={setHighContrast}
            currentIndex={currentSession.currentIndex}
            onChangeIndex={handleChangeIndex}
            mcAnswers={currentSession.mcAnswers}
            onSelectMCAnswer={handleSelectMCAnswer}
            essayAnswers={currentSession.essayAnswers}
            onChangeEssayAnswer={handleChangeEssayAnswer}
            flaggedIndices={flaggedSet}
            onToggleFlag={handleToggleFlag}
            remainingSeconds={currentSession.remainingSeconds}
            onFinishQuiz={() => completeQuizNow(false)}
          />
        )}

        {screen === 'result' && (
          <ResultsView
            subject={subject}
            quizMode={quizMode}
            mcQuestions={mcQuestions}
            essayQuestions={essayQuestions}
            overrides={overrides}
            studentInfo={studentInfo}
            mcAnswers={currentSession.mcAnswers}
            essayAnswers={currentSession.essayAnswers}
            completedAt={completedAtDate}
            timedOut={currentSession.timedOut}
            highContrast={highContrast}
            syncState={currentSyncState}
            onRestartQuiz={() => {
              updateCurrentSession((prev) => ({
                ...prev,
                hasCompleted: false,
                timedOut: false,
              }));
              setScreen('start');
            }}
          />
        )}

        {screen === 'teacher' && (
          <TeacherPanel
            subject={subject}
            onChangeSubject={handleChangeSubject}
            mcQuestions={mcQuestions}
            essayQuestions={essayQuestions}
            overrides={overrides}
            onUpdateOverride={handleUpdateOverride}
            onResetAllOverrides={handleResetAllOverrides}
            onBackToStart={() => setScreen('start')}
            serverAvailable={serverAvailable}
          />
        )}
      </div>

      {/* Quiet Institutional Footer */}
      <footer className="no-print border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6">
          <p>
            {SCHOOL_INFO.foundation} · {SCHOOL_INFO.schoolName}
          </p>
          <p>
            {SCHOOL_INFO.examTitle} · {SCHOOL_INFO.academicYear}
          </p>
        </div>
      </footer>

      {headerConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="header-confirm-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-6 w-6 text-amber-600 shrink-0" />
              <div>
                <h3
                  id="header-confirm-title"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Selesaikan ujian {examConfig.shortLabel} sekarang?
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Masih ada {unansweredCount} dari {totalQuestions} soal yang belum
                  dijawab. Kamu bisa kembali mengerjakan atau langsung melihat nilai
                  akhir sekarang.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setHeaderConfirmOpen(false);
                  setScreen('quiz');
                }}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
              >
                Kembali ke Soal
              </button>
              <button
                type="button"
                onClick={() => completeQuizNow(false)}
                className="rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800 whitespace-nowrap cursor-pointer"
              >
                Lihat Nilai Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
