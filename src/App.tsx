import { useEffect, useState } from 'react';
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

type AppScreen = 'start' | 'quiz' | 'result' | 'teacher';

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
  const [screen, setScreen] = useState<AppScreen>('start');
  const [subject, setSubject] = useState<SubjectId>('pkn');
  const [studentInfo, setStudentInfo] = useState<StudentInfo>({
    name: '',
    absen: '',
    kelas: '',
  });
  const [quizMode, setQuizMode] = useState<QuizMode>('exam');
  const [textScale, setTextScale] = useState<TextScale>('normal');
  const [highContrast, setHighContrast] = useState<boolean>(loadHighContrast);

  const examConfig = SUBJECT_EXAMS[subject];
  const mcQuestions = examConfig.mcQuestions;
  const essayQuestions = examConfig.essayQuestions;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [mcAnswers, setMcAnswers] = useState<Array<number | null>>(
    () => new Array(SUBJECT_EXAMS.pkn.mcQuestions.length).fill(null)
  );
  const [essayAnswers, setEssayAnswers] = useState<string[]>(
    () => new Array(SUBJECT_EXAMS.pkn.essayQuestions.length).fill('')
  );
  const [flaggedIndices, setFlaggedIndices] = useState<Set<number>>(() => new Set());
  const [hasCompleted, setHasCompleted] = useState(false);
  const [completedAt, setCompletedAt] = useState<Date>(() => new Date());
  const [headerConfirmOpen, setHeaderConfirmOpen] = useState(false);

  const [overrides, setOverrides] = useState<TeacherOverridesMap>(loadTeacherOverrides);

  useEffect(() => {
    try {
      window.localStorage.setItem(OVERRIDES_STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // ignore storage limits
    }
  }, [overrides]);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast);
    try {
      window.localStorage.setItem(HIGH_CONTRAST_STORAGE_KEY, String(highContrast));
    } catch {
      // ignore
    }
  }, [highContrast]);

  const handleChangeSubject = (nextSubject: SubjectId) => {
    if (nextSubject === subject) return;
    const nextCfg = SUBJECT_EXAMS[nextSubject];
    setSubject(nextSubject);
    setMcAnswers(new Array(nextCfg.mcQuestions.length).fill(null));
    setEssayAnswers(new Array(nextCfg.essayQuestions.length).fill(''));
    setFlaggedIndices(new Set());
    setCurrentIndex(0);
    setHasCompleted(false);
  };

  const totalQuestions = mcQuestions.length + essayQuestions.length;
  const answeredCount =
    mcAnswers.filter((a) => a !== null).length +
    essayAnswers.filter((a) => a.trim().length > 0).length;
  const unansweredCount = totalQuestions - answeredCount;
  const hasInProgressSession = answeredCount > 0 && !hasCompleted;

  const startFreshQuiz = () => {
    setMcAnswers(new Array(mcQuestions.length).fill(null));
    setEssayAnswers(new Array(essayQuestions.length).fill(''));
    setFlaggedIndices(new Set());
    setCurrentIndex(0);
    setHasCompleted(false);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resumeQuiz = () => {
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectMCAnswer = (mcIdx: number, optionIdx: number) => {
    setMcAnswers((prev) => {
      const next = [...prev];
      next[mcIdx] = optionIdx;
      return next;
    });
  };

  const handleChangeEssayAnswer = (essayIdx: number, value: string) => {
    setEssayAnswers((prev) => {
      const next = [...prev];
      next[essayIdx] = value;
      return next;
    });
  };

  const handleToggleFlag = (index: number) => {
    setFlaggedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const completeQuizNow = () => {
    setCompletedAt(new Date());
    setHasCompleted(true);
    setHeaderConfirmOpen(false);
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeaderFinish = () => {
    if (unansweredCount > 0) {
      setHeaderConfirmOpen(true);
    } else {
      completeQuizNow();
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
      return next;
    });
  };

  const handleResetAllOverrides = () => {
    setOverrides({});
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
        ? 'Ulangi Kuis'
        : hasInProgressSession
          ? 'Lanjutkan Kuis'
          : `Mulai Kuis ${examConfig.shortLabel}`;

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
            Kuis SLB Putera Bangsa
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
              onClick={() => setScreen('quiz')}
              className={`whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-slate-900 hover:underline cursor-pointer ${
                screen === 'quiz' ? 'font-semibold text-teal-800 underline' : ''
              }`}
            >
              Kerjakan
            </button>
            <button
              type="button"
              onClick={() => {
                if (hasCompleted) {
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
              Panduan Guru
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
            onClick={() => setScreen('quiz')}
            className={`whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'quiz' ? 'font-bold text-teal-800' : ''
            }`}
          >
            Kerjakan
          </button>
          <button
            type="button"
            onClick={() => (hasCompleted ? setScreen('result') : handleHeaderFinish())}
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
            Panduan Guru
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
            onChangeStudentInfo={setStudentInfo}
            quizMode={quizMode}
            onChangeQuizMode={setQuizMode}
            textScale={textScale}
            onChangeTextScale={setTextScale}
            highContrast={highContrast}
            onChangeHighContrast={setHighContrast}
            onStartQuiz={startFreshQuiz}
            onOpenTeacherGuide={() => setScreen('teacher')}
            hasInProgressSession={hasInProgressSession}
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
            onChangeTextScale={setTextScale}
            highContrast={highContrast}
            onChangeHighContrast={setHighContrast}
            currentIndex={currentIndex}
            onChangeIndex={setCurrentIndex}
            mcAnswers={mcAnswers}
            onSelectMCAnswer={handleSelectMCAnswer}
            essayAnswers={essayAnswers}
            onChangeEssayAnswer={handleChangeEssayAnswer}
            flaggedIndices={flaggedIndices}
            onToggleFlag={handleToggleFlag}
            onFinishQuiz={completeQuizNow}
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
            mcAnswers={mcAnswers}
            essayAnswers={essayAnswers}
            completedAt={completedAt}
            onRestartQuiz={() => {
              setHasCompleted(false);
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
                  Selesaikan kuis {examConfig.shortLabel} sekarang?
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
                onClick={completeQuizNow}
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
