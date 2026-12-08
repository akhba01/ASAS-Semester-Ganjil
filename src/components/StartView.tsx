import { useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  Contrast,
  Type,
  X,
} from 'lucide-react';
import {
  GENERATED_IMAGES,
  OFFICIAL_EXAM_SCHEDULE,
  SCHOOL_INFO,
  SUBJECT_EXAMS,
  SubjectId,
  VisualKey,
} from '../data/questions';
import { BespokeSvgIllustration } from './QuestionVisual';
import { formatRemainingTime } from '../utils/sessionStorage';

export type QuizMode = 'exam' | 'practice';
export type TextScale = 'normal' | 'large';

export interface StudentInfo {
  name: string;
  absen: string;
  kelas: string;
}

interface StartViewProps {
  subject: SubjectId;
  onChangeSubject: (subject: SubjectId) => void;
  studentInfo: StudentInfo;
  onChangeStudentInfo: (next: StudentInfo) => void;
  quizMode: QuizMode;
  onChangeQuizMode: (mode: QuizMode) => void;
  durationMinutes: number;
  onChangeDurationMinutes: (minutes: number) => void;
  textScale: TextScale;
  onChangeTextScale: (scale: TextScale) => void;
  highContrast: boolean;
  onChangeHighContrast: (enabled: boolean) => void;
  onStartQuiz: () => void;
  onOpenTeacherGuide: () => void;
  hasInProgressSession: boolean;
  savedAnsweredCount: number;
  savedTotalQuestions: number;
  savedRemainingSeconds: number;
  onResumeQuiz: () => void;
}

const PREVIEW_BY_SUBJECT: Record<
  SubjectId,
  Array<{ key: VisualKey; label: string }>
> = {
  pkn: [
    { key: 'gereja', label: 'Tempat Ibadah' },
    { key: 'suku_jawa', label: 'Keberagaman Suku' },
    { key: 'petani', label: 'Profesi Petani' },
    { key: 'upacara_bendera', label: 'Upacara Senin' },
  ],
  pai: [
    { key: 'kabah', label: "Ka'bah" },
    { key: 'wudhu', label: 'Berwudhu' },
    { key: 'sholat', label: 'Sholat' },
    { key: 'mengaji', label: 'Mengaji' },
  ],
  matematika: [
    { key: 'mtk_penggaris', label: 'Mengukur Panjang' },
    { key: 'mtk_timbangan_berat', label: 'Timbangan Berat' },
    { key: 'mtk_lama_belajar_2jam', label: 'Satuan Waktu' },
    { key: 'mtk_uang_3000', label: 'Uang Rupiah' },
  ],
  indonesia: [
    { key: 'bi_sapa_guru_pagi', label: 'Sapaan Sopan' },
    { key: 'bi_cuci_tangan', label: 'Cuci Tangan' },
    { key: 'bi_membaca_buku', label: 'Membaca Buku' },
    { key: 'bi_senam', label: 'Senam Pagi' },
  ],
  ipa: [
    { key: 'ipa_pantai', label: 'Kenampakan Pantai' },
    { key: 'ipa_gunung', label: 'Pegunungan' },
    { key: 'ipa_pelangi', label: 'Pelangi' },
    { key: 'ipa_kuda', label: 'Hewan Sekitar' },
  ],
  ips: [
    { key: 'ips_keluarga_inti', label: 'Keluarga' },
    { key: 'ips_rumah', label: 'Lingkungan Rumah' },
    { key: 'ips_suasana_desa', label: 'Suasana Desa' },
    { key: 'ips_reog', label: 'Budaya Nusantara' },
  ],
  inggris: [
    { key: 'en_num_5', label: 'Numbers 1–10' },
    { key: 'en_cat', label: 'Animals' },
    { key: 'en_banana', label: 'Fruits' },
    { key: 'en_carrot', label: 'Vegetables' },
  ],
  binadiri: [
    { key: 'bd_mandi', label: 'Kebersihan Diri' },
    { key: 'bd_rapikan_kasur', label: 'Merapikan Kasur' },
    { key: 'bd_cuci_baju', label: 'Mencuci Baju' },
    { key: 'bd_piring_sendok', label: 'Alat Makan' },
  ],
  jawa: [
    { key: 'jw_gundul_pacul', label: 'Tembang Dolanan' },
    { key: 'jw_bebek', label: 'Arane Kewan' },
    { key: 'jw_angka_4', label: 'Wilangan Jawa' },
    { key: 'jw_topi', label: 'Sandhangan' },
  ],
  pjok: [
    { key: 'pjok_basket', label: 'Bola Basket' },
    { key: 'pjok_sepak_bola', label: 'Sepak Bola' },
    { key: 'pjok_tenis_meja', label: 'Tenis Meja' },
    { key: 'pjok_engklek', label: 'Permainan Engklek' },
  ],
  senibudaya: [
    { key: 'sbk_lukisan', label: 'Karya Lukisan' },
    { key: 'sbk_vas_bunga', label: 'Vas Bunga' },
    { key: 'sbk_angklung', label: 'Alat Musik' },
    { key: 'sbk_origami', label: 'Karya Origami' },
  ],
  keterampilan: [
    { key: 'mjh_jarum_jahit', label: 'Jarum & Benang' },
    { key: 'mjh_gunting_kain', label: 'Gunting Kain' },
    { key: 'mjh_mesin_jahit', label: 'Mesin Jahit' },
    { key: 'mjh_kancing', label: 'Kancing & Pola' },
  ],
};

export function StartView({
  subject,
  onChangeSubject,
  studentInfo,
  onChangeStudentInfo,
  quizMode,
  onChangeQuizMode,
  durationMinutes,
  onChangeDurationMinutes,
  textScale,
  onChangeTextScale,
  highContrast,
  onChangeHighContrast,
  onStartQuiz,
  onOpenTeacherGuide,
  hasInProgressSession,
  savedAnsweredCount,
  savedTotalQuestions,
  savedRemainingSeconds,
  onResumeQuiz,
}: StartViewProps) {
  const [showSchedule, setShowSchedule] = useState(false);
  const examConfig = SUBJECT_EXAMS[subject];
  const previewItems = PREVIEW_BY_SUBJECT[subject];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Left Column: School Identity & Visual Overview */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <div>
            <p className="text-sm font-medium text-teal-700">
              {SCHOOL_INFO.foundation}
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {SCHOOL_INFO.schoolName}
            </h1>
            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              {SCHOOL_INFO.address}
            </p>

            <div className="my-6 h-px bg-slate-200/80" />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
                <span className="font-semibold text-slate-900">
                  {examConfig.subjectName}
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>{SCHOOL_INFO.examTitle}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>{SCHOOL_INFO.academicYear}</span>
                {examConfig.schedule && (
                  <>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="font-semibold text-teal-800">{examConfig.schedule}</span>
                  </>
                )}
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="tabular-nums">{examConfig.examTime}</span>
              </div>

              <button
                type="button"
                onClick={() => setShowSchedule(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                Jadwal Lengkap (7–11 Des)
              </button>
            </div>

            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {examConfig.description}
            </p>

            {/* Key Exam Facts */}
            <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-slate-200/80 py-4">
              <div>
                <dt className="text-xs text-slate-500">Pilihan Ganda</dt>
                <dd className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
                  {examConfig.mcQuestions.length} Soal
                </dd>
                <p className="text-xs text-slate-500 tabular-nums">
                  Bobot {examConfig.mcTotalPoints} poin
                </p>
              </div>
              <div>
                <dt className="text-xs text-slate-500">
                  {subject === 'inggris' ? 'Essay / Isian' : 'Isian Singkat'}
                </dt>
                <dd className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
                  {examConfig.essayQuestions.length} Soal
                </dd>
                <p className="text-xs text-slate-500 tabular-nums">
                  Bobot {examConfig.essayTotalPoints} poin
                </p>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Total Nilai</dt>
                <dd className="mt-1 font-display text-lg font-bold text-teal-700 tabular-nums">
                  100 Poin
                </dd>
                <p className="text-xs text-slate-500">Laporan PDF &amp; CSV</p>
              </div>
            </dl>
          </div>

          {/* Visual Preview Gallery */}
          <div className="mt-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-medium text-slate-500">
                Contoh ilustrasi visual di dalam soal {examConfig.shortLabel}
              </p>
              <button
                type="button"
                onClick={onOpenTeacherGuide}
                className="text-xs font-semibold text-teal-700 underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Panduan Guru
              </button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {previewItems.map((item) => {
                const img = GENERATED_IMAGES[item.key];
                return (
                  <figure
                    key={item.key}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                  >
                    {img ? (
                      <img
                        src={img.src}
                        alt={img.alt}
                        referrerPolicy="no-referrer"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    ) : (
                      <div className="flex aspect-[4/3] w-full items-center justify-center bg-white p-1.5">
                        <BespokeSvgIllustration
                          visual={item.key}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    )}
                    <figcaption className="px-2 py-1.5 text-center text-xs font-medium text-slate-700">
                      {item.label}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right Column: Subject Switcher, Student Form & Mode Selection */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
          <div>
            {/* Subject Switcher */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="block text-sm font-semibold text-slate-800">
                  Pilih Mata Pelajaran
                </span>
                <button
                  type="button"
                  onClick={() => setShowSchedule(true)}
                  className="text-xs font-semibold text-teal-700 underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Lihat jadwal ujian
                </button>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1.5 sm:grid-cols-3">
                {(
                  [
                    'pai',
                    'pkn',
                    'indonesia',
                    'matematika',
                    'ipa',
                    'ips',
                    'inggris',
                    'binadiri',
                    'jawa',
                    'pjok',
                    'senibudaya',
                    'keterampilan',
                  ] as const
                ).map((id) => {
                  const cfg = SUBJECT_EXAMS[id];
                  const active = subject === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChangeSubject(id)}
                      className={`rounded-lg px-2.5 py-2 text-center transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-teal-800 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <span className="block text-xs sm:text-sm font-bold whitespace-nowrap">
                        {cfg.shortLabel}
                      </span>
                      {cfg.schedule && (
                        <span className="block text-[10px] sm:text-[11px] font-medium text-slate-500 truncate">
                          {cfg.schedule}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                12 mapel tersedia sesuai jadwal ujian (termasuk PJOK, Seni Budaya, &amp; Keterampilan Menjahit). Mapel IPAS menyusul.
              </p>
            </div>

            <div className="mt-5">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Identitas Peserta
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Lengkapi data dirimu sebelum memulai ujian {examConfig.shortLabel}.
              </p>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="student-name"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Nama Lengkap Siswa
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={studentInfo.name}
                  onChange={(e) =>
                    onChangeStudentInfo({ ...studentInfo, name: e.target.value })
                  }
                  placeholder="Tulis nama lengkap kamu..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="student-absen"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Nomor Absen
                  </label>
                  <input
                    id="student-absen"
                    type="text"
                    value={studentInfo.absen}
                    onChange={(e) =>
                      onChangeStudentInfo({ ...studentInfo, absen: e.target.value })
                    }
                    placeholder="Contoh: 05"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="student-kelas"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Kelas
                  </label>
                  <input
                    id="student-kelas"
                    type="text"
                    value={studentInfo.kelas}
                    onChange={(e) =>
                      onChangeStudentInfo({ ...studentInfo, kelas: e.target.value })
                    }
                    placeholder="Contoh: VI SDLB-B"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  />
                </div>
              </div>
            </div>

            {/* Mode Selector */}
            <div className="mt-5">
              <span className="block text-sm font-semibold text-slate-800">
                Mode Pengerjaan
              </span>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onChangeQuizMode('exam')}
                  aria-pressed={quizMode === 'exam'}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    quizMode === 'exam'
                      ? 'border-teal-700 bg-teal-50/70 ring-1 ring-teal-700'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm font-bold text-slate-900 whitespace-nowrap">
                      <ClipboardList className="h-4 w-4 text-teal-700 shrink-0" />
                      Mode Ujian (PAS)
                    </span>
                    {quizMode === 'exam' && (
                      <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0" />
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Kerjakan semua soal dulu, lalu lihat nilai dan rekap di akhir.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onChangeQuizMode('practice')}
                  aria-pressed={quizMode === 'practice'}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    quizMode === 'practice'
                      ? 'border-teal-700 bg-teal-50/70 ring-1 ring-teal-700'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm font-bold text-slate-900 whitespace-nowrap">
                      <BookOpenCheck className="h-4 w-4 text-teal-700 shrink-0" />
                      Mode Latihan
                    </span>
                    {quizMode === 'practice' && (
                      <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0" />
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Umpan balik benar atau salah langsung muncul tiap memilih.
                  </p>
                </button>
              </div>
            </div>

            {/* Exam Timer Duration Control */}
            <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Clock className="h-4 w-4 text-slate-500 shrink-0" />
                <span>Durasi Timer Ujian</span>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
                {[45, 60, 90].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => onChangeDurationMinutes(mins)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                      durationMinutes === mins
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {mins} mnt
                  </button>
                ))}
              </div>
            </div>

            {/* Text Comfort Control */}
            <div className="mt-3 flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Type className="h-4 w-4 text-slate-500 shrink-0" />
                <span>Ukuran Teks Soal</span>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
                <button
                  type="button"
                  onClick={() => onChangeTextScale('normal')}
                  className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    textScale === 'normal'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Normal
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTextScale('large')}
                  className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    textScale === 'large'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Besar
                </button>
              </div>
            </div>

            {/* High Contrast Toggle (Low Vision Accessibility) */}
            <div className="mt-3 flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <Contrast className="h-4 w-4 text-slate-500 shrink-0" />
                <div>
                  <span className="block text-sm font-medium text-slate-700">
                    High Contrast
                  </span>
                  <span className="block text-xs text-slate-500">
                    Teks hitam di latar kuning terang / putih
                  </span>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={highContrast}
                aria-label="Aktifkan mode High Contrast"
                onClick={() => onChangeHighContrast(!highContrast)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  highContrast
                    ? 'border-black bg-yellow-300 text-black'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rounded-full border ${
                    highContrast
                      ? 'border-black bg-black'
                      : 'border-slate-400 bg-slate-200'
                  }`}
                />
                {highContrast ? 'Aktif' : 'Mati'}
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            {hasInProgressSession ? (
              <>
                <div className="rounded-xl border border-teal-200 bg-teal-50/70 px-4 py-2.5 text-xs text-teal-950">
                  <span className="font-bold">Progres tersimpan otomatis:</span>{' '}
                  <span className="tabular-nums">
                    {savedAnsweredCount}/{savedTotalQuestions} soal terjawab · Sisa waktu{' '}
                    {formatRemainingTime(savedRemainingSeconds)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onResumeQuiz}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
                >
                  Lanjutkan Ujian {examConfig.shortLabel}
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                >
                  Mulai Baru dari Soal 1
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onStartQuiz}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
              >
                Mulai Ujian {examConfig.shortLabel}
                <ArrowRight className="h-5 w-5" />
              </button>
            )}
          </div>
        </section>
      </div>

      {showSchedule && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="official-schedule-title"
        >
          <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <h2
                  id="official-schedule-title"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Jadwal {SCHOOL_INFO.examTitle} ({SCHOOL_INFO.academicYear})
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {SCHOOL_INFO.schoolName} · Klik mapel yang tersedia untuk langsung memilih.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSchedule(false)}
                aria-label="Tutup jadwal ujian"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-5 space-y-4">
              {OFFICIAL_EXAM_SCHEDULE.map((day) => (
                <div
                  key={day.dayNumber}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      Hari ke-{day.dayNumber} · {day.dateLabel}
                    </span>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      {day.items.length} Mapel
                    </span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {day.items.map((item, idx) => {
                      const isAvailable = item.status === 'available' && item.subjectId;
                      const isSelected = item.subjectId === subject;
                      return (
                        <div
                          key={`${day.dayNumber}-${idx}`}
                          className={`flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between ${
                            isSelected ? 'bg-teal-50/70' : ''
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                              {item.time} · {item.classes}
                            </p>
                          </div>
                          <div className="shrink-0">
                            {isAvailable && item.subjectId ? (
                              <button
                                type="button"
                                onClick={() => {
                                  onChangeSubject(item.subjectId!);
                                  setShowSchedule(false);
                                }}
                                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                                  isSelected
                                    ? 'border-teal-700 bg-teal-700 text-white'
                                    : 'border-teal-700 bg-white text-teal-800 hover:bg-teal-50'
                                }`}
                              >
                                {isSelected ? 'Sedang Dipilih' : 'Pilih Mapel'}
                              </button>
                            ) : (
                              <span className="inline-block rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-500 whitespace-nowrap">
                                Menyusul
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end border-t border-slate-200 bg-slate-50 px-6 py-3">
              <button
                type="button"
                onClick={() => setShowSchedule(false)}
                className="rounded-xl bg-teal-700 px-5 py-2 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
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
