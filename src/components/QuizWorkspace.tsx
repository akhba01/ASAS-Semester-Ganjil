import { useEffect, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Contrast,
  Flag,
  Type,
  XCircle,
} from 'lucide-react';
import {
  EssayQuestion,
  MCQuestion,
  SUBJECT_EXAMS,
  SubjectId,
  TeacherOverridesMap,
  checkEssayAnswer,
} from '../data/questions';
import { OptionThumbnail, QuestionVisual } from './QuestionVisual';
import { QuizMode, StudentInfo, TextScale } from './StartView';
import { FIVE_MINUTES_SECONDS, formatRemainingTime } from '../utils/sessionStorage';

interface QuizWorkspaceProps {
  subject: SubjectId;
  mcQuestions: MCQuestion[];
  essayQuestions: EssayQuestion[];
  overrides: TeacherOverridesMap;
  studentInfo: StudentInfo;
  quizMode: QuizMode;
  textScale: TextScale;
  onChangeTextScale: (scale: TextScale) => void;
  highContrast: boolean;
  onChangeHighContrast: (enabled: boolean) => void;
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  mcAnswers: Array<number | null>;
  onSelectMCAnswer: (mcIdx: number, optionIdx: number) => void;
  essayAnswers: string[];
  onChangeEssayAnswer: (essayIdx: number, value: string) => void;
  flaggedIndices: Set<number>;
  onToggleFlag: (index: number) => void;
  remainingSeconds: number;
  onFinishQuiz: () => void;
}

type NavFilter = 'all' | 'unanswered' | 'flagged';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function QuizWorkspace({
  subject,
  mcQuestions,
  essayQuestions,
  overrides,
  studentInfo,
  quizMode,
  textScale,
  onChangeTextScale,
  highContrast,
  onChangeHighContrast,
  currentIndex,
  onChangeIndex,
  mcAnswers,
  onSelectMCAnswer,
  essayAnswers,
  onChangeEssayAnswer,
  flaggedIndices,
  onToggleFlag,
  remainingSeconds,
  onFinishQuiz,
}: QuizWorkspaceProps) {
  const [navFilter, setNavFilter] = useState<NavFilter>('all');
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const mcCount = mcQuestions.length;
  const totalQuestions = mcCount + essayQuestions.length;
  const isMC = currentIndex < mcCount;
  const mcItem = isMC ? mcQuestions[currentIndex] : null;
  const essayIdx = currentIndex - mcCount;
  const essayItem = !isMC ? essayQuestions[essayIdx] : null;

  const answeredCount =
    mcAnswers.filter((a) => a !== null).length +
    essayAnswers.filter((a) => a.trim().length > 0).length;
  const unansweredCount = totalQuestions - answeredCount;
  const progressPct = Math.round((answeredCount / totalQuestions) * 100);

  const isFlagged = flaggedIndices.has(currentIndex);
  const subjectLabel = SUBJECT_EXAMS[subject].shortLabel;
  const isFiveMinuteWarning =
    remainingSeconds > 0 && remainingSeconds <= FIVE_MINUTES_SECONDS;
  const isCriticalMinute = remainingSeconds > 0 && remainingSeconds <= 60;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showConfirmModal) {
        if (e.key === 'Escape') setShowConfirmModal(false);
        return;
      }

      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight' && currentIndex < totalQuestions - 1) {
        e.preventDefault();
        onChangeIndex(currentIndex + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        e.preventDefault();
        onChangeIndex(currentIndex - 1);
      } else if (isMC && mcItem) {
        const chosen = mcAnswers[currentIndex];
        const locked = quizMode === 'practice' && chosen !== null;
        if (locked) return;

        const keyMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        const mapped = keyMap[e.key.toLowerCase()];
        if (mapped !== undefined && mapped < mcItem.options.length) {
          e.preventDefault();
          onSelectMCAnswer(currentIndex, mapped);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentIndex,
    isMC,
    mcAnswers,
    mcItem,
    onChangeIndex,
    onSelectMCAnswer,
    quizMode,
    showConfirmModal,
    totalQuestions,
  ]);

  const handleRequestFinish = () => {
    if (unansweredCount > 0) {
      setShowConfirmModal(true);
    } else {
      onFinishQuiz();
    }
  };

  const currentQuestionId = isMC ? mcItem!.id : essayItem!.id;
  const currentOverride = overrides[currentQuestionId];

  const resolvedVisual =
    currentOverride?.visual ?? (isMC ? mcItem?.visual : essayItem?.visual);
  const resolvedArabic = currentOverride?.arabic ?? (isMC ? mcItem?.arabic : undefined);
  const resolvedArabicCaption =
    currentOverride?.arabicCaption ?? (isMC ? mcItem?.arabicCaption : undefined);
  const resolvedCorrect =
    isMC && mcItem ? (currentOverride?.correct ?? mcItem.correct) : -1;

  const isQuestionAnswered = (idx: number) => {
    if (idx < mcCount) return mcAnswers[idx] !== null;
    return essayAnswers[idx - mcCount].trim().length > 0;
  };

  const filteredIndices = Array.from({ length: totalQuestions }, (_, i) => i).filter(
    (idx) => {
      if (navFilter === 'unanswered') return !isQuestionAnswered(idx);
      if (navFilter === 'flagged') return flaggedIndices.has(idx);
      return true;
    }
  );

  const chosenMC = isMC ? mcAnswers[currentIndex] : null;
  const showPracticeFeedback = quizMode === 'practice' && isMC && chosenMC !== null;
  const isCurrentMCRight = chosenMC === resolvedCorrect;

  const currentEssayValue = !isMC ? essayAnswers[essayIdx] : '';
  const showEssayPracticeHint =
    quizMode === 'practice' && !isMC && currentEssayValue.trim().length > 0;
  const isCurrentEssayRight =
    !isMC && checkEssayAnswer(subject, essayIdx, currentEssayValue);

  const hasVisualOptions = Boolean(isMC && mcItem?.optionVisuals);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Top Quiz Status Row */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-semibold text-teal-800">{subjectLabel}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-semibold text-slate-900">
              {studentInfo.name.trim() || 'Peserta Siswa'}
            </span>
            {studentInfo.kelas.trim() && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Kelas {studentInfo.kelas.trim()}</span>
              </>
            )}
            {studentInfo.absen.trim() && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="tabular-nums">No. {studentInfo.absen.trim()}</span>
              </>
            )}
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>{quizMode === 'exam' ? 'Mode Ujian' : 'Mode Latihan'}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div
              aria-label="Sisa waktu ujian"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors ${
                isCriticalMinute
                  ? 'border-red-500 bg-red-50 text-red-900 ring-1 ring-red-400'
                  : isFiveMinuteWarning
                    ? 'border-amber-500 bg-amber-50 text-amber-950 ring-1 ring-amber-400'
                    : 'border-slate-200 bg-white text-slate-800'
              }`}
            >
              {isFiveMinuteWarning ? (
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 animate-pulse" />
              ) : (
                <Clock className="h-3.5 w-3.5 text-teal-700 shrink-0" />
              )}
              <span>Sisa Waktu {formatRemainingTime(remainingSeconds)}</span>
            </div>
            <span className="text-sm font-semibold text-slate-700 tabular-nums">
              Terjawab {answeredCount} dari {totalQuestions} ({progressPct}%)
            </span>
            <button
              type="button"
              onClick={() =>
                onChangeTextScale(textScale === 'normal' ? 'large' : 'normal')
              }
              title="Ubah ukuran teks soal"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Type className="h-3.5 w-3.5 text-slate-500" />
              {textScale === 'normal' ? 'Teks Besar' : 'Teks Normal'}
            </button>
            <button
              type="button"
              role="switch"
              aria-checked={highContrast}
              onClick={() => onChangeHighContrast(!highContrast)}
              title="Aktifkan atau matikan mode High Contrast untuk low vision"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                highContrast
                  ? 'border-black bg-yellow-300 text-black'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Contrast className="h-3.5 w-3.5" />
              High Contrast
            </button>
          </div>
        </div>

        <div
          className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
          aria-valuenow={answeredCount}
          aria-valuemin={0}
          aria-valuemax={totalQuestions}
          aria-label="Progres pengerjaan soal"
        >
          <div
            className="h-full rounded-full bg-teal-600 transition-transform duration-200 ease-out origin-left"
            style={{ transform: `scaleX(${Math.max(0.02, answeredCount / totalQuestions)})` }}
          />
        </div>

        {isFiveMinuteWarning && (
          <div
            role="alert"
            className={`mt-3 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold ${
              isCriticalMinute
                ? 'border-red-400 bg-red-50 text-red-950'
                : 'border-amber-400 bg-amber-50 text-amber-950'
            }`}
          >
            <AlertTriangle className="h-5 w-5 shrink-0 animate-pulse" />
            <span>
              {isCriticalMinute
                ? `Waktu hampir habis! Sisa waktu tinggal ${formatRemainingTime(remainingSeconds)}. Segera periksa dan selesaikan ujian.`
                : `Peringatan waktu: Sisa waktu tersisa ${formatRemainingTime(remainingSeconds)} (kurang dari 5 menit). Ayo periksa kembali jawabanmu.`}
            </span>
          </div>
        )}
      </div>

      {/* Two-Zone Educational Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Main Stage (~68%) */}
        <main className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
              <span className="font-display font-bold text-teal-800 tabular-nums">
                {isMC
                  ? `Pilihan Ganda No. ${mcItem!.no}`
                  : `Isian Singkat No. ${essayItem!.no}`}
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-500">
                {isMC ? mcItem!.topic : essayItem!.topic}
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-500 tabular-nums">
                Soal {currentIndex + 1} / {totalQuestions}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onToggleFlag(currentIndex)}
              aria-pressed={isFlagged}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isFlagged
                  ? 'border-amber-400 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              {isFlagged ? 'Ditandai Ragu' : 'Tandai Ragu'}
            </button>
          </div>

          <div className="mt-6 space-y-6">
            <QuestionVisual
              visual={resolvedVisual}
              arabic={resolvedArabic}
              arabicCaption={resolvedArabicCaption}
              customImageDataUrl={currentOverride?.customImageDataUrl}
            />

            <h2
              className={`font-display font-bold text-slate-900 leading-snug ${
                textScale === 'large'
                  ? 'text-2xl sm:text-3xl'
                  : 'text-xl sm:text-2xl'
              }`}
            >
              {isMC ? mcItem!.question : essayItem!.question}
            </h2>
          </div>

          {/* Answer Input Area */}
          {isMC && mcItem ? (
            <div
              className={`mt-6 ${
                hasVisualOptions
                  ? mcItem.options.length === 3
                    ? 'grid grid-cols-1 gap-3.5 sm:grid-cols-3'
                    : 'grid grid-cols-1 gap-3.5 sm:grid-cols-2'
                  : 'space-y-3'
              }`}
              role="radiogroup"
              aria-label="Pilihan jawaban"
            >
              {mcItem.options.map((opt, idx) => {
                const isSelected = chosenMC === idx;
                const isCorrectOption = idx === resolvedCorrect;
                const isLocked = quizMode === 'practice' && chosenMC !== null;
                const optVisual = mcItem.optionVisuals?.[idx];

                let containerStyle =
                  'border-slate-200 bg-white text-slate-900 hover:border-teal-600 hover:bg-teal-50/40';
                let letterStyle = 'bg-slate-100 text-slate-700';

                if (showPracticeFeedback) {
                  if (isCorrectOption) {
                    containerStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                    letterStyle = 'bg-emerald-600 text-white';
                  } else if (isSelected) {
                    containerStyle = 'border-red-600 bg-red-50 text-red-950';
                    letterStyle = 'bg-red-600 text-white';
                  } else {
                    containerStyle = 'border-slate-200 bg-slate-50/50 text-slate-500';
                    letterStyle = 'bg-slate-200/70 text-slate-500';
                  }
                } else if (isSelected) {
                  containerStyle =
                    'border-teal-700 bg-teal-50/80 text-teal-950 ring-1 ring-teal-700';
                  letterStyle = 'bg-teal-700 text-white';
                }

                if (optVisual) {
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isLocked}
                      onClick={() => onSelectMCAnswer(currentIndex, idx)}
                      className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 ${
                        isLocked ? 'cursor-default' : 'cursor-pointer'
                      } ${containerStyle}`}
                    >
                      <OptionThumbnail visual={optVisual} />

                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold ${letterStyle}`}
                          >
                            {OPTION_LETTERS[idx]}
                          </span>
                          <span
                            className={`font-semibold leading-snug ${
                              textScale === 'large' ? 'text-base' : 'text-sm'
                            }`}
                          >
                            {opt}
                          </span>
                        </span>

                        {showPracticeFeedback && isCorrectOption && (
                          <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" />
                        )}
                        {showPracticeFeedback && isSelected && !isCorrectOption && (
                          <XCircle className="h-5 w-5 text-red-700 shrink-0" />
                        )}
                        {!showPracticeFeedback && isSelected && (
                          <Check className="h-5 w-5 text-teal-700 shrink-0" />
                        )}
                      </div>
                    </button>
                  );
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={isLocked}
                    onClick={() => onSelectMCAnswer(currentIndex, idx)}
                    className={`flex min-h-[56px] w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 ${
                      isLocked ? 'cursor-default' : 'cursor-pointer'
                    } ${containerStyle}`}
                  >
                    <span className="flex items-center gap-3.5">
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display text-sm font-bold ${letterStyle}`}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span
                        className={`font-medium leading-snug ${
                          textScale === 'large' ? 'text-xl' : 'text-base sm:text-lg'
                        }`}
                      >
                        {opt}
                      </span>
                    </span>

                    {showPracticeFeedback && isCorrectOption && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 whitespace-nowrap shrink-0">
                        <CheckCircle2 className="h-5 w-5" />
                        Benar
                      </span>
                    )}
                    {showPracticeFeedback && isSelected && !isCorrectOption && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-red-700 whitespace-nowrap shrink-0">
                        <XCircle className="h-5 w-5" />
                        Salah
                      </span>
                    )}
                    {!showPracticeFeedback && isSelected && (
                      <Check className="h-5 w-5 text-teal-700 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-6">
              <label
                htmlFor="essay-answer-input"
                className="block text-sm font-semibold text-slate-700"
              >
                Ketik jawaban singkatmu di bawah ini:
              </label>
              <input
                id="essay-answer-input"
                type="text"
                value={currentEssayValue}
                onChange={(e) => onChangeEssayAnswer(essayIdx, e.target.value)}
                placeholder="Tulis jawabanmu di sini..."
                className={`mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-4 font-medium text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 ${
                  textScale === 'large' ? 'text-xl' : 'text-lg'
                }`}
              />
              <p className="mt-2 text-xs text-slate-500">
                Jawaban otomatis tersimpan saat kamu mengetik.
              </p>
            </div>
          )}

          {showPracticeFeedback && (
            <div
              role="status"
              className={`mt-5 flex items-start gap-3 rounded-xl border p-4 ${
                isCurrentMCRight
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {isCurrentMCRight ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-700 shrink-0" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 text-red-700 shrink-0" />
              )}
              <div className="text-sm leading-relaxed">
                {isCurrentMCRight ? (
                  <p className="font-semibold">
                    Benar! Pilihanmu tepat sekali. Silakan lanjut ke soal berikutnya.
                  </p>
                ) : (
                  <p>
                    <span className="font-semibold">Kurang tepat.</span> Jawaban yang
                    benar adalah{' '}
                    <span className="font-bold">
                      {OPTION_LETTERS[resolvedCorrect]}. {mcItem!.options[resolvedCorrect]}
                    </span>
                    .
                  </p>
                )}
              </div>
            </div>
          )}

          {showEssayPracticeHint && essayItem && (
            <div
              role="status"
              className={`mt-5 flex items-start gap-3 rounded-xl border p-4 ${
                isCurrentEssayRight
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {isCurrentEssayRight ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-700 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 text-slate-500 shrink-0" />
              )}
              <p className="text-sm leading-relaxed">
                {isCurrentEssayRight
                  ? 'Bagus! Jawaban isianmu sudah sesuai dengan kunci.'
                  : 'Terus lengkapi jawabanmu. Kamu juga bisa memeriksa kunci jawaban setelah menekan Selesai.'}
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => onChangeIndex(currentIndex - 1)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              Sebelumnya
            </button>

            <div className="flex items-center gap-2.5">
              {currentIndex < totalQuestions - 1 ? (
                <button
                  type="button"
                  onClick={() => onChangeIndex(currentIndex + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Selanjutnya
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRequestFinish}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Selesai &amp; Lihat Nilai
                </button>
              )}
            </div>
          </div>
        </main>

        {/* Right Sidebar: Question Navigator Deck */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-6 lg:col-span-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              Navigasi Soal
            </h3>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {answeredCount}/{totalQuestions} selesai
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: 'unanswered', label: `Kosong (${unansweredCount})` },
                { id: 'flagged', label: `Ragu (${flaggedIndices.size})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setNavFilter(tab.id)}
                className={`rounded-md px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                  navFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filteredIndices.length === 0 ? (
            <p className="mt-6 rounded-xl border border-slate-100 bg-slate-50 px-4 py-6 text-center text-xs text-slate-500">
              {navFilter === 'unanswered'
                ? 'Semua soal sudah terjawab.'
                : 'Belum ada soal yang ditandai ragu.'}
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-5 gap-2">
              {filteredIndices.map((idx) => {
                const isCurrent = idx === currentIndex;
                const answered = isQuestionAnswered(idx);
                const flagged = flaggedIndices.has(idx);
                const isEssaySlot = idx >= mcCount;
                const label = isEssaySlot ? `Isi ${idx - mcCount + 1}` : `${idx + 1}`;

                let btnStyle =
                  'border-slate-200 bg-white text-slate-700 hover:border-slate-400';
                if (answered) {
                  btnStyle = 'border-teal-700 bg-teal-700 text-white hover:bg-teal-800';
                }
                if (flagged) {
                  btnStyle = answered
                    ? 'border-amber-500 bg-teal-700 text-white ring-2 ring-amber-400'
                    : 'border-amber-400 bg-amber-50 text-amber-900';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onChangeIndex(idx)}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`relative flex h-10 items-center justify-center rounded-lg border text-xs font-bold tabular-nums transition-colors cursor-pointer ${btnStyle} ${
                      isCurrent ? 'ring-2 ring-slate-900 ring-offset-1' : ''
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-xs bg-teal-700" aria-hidden="true" />
              Terjawab
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-3 w-3 rounded-xs border border-amber-400 bg-amber-50"
                aria-hidden="true"
              />
              Ragu
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-3 w-3 rounded-xs border border-slate-300 bg-white"
                aria-hidden="true"
              />
              Belum
            </span>
          </div>

          <button
            type="button"
            onClick={handleRequestFinish}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-teal-700 bg-white px-4 py-2.5 text-sm font-bold text-teal-800 transition-colors hover:bg-teal-50 whitespace-nowrap cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" />
            Selesai &amp; Lihat Nilai
          </button>
        </aside>
      </div>

      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-finish-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-6 w-6 text-amber-600 shrink-0" />
              <div>
                <h3
                  id="confirm-finish-title"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Masih ada {unansweredCount} soal belum dijawab
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Kamu baru menjawab {answeredCount} dari {totalQuestions} soal. Apakah
                  kamu ingin mengakhiri ujian sekarang atau kembali memeriksa soal yang
                  kosong?
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  setNavFilter('unanswered');
                }}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
              >
                Periksa Soal Kosong
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  onFinishQuiz();
                }}
                className="rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-800 whitespace-nowrap cursor-pointer"
              >
                Ya, Lihat Nilai
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
