import { ChangeEvent, useState } from 'react';
import {
  Check,
  ImagePlus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  EssayQuestion,
  HIJAIYAH_PRESETS,
  MCQuestion,
  SUBJECT_EXAMS,
  SubjectId,
  TeacherOverride,
  TeacherOverridesMap,
} from '../data/questions';
import { QuestionVisual } from './QuestionVisual';
import { TeacherLiveMonitor } from './TeacherLiveMonitor';

interface TeacherPanelProps {
  subject: SubjectId;
  onChangeSubject: (subject: SubjectId) => void;
  mcQuestions: MCQuestion[];
  essayQuestions: EssayQuestion[];
  overrides: TeacherOverridesMap;
  onUpdateOverride: (questionId: string, patch: TeacherOverride | null) => void;
  onResetAllOverrides: () => void;
  onBackToStart: () => void;
  serverAvailable?: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function TeacherPanel({
  subject,
  onChangeSubject,
  mcQuestions,
  essayQuestions,
  overrides,
  onUpdateOverride,
  onResetAllOverrides,
  onBackToStart,
  serverAvailable = false,
}: TeacherPanelProps) {
  const [activeTab, setActiveTab] = useState<'live' | 'guide'>('live');
  const [showKeyTable, setShowKeyTable] = useState(false);

  const examConfig = SUBJECT_EXAMS[subject];
  const mcPerQuestion = examConfig.mcTotalPoints / mcQuestions.length;
  const essayPerQuestion = examConfig.essayTotalPoints / essayQuestions.length;
  const verificationQuestions = mcQuestions.filter((q) => q.needsTeacherVerification);
  const visualQuestions = mcQuestions.filter(
    (q) => q.visual && !q.needsTeacherVerification
  );

  const handleImageUpload = (questionId: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const existing = overrides[questionId] ?? {};
        onUpdateOverride(questionId, {
          ...existing,
          customImageDataUrl: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Panel Guru
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 leading-relaxed">
            Pantau hasil ujian siswa secara otomatis lewat WiFi router, atau verifikasi
            soal dan kunci jawaban untuk mata pelajaran{' '}
            <strong>{examConfig.shortLabel}</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1 rounded-xl bg-slate-200/80 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('live')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'live'
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Rekap Nilai Siswa (Live)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('guide')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'guide'
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Verifikasi &amp; Kunci Soal
            </button>
          </div>

          <button
            type="button"
            onClick={onBackToStart}
            className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800 whitespace-nowrap cursor-pointer"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>

      {activeTab === 'live' ? (
        <TeacherLiveMonitor serverAvailable={serverAvailable} />
      ) : (
        <>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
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
              ).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeSubject(id)}
                  className={`rounded-md px-3 py-1 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    subject === id
                      ? 'bg-white text-teal-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {SUBJECT_EXAMS[id].shortLabel}
                </button>
              ))}
            </div>

            {Object.keys(overrides).length > 0 && (
              <button
                type="button"
                onClick={onResetAllOverrides}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Bawaan
              </button>
            )}
          </div>

      {/* Section 1: Soal yang Perlu Verifikasi Gambar / Huruf */}
      {verificationQuestions.length > 0 && (
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            1. Verifikasi Soal ({examConfig.shortLabel})
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Soal berikut pada dokumen Word tidak menyertakan file gambar aslinya. Pilih
            ilustrasi/huruf yang sesuai atau unggah gambar asli dari komputer Anda.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {verificationQuestions.map((q) => {
              const ov = overrides[q.id] ?? {};
              const currentVisual = ov.visual ?? q.visual;
              const currentArabic = ov.arabic ?? q.arabic ?? '';
              const currentCaption = ov.arabicCaption ?? q.arabicCaption ?? '';
              const currentCorrect = ov.correct ?? q.correct;

              return (
                <div
                  key={q.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-teal-700">
                      PG No. {q.no} · {q.topic}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-700">
                      {q.question}
                    </p>
                    <div className="mt-3">
                      <QuestionVisual
                        visual={currentVisual}
                        arabic={currentArabic || undefined}
                        arabicCaption={currentCaption || undefined}
                        customImageDataUrl={ov.customImageDataUrl}
                        compact
                      />
                    </div>

                    {q.arabic && (
                      <div className="mt-3">
                        <label className="block text-xs font-semibold text-slate-700">
                          Pilih Huruf Hijaiyah
                        </label>
                        <select
                          value={currentArabic}
                          onChange={(e) => {
                            const preset = HIJAIYAH_PRESETS.find(
                              (p) => p.arabic === e.target.value
                            );
                            onUpdateOverride(q.id, {
                              ...ov,
                              arabic: e.target.value,
                              arabicCaption: preset?.caption ?? ov.arabicCaption,
                              customImageDataUrl: undefined,
                            });
                          }}
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                        >
                          {HIJAIYAH_PRESETS.map((preset) => (
                            <option key={preset.arabic} value={preset.arabic}>
                              {preset.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {q.visualPresets && (
                      <div className="mt-3">
                        <label className="block text-xs font-semibold text-slate-700">
                          Pilih Ilustrasi Soal
                        </label>
                        <select
                          value={currentVisual}
                          onChange={(e) => {
                            const chosenPreset = q.visualPresets?.find(
                              (p) => p.visual === e.target.value
                            );
                            onUpdateOverride(q.id, {
                              ...ov,
                              visual: chosenPreset?.visual,
                              correct: chosenPreset?.suggestedCorrect ?? currentCorrect,
                              customImageDataUrl: undefined,
                            });
                          }}
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                        >
                          {q.visualPresets.map((preset) => (
                            <option key={preset.visual} value={preset.visual}>
                              {preset.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="mt-3">
                      <label className="block text-xs font-semibold text-slate-700">
                        Kunci Jawaban Benar
                      </label>
                      <select
                        value={currentCorrect}
                        onChange={(e) =>
                          onUpdateOverride(q.id, {
                            ...ov,
                            correct: Number(e.target.value),
                          })
                        }
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                      >
                        {q.options.map((opt, idx) => (
                          <option key={idx} value={idx}>
                            {OPTION_LETTERS[idx]}. {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <label className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap">
                        <ImagePlus className="h-3.5 w-3.5" />
                        Unggah Gambar
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => handleImageUpload(q.id, e)}
                        />
                      </label>
                      {ov.customImageDataUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateOverride(q.id, {
                              ...ov,
                              customImageDataUrl: undefined,
                            })
                          }
                          title="Hapus gambar kustom"
                          className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    <input
                      type="url"
                      value={
                        ov.customImageDataUrl?.startsWith('https://')
                          ? ov.customImageDataUrl
                          : ''
                      }
                      onChange={(e) => {
                        const val = e.target.value.trim();
                        onUpdateOverride(q.id, {
                          ...ov,
                          customImageDataUrl: val || undefined,
                        });
                      }}
                      placeholder="Atau tempel URL https://..."
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Section 2: Ganti Ilustrasi Soal Bergambar Lainnya */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-slate-900">
          2. Ilustrasi Soal Lainnya ({examConfig.shortLabel})
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Semua soal sudah dilengkapi ilustrasi edukatif lokal dan SVG bawaan. Anda
          tetap dapat mengunggah gambar atau menempelkan tautan URL gambar kustom.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visualQuestions.map((q) => {
            const ov = overrides[q.id];
            const hasCustom = Boolean(ov?.customImageDataUrl);
            return (
              <div
                key={q.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 p-4"
              >
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    PG No. {q.no} · {q.topic}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 line-clamp-2">
                    {q.question}
                  </p>
                  <div className="mt-3">
                    <QuestionVisual
                      visual={q.visual}
                      customImageDataUrl={ov?.customImageDataUrl}
                      compact
                    />
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <label className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap">
                      <ImagePlus className="h-3.5 w-3.5" />
                      Unggah Gambar
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => handleImageUpload(q.id, e)}
                      />
                    </label>
                    {hasCustom && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateOverride(q.id, {
                            ...ov,
                            customImageDataUrl: undefined,
                          })
                        }
                        title="Hapus gambar kustom"
                        className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <input
                    type="url"
                    value={
                      ov?.customImageDataUrl?.startsWith('https://')
                        ? ov.customImageDataUrl
                        : ''
                    }
                    onChange={(e) => {
                      const val = e.target.value.trim();
                      onUpdateOverride(q.id, {
                        ...ov,
                        customImageDataUrl: val || undefined,
                      });
                    }}
                    placeholder="Atau tempel URL https://..."
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Kunci Jawaban Lengkap */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              3. Daftar Kunci Jawaban Lengkap ({examConfig.shortLabel})
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              Penilaian otomatis: {mcQuestions.length} PG (×{mcPerQuestion} poin ={' '}
              {examConfig.mcTotalPoints}) + {essayQuestions.length} Isian (×
              {essayPerQuestion} poin = {examConfig.essayTotalPoints}).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowKeyTable((prev) => !prev)}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
          >
            {showKeyTable ? 'Sembunyikan Kunci' : 'Tampilkan Kunci Jawaban'}
          </button>
        </div>

        {showKeyTable && (
          <div className="mt-5 space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Bagian A: Pilihan Ganda (No. 1–{mcQuestions.length})
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
                {mcQuestions.map((q) => {
                  const correctIdx = overrides[q.id]?.correct ?? q.correct;
                  return (
                    <div
                      key={q.id}
                      className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs"
                    >
                      <span className="font-semibold text-slate-500 tabular-nums">
                        No. {q.no}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-teal-800">
                        <Check className="h-3.5 w-3.5" />
                        {OPTION_LETTERS[correctIdx]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Bagian B: Isian Singkat (No. 1–{essayQuestions.length})
              </h3>
              <div className="mt-3 space-y-2">
                {essayQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="flex flex-col justify-between gap-1 rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm sm:flex-row sm:items-center"
                  >
                    <span className="text-slate-700">
                      <strong className="tabular-nums">{q.no}.</strong> {q.question}
                    </span>
                    <span className="font-semibold text-teal-800 whitespace-nowrap shrink-0">
                      {q.ideal}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
        </>
      )}
    </div>
  );
}
