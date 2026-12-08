import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileDown,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  EssayQuestion,
  MCQuestion,
  SCHOOL_INFO,
  SUBJECT_EXAMS,
  SubjectId,
  TeacherOverridesMap,
  checkEssayAnswer,
  getGradeDetails,
} from '../data/questions';
import { downloadResultsPdf } from '../services/pdfReport';
import { CategoryProgressChart } from './CategoryProgressChart';
import { QuizMode, StudentInfo } from './StartView';

interface ResultsViewProps {
  subject: SubjectId;
  quizMode: QuizMode;
  mcQuestions: MCQuestion[];
  essayQuestions: EssayQuestion[];
  overrides: TeacherOverridesMap;
  studentInfo: StudentInfo;
  mcAnswers: Array<number | null>;
  essayAnswers: string[];
  completedAt: Date;
  timedOut?: boolean;
  highContrast?: boolean;
  syncState?: 'none' | 'syncing' | 'synced' | 'queued';
  onRestartQuiz: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'wrong';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const CSV_HEADERS = [
  'Waktu Selesai',
  'Mata Pelajaran',
  'Nama Siswa',
  'Nomor Absen',
  'Kelas',
  'Mode',
  'Benar PG',
  'Total PG',
  'Benar Isian',
  'Total Isian',
  'Nilai Akhir',
  'Predikat',
  'Ringkasan Jawaban PG',
  'Ringkasan Jawaban Isian',
];

export function ResultsView({
  subject,
  quizMode,
  mcQuestions,
  essayQuestions,
  overrides,
  studentInfo,
  mcAnswers,
  essayAnswers,
  completedAt,
  timedOut = false,
  highContrast = false,
  syncState = 'none',
  onRestartQuiz,
}: ResultsViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [printNotice, setPrintNotice] = useState<string | null>(null);

  const examConfig = SUBJECT_EXAMS[subject];

  const mcResults = mcQuestions.map((q, idx) => {
    const chosen = mcAnswers[idx];
    const correctIdx = overrides[q.id]?.correct ?? q.correct;
    const isCorrect = chosen === correctIdx;
    return {
      key: q.id,
      section: 'Pilihan Ganda',
      no: q.no,
      question: q.question,
      topic: q.topic,
      chosenLetter: chosen !== null ? OPTION_LETTERS[chosen] : '-',
      chosenText:
        chosen !== null
          ? `${OPTION_LETTERS[chosen]}. ${q.options[chosen]}`
          : 'Tidak dijawab',
      correctText: `${OPTION_LETTERS[correctIdx]}. ${q.options[correctIdx]}`,
      isCorrect,
    };
  });

  const essayResults = essayQuestions.map((q, idx) => {
    const raw = essayAnswers[idx].trim();
    const isCorrect = checkEssayAnswer(subject, idx, raw);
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
    (mcRight / mcQuestions.length) * examConfig.mcTotalPoints
  );
  const essayPoints = Math.round(
    (essayRight / essayQuestions.length) * examConfig.essayTotalPoints
  );
  const finalScore = mcPoints + essayPoints;
  const gradeInfo = getGradeDetails(finalScore);

  const allItems = [...mcResults, ...essayResults];
  const totalRight = mcRight + essayRight;
  const totalWrong = allItems.length - totalRight;

  const visibleItems = allItems.filter((item) => {
    if (filter === 'correct') return item.isCorrect;
    if (filter === 'wrong') return !item.isCorrect;
    return true;
  });

  const formattedDate = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(completedAt);

  const studentName = studentInfo.name.trim() || 'Peserta Siswa';
  const studentAbsen = studentInfo.absen.trim() || '-';
  const studentKelas = studentInfo.kelas.trim() || '-';
  const modeLabel = quizMode === 'exam' ? 'Ujian (PAS)' : 'Latihan';
  const gradeLabel = `${gradeInfo.grade} (${gradeInfo.label})`;

  const handleDownloadPdf = () => {
    setPrintNotice(null);
    downloadResultsPdf({
      subjectName: examConfig.subjectName,
      subjectShort: examConfig.shortLabel,
      studentName,
      absen: studentAbsen,
      kelas: studentKelas,
      modeLabel,
      completedAtText: formattedDate,
      mcRight,
      mcTotal: mcQuestions.length,
      mcPoints,
      essayRight,
      essayTotal: essayQuestions.length,
      essayPoints,
      finalScore,
      gradeLabel,
      items: allItems,
    });
  };

  const handleBrowserPrint = () => {
    const inIframe = window.self !== window.top;
    let printWorked = true;
    try {
      window.print();
    } catch {
      printWorked = false;
    }

    if (inIframe || !printWorked) {
      setPrintNotice(
        'Dialog cetak browser diblokir oleh jendela pratinjau. Gunakan tombol "Unduh PDF" untuk mengunduh laporan PDF siap cetak, atau cetak dari tautan terpublikasi.'
      );
    } else {
      setPrintNotice(null);
    }
  };

  const handleDownloadCsv = () => {
    const mcSummary = mcResults.map((r) => `${r.no}:${r.chosenLetter}`).join(' ');
    const essaySummary = essayResults
      .map((r) => `${r.no}:${r.chosenText}`)
      .join(' | ');
    const row = [
      formattedDate,
      examConfig.shortLabel,
      studentName,
      studentAbsen,
      studentKelas,
      modeLabel,
      String(mcRight),
      String(mcQuestions.length),
      String(essayRight),
      String(essayQuestions.length),
      String(finalScore),
      gradeLabel,
      mcSummary,
      essaySummary,
    ];
    const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const csv = `${CSV_HEADERS.map(escapeCell).join(',')}\n${row
      .map(escapeCell)
      .join(',')}`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeName = studentName.replace(/[^a-zA-Z0-9_-]/g, '_');
    a.download = `Hasil_${examConfig.shortLabel}_${safeName}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Official Printable Report Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="border-b border-slate-200 pb-5 text-center">
          <p className="text-xs font-semibold text-teal-700">
            {SCHOOL_INFO.foundation}
          </p>
          <h1 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
            {SCHOOL_INFO.schoolName}
          </h1>
          <p className="mt-1 text-xs text-slate-500">{SCHOOL_INFO.address}</p>
          <p className="mt-2 text-sm font-semibold text-slate-800">
            Laporan Hasil {SCHOOL_INFO.examTitle} · {examConfig.subjectName}
          </p>
        </div>

        {/* Score Hero Row */}
        <div className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-teal-200 bg-teal-50/70 px-6 py-7 text-center md:col-span-4">
            <span className="text-xs font-semibold text-teal-800">Nilai Akhir</span>
            <span className="mt-1 font-display text-5xl font-extrabold text-teal-900 tabular-nums">
              {finalScore}
            </span>
            <span className="mt-1 text-sm font-semibold text-teal-800">
              Predikat {gradeInfo.grade} · {gradeInfo.label}
            </span>
          </div>

          <div className="md:col-span-8">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {gradeInfo.greeting}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
              <span>
                Nama:{' '}
                <strong className="text-slate-900">
                  {studentName}
                </strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>
                No. Absen:{' '}
                <strong className="text-slate-900 tabular-nums">
                  {studentAbsen}
                </strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>
                Kelas:{' '}
                <strong className="text-slate-900">{studentKelas}</strong>
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Selesai pada {formattedDate}
              {timedOut ? ' · Waktu ujian berakhir (otomatis diselesaikan)' : ''}
            </p>

            {/* Score Breakdown */}
            <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-4">
              <div>
                <dt className="text-xs text-slate-500">Pilihan Ganda</dt>
                <dd className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
                  {mcRight} / {mcQuestions.length}
                </dd>
                <p className="text-xs text-slate-500 tabular-nums">{mcPoints} poin</p>
              </div>
              <div>
                <dt className="text-xs text-slate-500">
                  {subject === 'inggris' ? 'Essay / Isian' : 'Isian Singkat'}
                </dt>
                <dd className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
                  {essayRight} / {essayQuestions.length}
                </dd>
                <p className="text-xs text-slate-500 tabular-nums">
                  {essayPoints} poin
                </p>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Total Benar</dt>
                <dd className="mt-1 font-display text-lg font-bold text-emerald-700 tabular-nums">
                  {totalRight} / {allItems.length}
                </dd>
                <p className="text-xs text-slate-500 tabular-nums">
                  {Math.round((totalRight / allItems.length) * 100)}% tepat
                </p>
              </div>
            </dl>
          </div>
        </div>

        {/* Action Bar */}
        <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-teal-800 whitespace-nowrap cursor-pointer"
            >
              <FileDown className="h-4 w-4" />
              Unduh PDF
            </button>
            <button
              type="button"
              onClick={handleBrowserPrint}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              Cetak
            </button>
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Unduh CSV
            </button>
            <button
              type="button"
              onClick={onRestartQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Ulangi Ujian
            </button>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'all', label: `Semua (${allItems.length})` },
                { id: 'correct', label: `Benar (${totalRight})` },
                { id: 'wrong', label: `Salah (${totalWrong})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {syncState === 'synced' && (
          <div
            role="status"
            className="no-print mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-900"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>
              Nilai ujian sudah otomatis terkirim dan tersimpan di komputer guru.
            </span>
          </div>
        )}

        {syncState === 'queued' && (
          <div
            role="status"
            className="no-print mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900"
          >
            <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" />
            <span>
              Nilai tersimpan di komputer ini dan akan dikirim otomatis saat WiFi tersambung ke laptop guru.
            </span>
          </div>
        )}

        {printNotice && (
          <div
            role="status"
            className="no-print mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 text-amber-700 shrink-0" />
            <span>{printNotice}</span>
          </div>
        )}
      </section>

      {/* Category Progress Bar Chart */}
      <CategoryProgressChart
        items={allItems}
        subjectLabel={examConfig.shortLabel}
        highContrast={highContrast}
      />

      {/* Detailed Answer Review List */}
      <section className="mt-6">
        <h3 className="font-display text-lg font-bold text-slate-900">
          Pembahasan Jawaban ({examConfig.shortLabel})
        </h3>
        <div className="mt-3 space-y-3">
          {visibleItems.map((item) => (
            <article
              key={item.key}
              className={`print-break-inside-avoid rounded-xl border p-4 sm:p-5 ${
                item.isCorrect
                  ? 'border-emerald-200/80 bg-white'
                  : 'border-red-200/80 bg-red-50/30'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">
                    {item.section} No. {item.no}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.topic}</span>
                </div>

                <span
                  className={`inline-flex items-center gap-1 text-xs font-bold whitespace-nowrap shrink-0 ${
                    item.isCorrect ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {item.isCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Benar
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4" />
                      Perlu Diperbaiki
                    </>
                  )}
                </span>
              </div>

              <p className="mt-2 font-display text-base font-semibold text-slate-900">
                {item.question}
              </p>

              <div className="mt-3 flex flex-col gap-1.5 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                <p className="text-slate-600">
                  Jawaban kamu:{' '}
                  <strong
                    className={
                      item.isCorrect ? 'text-emerald-800' : 'text-red-800'
                    }
                  >
                    {item.chosenText}
                  </strong>
                </p>
                {!item.isCorrect && (
                  <p className="text-slate-600">
                    Kunci jawaban:{' '}
                    <strong className="text-emerald-800">{item.correctText}</strong>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
