import { INDONESIA_ESSAY_QUESTIONS, INDONESIA_MC_QUESTIONS } from './indonesiaQuestions';
import { MATEMATIKA_ESSAY_QUESTIONS, MATEMATIKA_MC_QUESTIONS } from './matematikaQuestions';

export type SubjectId = 'pkn' | 'pai' | 'matematika' | 'indonesia';

export type VisualKey =
  // PAI visuals
  | 'kabah'
  | 'haji'
  | 'wudhu'
  | 'sholat'
  | 'doa'
  | 'mengaji'
  | 'masjid'
  | 'songkok'
  | 'sajadah'
  | 'mukena'
  | 'quran'
  // PKN main & preset visuals
  | 'gereja'
  | 'pura'
  | 'vihara'
  | 'suku_jawa'
  | 'suku_papua'
  | 'suku_bali'
  | 'suku_sunda'
  | 'hidup_rukun'
  | 'petani'
  | 'guru'
  | 'nelayan'
  | 'rendang_padang'
  | 'gudeg_jogja'
  | 'upacara_bendera'
  | 'olahraga_pagi'
  | 'hutan_banjir'
  | 'pulau_jawa'
  | 'lampu_merah'
  | 'lampu_hijau'
  | 'helm_berkendara'
  | 'berdoa_mulai'
  | 'tolong_teman'
  // PKN visual option cards (Q21-Q30)
  | 'opt_tanam_pohon'
  | 'opt_buang_sampah'
  | 'opt_tebang_pohon'
  | 'opt_makan_ayam'
  | 'opt_sayang_kucing'
  | 'opt_lempar_burung'
  | 'opt_tarik_ekor'
  | 'opt_tendang_hewan'
  | 'opt_musyawarah'
  | 'opt_main_sendiri'
  | 'opt_tidur_kelas'
  | 'opt_bertengkar'
  | 'opt_sumpah_pemuda'
  | 'opt_main_game'
  | 'opt_belanja_pasar'
  | 'opt_berenang'
  | 'opt_rukun_kelas'
  | 'opt_rebut_buku'
  | 'opt_ejek_teman'
  | 'opt_coret_meja'
  | 'opt_bantu_ibu'
  | 'opt_berbagi_makan'
  | 'opt_ganggui_ibadah'
  | 'opt_sikap_siap'
  | 'opt_ngobrol_upacara'
  | 'opt_jongkok_upacara'
  | 'opt_lari_upacara'
  // Universal question illustrations
  | 'suku_indonesia'
  | 'natal_pohon'
  | 'buang_sampah_tegur'
  | 'belasungkawa'
  | 'kerja_bakti'
  | 'tenang_ibadah'
  | 'hati_hati_jalan'
  | 'rukun_islam_lima'
  | 'adzan_masjid'
  | 'doa_makan'
  | 'ramadhan_hilal'
  | 'alam_ciptaan'
  | 'berkata_jujur'
  | 'waktu_sholat'
  | 'ucap_salam'
  | 'salam_assalamualaikum'
  | 'hormat_orangtua'
  | 'cahaya_nabi'
  // Matematika visuals & option cards
  | 'mtk_8_pensil'
  | 'mtk_6_motor'
  | 'mtk_4_ember'
  | 'mtk_5_batu'
  | 'mtk_6_bunga'
  | 'mtk_tambah_2_1'
  | 'mtk_tambah_3_2'
  | 'mtk_uang_3000'
  | 'mtk_uang_4000'
  | 'mtk_uang_6000'
  | 'mtk_uang_7000'
  | 'mtk_uang_1400'
  | 'mtk_uang_2500'
  | 'mtk_timbangan_berat'
  | 'mtk_timbangan_orang'
  | 'mtk_berat_telur_1kg'
  | 'mtk_penggaris'
  | 'mtk_termometer'
  | 'mtk_panjang_12cm'
  | 'mtk_kecepatan_80'
  | 'mtk_lama_belajar_2jam'
  | 'mtk_jam_dinding'
  | 'mtk_jam_1'
  | 'mtk_jam_2'
  | 'mtk_jam_3'
  | 'mtk_jam_5'
  | 'mtk_jam_0600'
  | 'mtk_jam_7'
  | 'mtk_jam_0730'
  | 'mtk_jam_8'
  | 'mtk_jam_9'
  | 'mtk_bangun_persegi_panjang'
  | 'mtk_bangun_segitiga'
  | 'mtk_bangun_lingkaran'
  | 'mtk_uang_2000_card'
  | 'mtk_uang_5000_card'
  | 'mtk_uang_10000_card'
  | 'mtk_kurang_5_3'
  | 'mtk_kurang_4_1'
  | 'mtk_banding_kue_apel'
  | 'mtk_banding_pensil_penghapus'
  | 'mtk_urutan_bilangan_5'
  | 'mtk_isian_kurang_5_2'
  | 'mtk_isian_kurang_6_2'
  | 'mtk_isian_kurang_4_2'
  | 'mtk_isian_kurang_7_3'
  | 'mtk_isian_tambah_4_3'
  // Bahasa Indonesia visuals & option cards
  | 'bi_mata'
  | 'bi_kaki'
  | 'bi_mulut'
  | 'bi_hidung'
  | 'bi_telinga_radio'
  | 'bi_gambar_bapak'
  | 'bi_gambar_ibu'
  | 'bi_gambar_kakek'
  | 'bi_ayah_koran'
  | 'bi_ibu_menyapu'
  | 'bi_anak_tidur'
  | 'bi_sapa_guru_pagi'
  | 'bi_menyapu_halaman'
  | 'bi_lap_kaca'
  | 'bi_selang_air'
  | 'bi_kabel'
  | 'bi_tali'
  | 'bi_siram_tanaman'
  | 'bi_bermain_luang'
  | 'bi_makan_sehat'
  | 'bi_cuci_piring'
  | 'bi_masker'
  | 'bi_sabun'
  | 'bi_handuk'
  | 'bi_sampo'
  | 'bi_pakai_baju'
  | 'bi_cuci_tangan'
  | 'bi_ayam_2kaki'
  | 'bi_warna_kuning'
  | 'bi_warna_biru'
  | 'bi_warna_coklat'
  | 'bi_daun_hijau'
  | 'bi_ikan_air'
  | 'bi_apel'
  | 'bi_jeruk'
  | 'bi_semangka'
  | 'bi_bawang'
  | 'bi_cabai'
  | 'bi_rani_menari'
  | 'bi_senam'
  | 'bi_radio_tari'
  | 'bi_membaca_buku'
  | 'bi_tebalkan_buku'
  | 'bi_jiplak_mata'
  | 'bi_apotek_obat'
  | 'bi_rini_sakit';

export interface VisualPresetOption {
  label: string;
  visual: VisualKey;
  suggestedCorrect: number;
}

export interface MCQuestion {
  id: string;
  no: number;
  question: string;
  options: string[];
  optionVisuals?: VisualKey[];
  correct: number;
  visual?: VisualKey;
  arabic?: string;
  arabicCaption?: string;
  needsTeacherVerification?: boolean;
  visualPresets?: VisualPresetOption[];
  topic: string;
}

export interface EssayQuestion {
  id: string;
  no: number;
  question: string;
  keywords: string[];
  ideal: string;
  visual?: VisualKey;
  topic: string;
}

export interface TeacherOverride {
  arabic?: string;
  arabicCaption?: string;
  visual?: VisualKey;
  correct?: number;
  customImageDataUrl?: string;
}

export type TeacherOverridesMap = Record<string, TeacherOverride>;

export interface ExamScheduleItem {
  name: string;
  time: string;
  classes: string;
  subjectId?: SubjectId;
  status: 'available' | 'upcoming';
}

export interface ExamScheduleDay {
  dayNumber: number;
  dateLabel: string;
  items: ExamScheduleItem[];
}

export interface SubjectExamConfig {
  id: SubjectId;
  shortLabel: string;
  subjectName: string;
  schedule?: string;
  examTime: string;
  mcQuestions: MCQuestion[];
  essayQuestions: EssayQuestion[];
  description: string;
}

export const SCHOOL_INFO = {
  foundation: 'Yayasan Putera Bangsa',
  schoolName: 'Sekolah Luar Biasa B-C "Putera Bangsa"',
  address:
    'Jl. Hasannudin No. 111, Telp. (0351) 369864 · Desa Pagotan, Kec. Geger, Kab. Madiun',
  examTitle: 'Sumatif Akhir Semester Ganjil',
  academicYear: 'Tahun Pelajaran 2026/2027',
};

export const OFFICIAL_EXAM_SCHEDULE: ExamScheduleDay[] = [
  {
    dayNumber: 1,
    dateLabel: 'Senin, 07 Desember 2026',
    items: [
      {
        name: 'Pendidikan Agama Islam dan Budi Pekerti',
        time: '07.30 – 08.30 WIB',
        classes: 'Kelas 1–2, 3–6, 7–8, 10–12',
        subjectId: 'pai',
        status: 'available',
      },
      {
        name: 'Pendidikan Pancasila (PKN)',
        time: '08.30 – 09.30 WIB',
        classes: 'Kelas 1–2, 3–6, 7–8, 10–12',
        subjectId: 'pkn',
        status: 'available',
      },
    ],
  },
  {
    dayNumber: 2,
    dateLabel: 'Selasa, 08 Desember 2026',
    items: [
      {
        name: 'Bahasa Indonesia',
        time: '07.30 – 08.30 WIB',
        classes: 'Kelas 1–2, 3–6, 7–8, 10–12',
        subjectId: 'indonesia',
        status: 'available',
      },
      {
        name: 'Matematika',
        time: '08.30 – 09.30 WIB',
        classes: 'Kelas 1–2, 3–6, 7–8, 10–12',
        subjectId: 'matematika',
        status: 'available',
      },
    ],
  },
  {
    dayNumber: 3,
    dateLabel: 'Rabu, 09 Desember 2026',
    items: [
      {
        name: 'Ilmu Pengetahuan Alam (IPA)',
        time: '07.30 – 08.30 WIB',
        classes: 'Kelas 7–8, 10–12',
        status: 'upcoming',
      },
      {
        name: 'Ilmu Pengetahuan Sosial (IPS)',
        time: '08.30 – 09.30 WIB',
        classes: 'Kelas 7–8, 10–12',
        status: 'upcoming',
      },
      {
        name: 'Bahasa Inggris',
        time: '07.30–08.30 (Kls 3–6) · 09.15–10.15 (Kls 7–12)',
        classes: 'Kelas 3–6, 7–8, 10–12',
        status: 'upcoming',
      },
      {
        name: 'IPAS',
        time: '08.30 – 09.30 WIB',
        classes: 'Kelas 3–6',
        status: 'upcoming',
      },
      {
        name: 'PJOK',
        time: '07.30 – 08.30 WIB',
        classes: 'Kelas 1–2, 3–6',
        status: 'upcoming',
      },
      {
        name: 'ProgSus',
        time: '08.30 – 09.30 WIB',
        classes: 'Kelas 1–2, 3–6',
        status: 'upcoming',
      },
    ],
  },
  {
    dayNumber: 4,
    dateLabel: 'Kamis, 10 Desember 2026',
    items: [
      {
        name: 'PJOK',
        time: '07.30 – 08.30 WIB',
        classes: 'Kelas 3–6',
        status: 'upcoming',
      },
      {
        name: 'ProgSus',
        time: '08.30 – 09.30 WIB',
        classes: 'Kelas 3–6',
        status: 'upcoming',
      },
    ],
  },
  {
    dayNumber: 5,
    dateLabel: 'Jumat, 11 Desember 2026',
    items: [
      {
        name: 'Seni Budaya (Musik / Rupa / Teater / Tari)',
        time: '07.30 – 08.30 WIB',
        classes: 'Kelas 1–2, 3–6, 7–8, 10–12',
        status: 'upcoming',
      },
      {
        name: 'Bahasa Jawa',
        time: '08.30 – 09.30 WIB',
        classes: 'Kelas 1–2, 3–6, 7–8, 10–12',
        status: 'upcoming',
      },
      {
        name: 'Kel. Ketrampilan (Tata Busana / Tata Boga / TIK)',
        time: '09.15 – 10.15 WIB',
        classes: 'Kelas 7–8, 10–12',
        status: 'upcoming',
      },
    ],
  },
];

export const GENERATED_IMAGES: Partial<Record<VisualKey, { src: string; alt: string; caption: string }>> = {
  // PAI
  kabah: {
    src: '/src/assets/images/quiz_kabah_makkah_1796589952913.jpg',
    alt: "Ilustrasi Ka'bah di Masjidil Haram Makkah",
    caption: "Ka'bah — kiblat umat Islam di Masjidil Haram, Makkah",
  },
  haji: {
    src: '/src/assets/images/quiz_ibadah_haji_1796589947340.jpg',
    alt: 'Ilustrasi jamaah melaksanakan ibadah haji dengan pakaian ihram',
    caption: 'Ibadah naik haji (Rukun Islam ke-5) di kota Makkah',
  },
  wudhu: {
    src: '/src/assets/images/quiz_berwudhu_1796589947416.jpg',
    alt: 'Ilustrasi seorang anak sedang berwudhu dengan air mengalir',
    caption: 'Berwudhu dengan air bersih untuk bersuci sebelum sholat',
  },
  sholat: {
    src: '/src/assets/images/quiz_sholat_1796589949890.jpg',
    alt: 'Ilustrasi seorang anak berdiri khusyuk melaksanakan sholat di atas sajadah',
    caption: 'Melaksanakan ibadah sholat di atas sajadah',
  },
  doa: {
    src: '/src/assets/images/quiz_berdoa_1796589949122.jpg',
    alt: 'Ilustrasi anak duduk tenang mengangkat kedua tangan untuk berdoa',
    caption: 'Berdoa dengan mengangkat kedua tangan',
  },
  mengaji: {
    src: '/src/assets/images/quiz_mengaji_1796589947953.jpg',
    alt: "Ilustrasi anak sedang membaca kitab suci Al-Qur'an di atas rehal",
    caption: "Anak sedang mengaji membaca Al-Qur'an",
  },
  // PKN
  gereja: {
    src: '/src/assets/images/pkn_gereja_ibadah_1796590508414.jpg',
    alt: 'Ilustrasi gedung Gereja dengan salib di menara dan taman rapi',
    caption: 'Gereja — tempat ibadah umat Kristen',
  },
  suku_jawa: {
    src: '/src/assets/images/pkn_suku_jawa_1796590507863.jpg',
    alt: 'Ilustrasi anak mengenakan pakaian adat Jawa berupa blangkon, beskap, dan kebaya batik',
    caption: 'Pakaian adat Suku Jawa (blangkon, beskap, dan kebaya batik)',
  },
  hidup_rukun: {
    src: '/src/assets/images/pkn_hidup_rukun_1796590512317.jpg',
    alt: 'Ilustrasi empat anak sekolah dari beragam latar belakang bergandengan tangan dengan gembira',
    caption: 'Hidup rukun, saling menghormati, dan menyayangi sesama teman',
  },
  opt_rukun_kelas: {
    src: '/src/assets/images/pkn_hidup_rukun_1796590512317.jpg',
    alt: 'Siswa bergandengan tangan dan hidup rukun bersama di sekolah',
    caption: 'Hidup rukun bersama teman',
  },
  petani: {
    src: '/src/assets/images/pkn_profesi_petani_1796590507708.jpg',
    alt: 'Ilustrasi petani memakai caping dan memegang cangkul di sawah hijau',
    caption: 'Profesi Petani memakai caping dan cangkul di sawah',
  },
  rendang_padang: {
    src: '/src/assets/images/pkn_rendang_padang_1796590508236.jpg',
    alt: 'Ilustrasi hidangan Nasi Rendang dengan sambal hijau dan daun singkong',
    caption: 'Nasi Rendang — makanan khas yang berasal dari Padang',
  },
  upacara_bendera: {
    src: '/src/assets/images/pkn_upacara_bendera_1796590508449.jpg',
    alt: 'Ilustrasi siswa berbaris rapi mengikuti upacara bendera hari Senin di halaman sekolah',
    caption: 'Upacara bendera rutin setiap hari Senin di sekolah',
  },
  // Matematika
  mtk_penggaris: {
    src: '/src/assets/images/mtk_penggaris_sekolah_1796680588313.jpg',
    alt: 'Ilustrasi penggaris kayu kuning dengan skala sentimeter di atas meja belajar',
    caption: 'Penggaris — alat untuk mengukur panjang benda',
  },
  mtk_timbangan_berat: {
    src: '/src/assets/images/mtk_timbangan_berat_1796680591499.jpg',
    alt: 'Ilustrasi timbangan meja berwarna toska dengan angka kilogram',
    caption: 'Timbangan — alat untuk mengukur berat benda',
  },
  mtk_lama_belajar_2jam: {
    src: '/src/assets/images/mtk_belajar_malam_1796680589259.jpg',
    alt: 'Ilustrasi siswi belajar membaca buku di bawah lampu meja pada malam hari',
    caption: 'Irma belajar dari pukul 19.00 hingga 21.00',
  },
  // Bahasa Indonesia
  bi_sapa_guru_pagi: {
    src: '/src/assets/images/bi_sapa_guru_pagi_1796680590608.jpg',
    alt: 'Ilustrasi siswi menyapa Bu Guru dengan ramah di halaman sekolah pada pagi hari',
    caption: 'Wati menyapa Bu Guru saat bertemu di pagi hari',
  },
  bi_cuci_tangan: {
    src: '/src/assets/images/bi_cuci_tangan_1796680592072.jpg',
    alt: 'Ilustrasi anak mencuci tangan menggunakan sabun dan air bersih mengalir di wastafel',
    caption: 'Mencuci tangan dengan sabun dan air mengalir sebelum makan',
  },
  bi_membaca_buku: {
    src: '/src/assets/images/bi_membaca_buku_1796680589959.jpg',
    alt: 'Ilustrasi siswi duduk di meja belajar sambil membaca buku cerita dengan gembira',
    caption: 'Irma sedang membaca buku di kelas',
  },
  mtk_timbangan_orang: {
    src: '/src/assets/images/mtk_timbangan_badan_1796680683392.jpg',
    alt: 'Ilustrasi timbangan badan digital untuk mengukur berat badan anak',
    caption: 'Timbangan badan — alat untuk mengukur berat badan',
  },
  mtk_jam_dinding: {
    src: '/src/assets/images/mtk_jam_dinding_kelas_1796680680636.jpg',
    alt: 'Ilustrasi jam dinding kelas yang jelas untuk mengetahui waktu',
    caption: 'Jam dinding — alat penunjuk waktu',
  },
  bi_ayah_koran: {
    src: '/src/assets/images/bi_ayah_baca_koran_1796680680927.jpg',
    alt: 'Ilustrasi ayah duduk santai sambil membaca koran pagi di ruang tamu',
    caption: 'Ayah sedang membaca koran di ruang tamu',
  },
  bi_menyapu_halaman: {
    src: '/src/assets/images/bi_menyapu_halaman_1796680680897.jpg',
    alt: 'Ilustrasi anak menyapu daun kering di halaman rumah yang bersih dan asri',
    caption: 'Menyapu halaman agar lingkungan bersih dan sehat',
  },
  bi_makan_sehat: {
    src: '/src/assets/images/bi_makan_sehat_piring_1796680680992.jpg',
    alt: 'Ilustrasi piring makan sehat berisi nasi, lauk, sayuran, dan buah segar',
    caption: 'Makanan sehat bergizi seimbang',
  },
  bi_senam: {
    src: '/src/assets/images/bi_senam_pagi_sekolah_1796680685846.jpg',
    alt: 'Ilustrasi siswa-siswi melakukan senam pagi bersama di halaman sekolah',
    caption: 'Senam pagi bersama agar tubuh sehat dan bugar',
  },
  bi_ikan_air: {
    src: '/src/assets/images/bi_ikan_di_air_1796681230005.jpg',
    alt: 'Ilustrasi ikan berwarna oranye berenang gembira di dalam air jernih bersama tanaman air',
    caption: 'Ikan hidup dan berenang di air',
  },
  bi_ayam_2kaki: {
    src: '/src/assets/images/bi_ayam_dua_kaki_1796681244957.jpg',
    alt: 'Ilustrasi seekor ayam berdiri di atas rumput hijau dengan dua kaki kuning terlihat jelas',
    caption: 'Ayam memiliki dua kaki yang terlihat jelas',
  },
  bi_siram_tanaman: {
    src: '/src/assets/images/bi_siram_tanaman_1796681231112.jpg',
    alt: 'Ilustrasi siswi tersenyum menyiram tanaman bunga di taman sekolah dengan gembor biru',
    caption: 'Menyiram tanaman di taman saat waktu luang',
  },
  bi_cuci_piring: {
    src: '/src/assets/images/bi_cuci_piring_1796681231002.jpg',
    alt: 'Ilustrasi anak membantu mencuci piring dengan busa sabun di dapur yang bersih',
    caption: 'Membantu orang tua mencuci piring di dapur',
  },
  bi_rani_menari: {
    src: '/src/assets/images/bi_rani_menari_1796681236607.jpg',
    alt: 'Ilustrasi siswi memakai busana tari batik tradisional sedang menari di pentas seni sekolah',
    caption: 'Rani sedang menari di pentas seni sekolah',
  },
  mtk_termometer: {
    src: '/src/assets/images/mtk_termometer_suhu_1796681236935.jpg',
    alt: 'Ilustrasi termometer kaca dengan cairan merah untuk mengukur suhu',
    caption: 'Termometer — alat untuk mengukur suhu',
  },
  bi_ibu_menyapu: {
    src: '/src/assets/images/bi_menyapu_lantai_1796681507383.jpg',
    alt: 'Ilustrasi anak membantu menyapu lantai ruang tamu menggunakan sapu agar bersih',
    caption: 'Membantu orang tua menyapu lantai di rumah',
  },
  bi_anak_tidur: {
    src: '/src/assets/images/bi_anak_tidur_nyenyak_1796681512066.jpg',
    alt: 'Ilustrasi anak sedang tidur nyenyak di tempat tidur pada malam hari',
    caption: 'Istirahat tidur malam saat badan lelah dan mengantuk',
  },
  bi_masker: {
    src: '/src/assets/images/bi_pakai_masker_1796681514594.jpg',
    alt: 'Ilustrasi siswi memakai masker kesehatan biru dengan benar di sekolah',
    caption: 'Memakai masker untuk menjaga kesehatan diri',
  },
  bi_apel: {
    src: '/src/assets/images/bi_buah_apel_1796681513445.jpg',
    alt: 'Ilustrasi satu buah apel merah segar dengan daun hijau di atas meja',
    caption: 'Buah apel merah yang segar dan sehat',
  },
  pura: {
    src: '/src/assets/images/pkn_pura_bali_1796681513968.jpg',
    alt: 'Ilustrasi bangunan Pura tempat ibadah umat Hindu dengan gerbang Candi Bentar dan atap Meru',
    caption: 'Pura — tempat ibadah umat agama Hindu',
  },
  vihara: {
    src: '/src/assets/images/pkn_vihara_buddha_1796681512336.jpg',
    alt: 'Ilustrasi bangunan Vihara tempat ibadah umat Buddha dengan atap berundak merah dan emas',
    caption: 'Vihara — tempat ibadah umat agama Buddha',
  },
  quran: {
    src: '/src/assets/images/pai_alquran_rehal_1796690407563.jpg',
    alt: "Ilustrasi kitab suci Al-Qur'an terbuka di atas rehal kayu di sudut masjid yang tenang",
    caption: "Al-Qur'an — kitab suci umat Islam",
  },
  songkok: {
    src: '/src/assets/images/pai_songkok_peci_1796690409518.jpg',
    alt: 'Ilustrasi songkok atau peci hitam rapi di atas meja kayu',
    caption: 'Songkok — perlengkapan sholat untuk pria',
  },
  sajadah: {
    src: '/src/assets/images/pai_sajadah_sholat_1796690412796.jpg',
    alt: 'Ilustrasi sajadah hijau bermotif kubah terbentang rapi di lantai kayu untuk sholat',
    caption: 'Sajadah — alas untuk melaksanakan sholat',
  },
  kerja_bakti: {
    src: '/src/assets/images/pkn_kerja_bakti_1796690411998.jpg',
    alt: 'Ilustrasi warga dan anak-anak bekerja bakti membersihkan jalan dan menanam pohon bersama',
    caption: 'Gotong royong dan kerja bakti membersihkan lingkungan',
  },
  helm_berkendara: {
    src: '/src/assets/images/pkn_helm_berkendara_1796690413577.jpg',
    alt: 'Ilustrasi ayah dan anak memakai helm keselamatan dengan benar saat berkendara sepeda motor',
    caption: 'Memakai helm demi keselamatan saat berkendara',
  },
  hutan_banjir: {
    src: '/src/assets/images/pkn_hutan_banjir_1796690410881.jpg',
    alt: 'Ilustrasi bukit gundul akibat penebangan pohon yang menyebabkan aliran banjir ke permukiman',
    caption: 'Menebang hutan sembarangan dapat menyebabkan banjir',
  },
  masjid: {
    src: '/src/assets/images/pai_masjid_ibadah_1796690841106.jpg',
    alt: 'Ilustrasi bangunan masjid berkubah hijau dan bulan sabit di langit biru cerah',
    caption: 'Masjid — tempat ibadah umat Islam',
  },
  tolong_teman: {
    src: '/src/assets/images/pkn_tolong_teman_1796690842568.jpg',
    alt: 'Ilustrasi siswa menolong temannya yang terjatuh di halaman sekolah dengan ramah',
    caption: 'Menolong teman yang terjatuh di sekolah',
  },
  olahraga_pagi: {
    src: '/src/assets/images/pkn_olahraga_pagi_1796690843138.jpg',
    alt: 'Ilustrasi dua anak berolahraga lari pagi dengan ceria di bawah matahari pagi',
    caption: 'Olahraga di pagi hari agar badan sehat dan bugar',
  },
  mukena: {
    src: '/src/assets/images/pai_mukena_sholat_1796690842080.jpg',
    alt: 'Ilustrasi mukena putih bersih tergantung rapi sebagai perlengkapan sholat wanita',
    caption: 'Mukena — alat sholat untuk wanita',
  },
  bi_sabun: {
    src: '/src/assets/images/bi_sabun_mandi_1796690891071.jpg',
    alt: 'Ilustrasi sabun mandi berwarna biru di atas wadah putih dengan gelembung busa bersih',
    caption: 'Sabun mandi untuk membersihkan badan saat mandi',
  },
  bi_handuk: {
    src: '/src/assets/images/bi_handuk_mandi_1796690844631.jpg',
    alt: 'Ilustrasi handuk mandi lembut terlipat rapi di atas rak kayu bersih',
    caption: 'Handuk untuk mengeringkan badan setelah mandi',
  },
  bi_sampo: {
    src: '/src/assets/images/bi_sampo_rambut_1796692345356.jpg',
    alt: 'Ilustrasi botol sampo berwarna cerah dengan gelembung busa lembut untuk keramas',
    caption: 'Sampo — perlengkapan untuk keramas membersihkan rambut',
  },
  hormat_orangtua: {
    src: '/src/assets/images/pai_hormat_orangtua_1796692346514.jpg',
    alt: 'Ilustrasi anak tersenyum memberi salam hormat dan salim kepada kedua orang tua di rumah',
    caption: 'Menghormati dan menyayangi kedua orang tua',
  },
  natal_pohon: {
    src: '/src/assets/images/pkn_pohon_natal_1796692346852.jpg',
    alt: 'Ilustrasi pohon Natal hijau berhias bintang emas dan kotak kado di bawahnya',
    caption: 'Hari Raya Natal — hari besar umat beragama Kristen',
  },
  doa_makan: {
    src: '/src/assets/images/pai_doa_sebelum_makan_1796692353550.jpg',
    alt: 'Ilustrasi anak menengadahkan tangan berdoa sebelum makan di meja makan',
    caption: 'Membaca doa sebelum makan',
  },
  ramadhan_hilal: {
    src: '/src/assets/images/pai_ramadhan_hilal_1796692347010.jpg',
    alt: 'Ilustrasi bulan sabit keemasan dan lentera di malam hari menyambut bulan Ramadhan',
    caption: 'Bulan Ramadhan — bulan puasa umat Islam',
  },
  bi_selang_air: {
    src: '/src/assets/images/bi_selang_air_taman_1796692346632.jpg',
    alt: 'Ilustrasi selang air berwarna hijau tergulung rapi dengan percikan air jernih',
    caption: 'Selang air — benda untuk mengalirkan air',
  },
  bi_bawang: {
    src: '/src/assets/images/bi_bawang_dapur_1796692997282.jpg',
    alt: 'Ilustrasi bawang merah dan bawang putih tersusun rapi di atas talenan kayu',
    caption: 'Bawang — bumbu dapur yang mudah dikenali',
  },
  bi_apotek_obat: {
    src: '/src/assets/images/bi_apotek_obat_1796692996692.jpg',
    alt: 'Ilustrasi botol obat, tablet, dan kotak P3K berlogo palang hijau di apotek',
    caption: 'Obat yang dibeli di apotek saat sakit',
  },
  bi_rini_sakit: {
    src: '/src/assets/images/bi_anak_sakit_1796693005494.jpg',
    alt: 'Ilustrasi anak perempuan beristirahat di tempat tidur dengan kompres dahi ditemani ibu',
    caption: 'Rini sedang sakit dan dirawat oleh ibu di rumah',
  },
  adzan_masjid: {
    src: '/src/assets/images/pai_adzan_masjid_1796693036848.jpg',
    alt: 'Ilustrasi menara masjid mengumandangkan adzan sementara anak Muslim mendengarkan dengan tenang',
    caption: 'Saat adzan terdengar, kita diam dan mendengarkan',
  },
  guru: {
    src: '/src/assets/images/pkn_profesi_guru_1796693000511.jpg',
    alt: 'Ilustrasi ibu guru tersenyum mengenakan batik menunjuk papan tulis di ruang kelas',
    caption: 'Profesi Guru mengajar siswa di sekolah',
  },
  nelayan: {
    src: '/src/assets/images/pkn_profesi_nelayan_1796693002696.jpg',
    alt: 'Ilustrasi nelayan memakai caping memegang jaring di atas perahu kayu di laut biru',
    caption: 'Profesi Nelayan mencari ikan di laut',
  },
  suku_indonesia: {
    src: '/src/assets/images/pkn_suku_indonesia_1796693357639.jpg',
    alt: 'Ilustrasi tiga anak Indonesia berpakaian adat Jawa, Bali, dan Papua bergandengan tangan dengan rukun',
    caption: 'Keberagaman suku bangsa di Indonesia yang saling menghargai',
  },
  buang_sampah_tegur: {
    src: '/src/assets/images/pkn_buang_sampah_tegur_1796693360118.jpg',
    alt: 'Ilustrasi siswa mengingatkan temannya dengan sopan untuk membuang sampah ke tempat sampah hijau',
    caption: 'Mengingatkan dengan sopan agar membuang sampah pada tempatnya',
  },
  tenang_ibadah: {
    src: '/src/assets/images/pkn_tenang_ibadah_1796693356817.jpg',
    alt: 'Ilustrasi anak berdiri tenang menghormati orang yang sedang beribadah di dalam ruangan',
    caption: 'Menghormati dan menjaga ketenangan saat orang lain beribadah',
  },
  bi_telinga_radio: {
    src: '/src/assets/images/bi_mendengar_radio_1796693411949.jpg',
    alt: 'Ilustrasi anak mendengarkan suara musik dari radio dengan telinga di meja belajar',
    caption: 'Mendengarkan radio menggunakan telinga',
  },
  bi_bermain_luang: {
    src: '/src/assets/images/bi_bermain_luang_1796693355818.jpg',
    alt: 'Ilustrasi tiga anak bermain tali dan bola dengan gembira di taman saat waktu luang',
    caption: 'Mengisi waktu luang dengan bermain bersama teman',
  },
  bi_daun_hijau: {
    src: '/src/assets/images/bi_daun_hijau_1796693355142.jpg',
    alt: 'Ilustrasi ranting berisi daun berwarna hijau cerah',
    caption: 'Warna daun pada tanaman adalah hijau',
  },
  berkata_jujur: {
    src: '/src/assets/images/pai_berkata_jujur_1796693666670.jpg',
    alt: 'Ilustrasi anak jujur mengembalikan dompet yang terjatuh kepada temannya',
    caption: 'Berkata dan bersikap jujur mengembalikan barang yang ditemukan',
  },
  ucap_salam: {
    src: '/src/assets/images/pkn_ucap_salam_1796693664997.jpg',
    alt: 'Ilustrasi dua anak berbeda agama saling bersalaman dan tersenyum ramah',
    caption: 'Menyayangi dan menghormati teman meskipun berbeda agama',
  },
  salam_assalamualaikum: {
    src: '/src/assets/images/pai_salam_sopan_1796693666394.jpg',
    alt: 'Ilustrasi siswa mengucapkan salam dengan sopan kepada ibu guru di gerbang sekolah',
    caption: 'Mengucapkan salam dengan sopan saat bertemu guru atau teman',
  },
  bi_radio_tari: {
    src: '/src/assets/images/bi_radio_musik_1796693666756.jpg',
    alt: 'Ilustrasi radio portabel yang memutar musik dengan not nada untuk mengiringi tari',
    caption: 'Radio digunakan untuk memutar musik pengiring tari',
  },
  bi_gambar_bapak: {
    src: '/src/assets/images/bi_gambar_bapak_1796693666461.jpg',
    alt: 'Ilustrasi potret seorang bapak yang ramah memakai baju batik rapi',
    caption: 'Gambar seorang bapak',
  },
  belasungkawa: {
    src: '/src/assets/images/pkn_turut_berduka_1796693666351.jpg',
    alt: 'Ilustrasi anak menghibur tetangga yang sedang berduka sambil membawa bunga putih',
    caption: 'Mengucapkan turut berduka cita dan menghibur saat tetangga tertimpa musibah',
  },
  lampu_merah: {
    src: '/src/assets/images/pkn_lampu_merah_1796693940935.jpg',
    alt: 'Ilustrasi lampu lalu lintas menyala merah dengan siswa sekolah berhenti tertib di trotoar',
    caption: 'Saat lampu lalu lintas berwarna merah kita harus berhenti',
  },
  pulau_jawa: {
    src: '/src/assets/images/pkn_pulau_jawa_1796693941537.jpg',
    alt: 'Ilustrasi peta Pulau Jawa dengan gunung hijau, pepohonan, dan laut biru',
    caption: 'Suku Jawa berada di Pulau Jawa',
  },
  alam_ciptaan: {
    src: '/src/assets/images/pai_alam_ciptaan_1796693943135.jpg',
    alt: 'Ilustrasi pemandangan alam indah berupa langit biru, matahari, gunung, pohon, bunga, dan sungai',
    caption: 'Langit, bumi, dan seluruh alam semesta adalah ciptaan Allah SWT',
  },
  waktu_sholat: {
    src: '/src/assets/images/pai_waktu_sholat_1796693941451.jpg',
    alt: 'Ilustrasi masjid berkubah hijau bersama jam dinding serta simbol siang dan malam',
    caption: 'Shalat wajib dilakukan sebanyak 5 waktu dalam sehari semalam',
  },
  bi_pakai_baju: {
    src: '/src/assets/images/bi_pakai_baju_1796693946107.jpg',
    alt: 'Ilustrasi anak laki-laki tersenyum memakai baju kemeja bersih setelah mandi di kamar',
    caption: 'Setelah mandi, kita memakai baju yang bersih',
  },
  bi_mata: {
    src: '/src/assets/images/bi_bagian_mata_1796693943530.jpg',
    alt: 'Ilustrasi siswi tersenyum ramah sambil menunjuk ke arah mata',
    caption: 'Mata digunakan untuk melihat',
  },
  lampu_hijau: {
    src: '/src/assets/images/pkn_lampu_hijau_1796694210266.jpg',
    alt: 'Ilustrasi lampu lalu lintas menyala hijau dengan mobil berjalan lancar di persimpangan',
    caption: 'Saat lampu lalu lintas berwarna hijau kita boleh jalan',
  },
  hati_hati_jalan: {
    src: '/src/assets/images/pkn_hati_hati_jalan_1796694210732.jpg',
    alt: 'Ilustrasi anak bersepeda memakai helm berhati-hati melewati jalan dengan rambu peringatan',
    caption: 'Selalu berhati-hati saat berkendara agar terhindar dari kecelakaan',
  },
  rukun_islam_lima: {
    src: '/src/assets/images/pai_rukun_islam_lima_1796694209967.jpg',
    alt: 'Ilustrasi lima pilar Rukun Islam di depan masjid dengan pilar kedua bercahaya emas',
    caption: 'Rukun Islam ada lima perkara, yang kedua adalah shalat',
  },
  cahaya_nabi: {
    src: '/src/assets/images/pai_cahaya_nabi_1796694210825.jpg',
    alt: 'Ilustrasi lentera emas bercahaya di atas siluet masjid dan langit berbintang sebagai simbol keteladanan Rasul',
    caption: 'Nabi Muhammad SAW adalah nabi dan rasul terakhir utusan Allah SWT',
  },
  bi_kaki: {
    src: '/src/assets/images/bi_bagian_kaki_1796694211624.jpg',
    alt: 'Ilustrasi siswa berseragam sekolah berjalan ceria menggunakan kaki di jalan taman',
    caption: 'Kaki digunakan untuk berjalan',
  },
  bi_mulut: {
    src: '/src/assets/images/bi_bagian_mulut_1796694212386.jpg',
    alt: 'Ilustrasi siswa tersenyum sambil berbicara menggunakan mulut dengan garis suara lembut',
    caption: 'Mulut digunakan untuk berbicara dengan sopan',
  },
  bi_hidung: {
    src: '/src/assets/images/bi_bagian_hidung_1796694447450.jpg',
    alt: 'Ilustrasi anak tersenyum mencium harum bunga menggunakan hidung',
    caption: 'Hidung digunakan untuk mencium bau',
  },
  opt_tanam_pohon: {
    src: '/src/assets/images/pkn_tanam_pohon_1796694448247.jpg',
    alt: 'Ilustrasi dua siswa berseragam sekolah menanam dan menyiram bibit pohon di taman',
    caption: 'Menjaga kelestarian alam dengan menanam pohon',
  },
  bi_warna_kuning: {
    src: '/src/assets/images/bi_warna_kuning_1796694448560.jpg',
    alt: 'Ilustrasi percikan cat, krayon, dan ember cat berwarna kuning cerah',
    caption: 'Contoh benda dengan warna kuning',
  },
  bi_tebalkan_buku: {
    src: '/src/assets/images/bi_tebalkan_buku_1796694448621.jpg',
    alt: 'Ilustrasi buku tulis terbuka dengan pensil kayu di samping tumpukan buku di meja belajar',
    caption: 'Ayo tebalkan dan salin kata buku dengan rapi',
  },
  bi_jiplak_mata: {
    src: '/src/assets/images/bi_jiplak_mata_1796694448430.jpg',
    alt: 'Ilustrasi tangan anak memegang pensil menjiplak gambar mata di atas kertas putih',
    caption: 'Ayo jiplak dan salin kata mata dengan rapi',
  },
  gudeg_jogja: {
    src: '/src/assets/images/pkn_gudeg_jogja_1796694449608.jpg',
    alt: 'Ilustrasi makanan tradisional Gudeg kendil khas Yogyakarta bersama nasi, telur, dan tahu di atas daun pisang',
    caption: 'Gudeg adalah makanan khas dari Yogyakarta',
  },
  suku_sunda: {
    src: '/src/assets/images/pkn_suku_sunda_1796694697566.jpg',
    alt: 'Ilustrasi pasangan anak mengenakan pakaian adat Sunda Jawa Barat',
    caption: 'Pakaian adat Suku Sunda dari Jawa Barat',
  },
  suku_bali: {
    src: '/src/assets/images/pkn_suku_bali_1796694703013.jpg',
    alt: 'Ilustrasi anak mengenakan pakaian adat Bali dengan udeng dan kebaya Bali',
    caption: 'Pakaian adat Suku Bali',
  },
  suku_papua: {
    src: '/src/assets/images/pkn_suku_papua_1796694698268.jpg',
    alt: 'Ilustrasi anak mengenakan pakaian adat Papua dengan hiasan kepala bulu warna-warni',
    caption: 'Pakaian adat Suku Papua',
  },
  bi_gambar_ibu: {
    src: '/src/assets/images/bi_gambar_ibu_1796694699143.jpg',
    alt: 'Ilustrasi potret seorang ibu yang tersenyum ramah mengenakan baju bunga pastel',
    caption: 'Gambar seorang ibu',
  },
  bi_gambar_kakek: {
    src: '/src/assets/images/bi_gambar_kakek_1796694698727.jpg',
    alt: 'Ilustrasi potret seorang kakek berambut putih berkacamata memakai baju batik',
    caption: 'Gambar seorang kakek',
  },
};

export const PKN_MC_QUESTIONS: MCQuestion[] = [
  {
    id: 'pkn-mc-1',
    no: 1,
    question: 'Dalam berteman kita harus saling ....',
    options: ['Menghormati', 'Menyakiti', 'Memusuhi', 'Memarahi'],
    correct: 0,
    visual: 'hidup_rukun',
    topic: 'Kerukunan',
  },
  {
    id: 'pkn-mc-2',
    no: 2,
    question: 'Bila kita bertemu dengan orang yang berbeda agama, maka sikap kita .....',
    options: ['Cuek', 'Menyakiti', 'Membenci', 'Menyayangi'],
    correct: 3,
    visual: 'ucap_salam',
    topic: 'Toleransi Beragama',
  },
  {
    id: 'pkn-mc-3',
    no: 3,
    question: 'Sikap kita bila bertemu dengan orang yang berbeda suku adalah ....',
    options: ['Membenci', 'Menghargai', 'Menghindar', 'Menyakiti'],
    correct: 1,
    visual: 'suku_indonesia',
    topic: 'Keberagaman Suku',
  },
  {
    id: 'pkn-mc-4',
    no: 4,
    question: 'Sebelum melaksanakan berbagai kegiatan, maka kita wajib untuk ....',
    options: ['Berdoa', 'Bercanda', 'Biasa saja', 'Langsung melakukan'],
    correct: 0,
    visual: 'doa',
    topic: 'Pancasila Sila ke-1',
  },
  {
    id: 'pkn-mc-5',
    no: 5,
    question: 'Bila kita melihat teman terjatuh, maka sikap kita ....',
    options: ['Memarahi', 'Menertawakan', 'Menolong', 'Membiarkan saja'],
    correct: 2,
    visual: 'tolong_teman',
    topic: 'Tolong-menolong',
  },
  {
    id: 'pkn-mc-6',
    no: 6,
    question: 'Gambar berikut tempat ibadah umat ....',
    options: ['Islam', 'Muslim', 'Kristen', 'Hindu'],
    correct: 2,
    visual: 'gereja',
    needsTeacherVerification: true,
    visualPresets: [
      { label: 'Gereja (Kristen)', visual: 'gereja', suggestedCorrect: 2 },
      { label: 'Masjid (Islam)', visual: 'masjid', suggestedCorrect: 0 },
      { label: 'Pura (Hindu)', visual: 'pura', suggestedCorrect: 3 },
    ],
    topic: 'Tempat Ibadah',
  },
  {
    id: 'pkn-mc-7',
    no: 7,
    question: 'Hari raya Natal dirayakan oleh umat agama ....',
    options: ['Budha', 'Islam', 'Kristen', 'Hindu'],
    correct: 2,
    visual: 'natal_pohon',
    topic: 'Hari Besar Agama',
  },
  {
    id: 'pkn-mc-8',
    no: 8,
    question: 'Gambar berikut adalah suku dari ....',
    options: ['Sunda', 'Jawa', 'Bali', 'Papua'],
    correct: 1,
    visual: 'suku_jawa',
    needsTeacherVerification: true,
    visualPresets: [
      { label: 'Adat Jawa', visual: 'suku_jawa', suggestedCorrect: 1 },
      { label: 'Adat Sunda', visual: 'suku_sunda', suggestedCorrect: 0 },
      { label: 'Adat Bali', visual: 'suku_bali', suggestedCorrect: 2 },
      { label: 'Adat Papua', visual: 'suku_papua', suggestedCorrect: 3 },
    ],
    topic: 'Keberagaman Suku',
  },
  {
    id: 'pkn-mc-9',
    no: 9,
    question: 'Gambar berikut menunjukkan hidup ....',
    options: ['rukun', 'susah', 'bersama', 'bermusuhan'],
    correct: 0,
    visual: 'hidup_rukun',
    needsTeacherVerification: true,
    topic: 'Hidup Rukun',
  },
  {
    id: 'pkn-mc-10',
    no: 10,
    question: 'Olahraga sebaiknya dilakukan setiap ....',
    options: ['pagi hari', 'sore hari', 'siang hari', 'malam hari'],
    correct: 0,
    visual: 'olahraga_pagi',
    topic: 'Kesehatan & Kebiasaan Baik',
  },
  {
    id: 'pkn-mc-11',
    no: 11,
    question: 'Berikut ini yang merupakan perbuatan baik ketika berteman yaitu .....',
    options: ['Memukul', 'Memaki', 'Mendorong', 'Menolong'],
    correct: 3,
    visual: 'tolong_teman',
    topic: 'Kerukunan',
  },
  {
    id: 'pkn-mc-12',
    no: 12,
    question: 'Sikapmu jika ada orang membuang sampah sembarangan .....',
    options: ['Menegur', 'Memarahi', 'Membiarkan saja', 'Pura-pura tidak tahu'],
    correct: 0,
    visual: 'buang_sampah_tegur',
    topic: 'Cinta Lingkungan',
  },
  {
    id: 'pkn-mc-13',
    no: 13,
    question: 'Bagaimana sikapmu bila ada tetangga yang meninggal dunia?',
    options: ['Turut berduka', 'Bahagia', 'Tertawa', 'Senang'],
    correct: 0,
    visual: 'belasungkawa',
    topic: 'Hidup Bermasyarakat',
  },
  {
    id: 'pkn-mc-14',
    no: 14,
    question: 'Bagaimana sikapmu jika ada kegiatan kerja bakti di lingkunganmu?',
    options: ['Pergi', 'Melihatnya saja', 'Turut membantu', 'Pura-pura tidak tahu'],
    correct: 2,
    visual: 'kerja_bakti',
    topic: 'Gotong Royong',
  },
  {
    id: 'pkn-mc-15',
    no: 15,
    question: 'Berikut ini yang merupakan perbuatan terpuji adalah ....',
    options: ['Ikut gotong royong', 'Bermain-main', 'Tawuran', 'Menyakiti orang lain'],
    correct: 0,
    visual: 'kerja_bakti',
    topic: 'Gotong Royong',
  },
  {
    id: 'pkn-mc-16',
    no: 16,
    question: 'Bila ada orang sedang beribadah, maka sikap kita ....',
    options: ['Tertawa kencang', 'Memutar musik keras', 'Menghormati', 'Mengganggu'],
    correct: 2,
    visual: 'tenang_ibadah',
    topic: 'Toleransi Beragama',
  },
  {
    id: 'pkn-mc-17',
    no: 17,
    question: 'Umat Islam beribadah di .....',
    options: ['Gereja', 'Lapangan', 'Pura', 'Masjid'],
    correct: 3,
    visual: 'masjid',
    topic: 'Tempat Ibadah',
  },
  {
    id: 'pkn-mc-18',
    no: 18,
    question: 'Umat Kristen beribadah di ......',
    options: ['Gereja', 'Pura', 'Mushola', 'Masjid'],
    correct: 0,
    visual: 'gereja',
    topic: 'Tempat Ibadah',
  },
  {
    id: 'pkn-mc-19',
    no: 19,
    question: 'Gambar berikut adalah profesi .....',
    options: ['Petani', 'Nelayan', 'Guru', 'Pegawai'],
    correct: 0,
    visual: 'petani',
    needsTeacherVerification: true,
    visualPresets: [
      { label: 'Petani', visual: 'petani', suggestedCorrect: 0 },
      { label: 'Nelayan', visual: 'nelayan', suggestedCorrect: 1 },
      { label: 'Guru', visual: 'guru', suggestedCorrect: 2 },
    ],
    topic: 'Keberagaman Profesi',
  },
  {
    id: 'pkn-mc-20',
    no: 20,
    question: 'Makanan berikut berasal dari .....',
    options: ['Yogyakarta', 'Padang', 'Surabaya', 'Jakarta'],
    correct: 1,
    visual: 'rendang_padang',
    needsTeacherVerification: true,
    visualPresets: [
      { label: 'Nasi Rendang (Padang)', visual: 'rendang_padang', suggestedCorrect: 1 },
      { label: 'Gudeg Kendil (Yogyakarta)', visual: 'gudeg_jogja', suggestedCorrect: 0 },
    ],
    topic: 'Kuliner Nusantara',
  },
  {
    id: 'pkn-mc-21',
    no: 21,
    question: 'Contoh cinta lingkungan ditunjukkan pada gambar ....',
    options: [
      'Menanam & menyiram pohon',
      'Menebang pohon sembarangan',
      'Membuang sampah di sungai',
      'Makan ayam goreng',
    ],
    optionVisuals: [
      'opt_tanam_pohon',
      'opt_tebang_pohon',
      'opt_buang_sampah',
      'opt_makan_ayam',
    ],
    correct: 0,
    topic: 'Cinta Lingkungan',
  },
  {
    id: 'pkn-mc-22',
    no: 22,
    question: 'Menyayangi hewan sekitar ditunjukkan pada gambar ….',
    options: [
      'Melempar batu ke burung',
      'Memberi makan & menyayangi kucing',
      'Menarik ekor kucing',
      'Menendang hewan',
    ],
    optionVisuals: [
      'opt_lempar_burung',
      'opt_sayang_kucing',
      'opt_tarik_ekor',
      'opt_tendang_hewan',
    ],
    correct: 1,
    topic: 'Menyayangi Makhluk Hidup',
  },
  {
    id: 'pkn-mc-23',
    no: 23,
    question: 'Menjaga kelestarian alam dapat dilakukan dengan ….',
    options: ['menebang pohon', 'mencabuti tanaman', 'membakar hutan', 'menanam pohon'],
    correct: 3,
    visual: 'opt_tanam_pohon',
    topic: 'Cinta Lingkungan',
  },
  {
    id: 'pkn-mc-24',
    no: 24,
    question: 'Kegiatan musyawarah ditunjukkan pada gambar ….',
    options: [
      'Berdiskusi bersama di meja',
      'Bermain bola sendirian',
      'Tidur di meja belajar',
      'Bertengkar dengan teman',
    ],
    optionVisuals: [
      'opt_musyawarah',
      'opt_main_sendiri',
      'opt_tidur_kelas',
      'opt_bertengkar',
    ],
    correct: 0,
    topic: 'Pancasila Sila ke-4',
  },
  {
    id: 'pkn-mc-25',
    no: 25,
    question: 'Peringatan Sumpah Pemuda dapat ditunjukkan pada gambar ….',
    options: [
      'Bermain gim sendirian',
      'Pemuda bersatu memegang Merah Putih',
      'Berbelanja di pasar',
      'Berenang di kolam',
    ],
    optionVisuals: [
      'opt_main_game',
      'opt_sumpah_pemuda',
      'opt_belanja_pasar',
      'opt_berenang',
    ],
    correct: 1,
    topic: 'Persatuan Indonesia',
  },
  {
    id: 'pkn-mc-26',
    no: 26,
    question: 'Gambar berikut yang menunjukkan kerukunan dalam kelas adalah ....',
    options: [
      'Hidup rukun & belajar bersama',
      'Berebut buku di kelas',
      'Mengejek teman sekelas',
      'Mencoret-coret meja teman',
    ],
    optionVisuals: [
      'opt_rukun_kelas',
      'opt_rebut_buku',
      'opt_ejek_teman',
      'opt_coret_meja',
    ],
    correct: 0,
    topic: 'Kerukunan di Sekolah',
  },
  {
    id: 'pkn-mc-27',
    no: 27,
    question: 'Yang merupakan perbuatan tidak terpuji adalah ....',
    options: [
      'Membantu orang tua menyapu',
      'Berbagi makanan dengan teman',
      'Bertengkar & memukul teman',
      'Menolong teman yang jatuh',
    ],
    optionVisuals: [
      'opt_bantu_ibu',
      'opt_berbagi_makan',
      'opt_bertengkar',
      'tolong_teman',
    ],
    correct: 2,
    topic: 'Akhlak & Perilaku',
  },
  {
    id: 'pkn-mc-28',
    no: 28,
    question: 'Gambar yang menunjukkan umat Muslim sedang beribadah adalah ....',
    options: [
      'Gedung Gereja',
      'Melaksanakan sholat di sajadah',
      'Bangunan Pura',
      'Bangunan Vihara',
    ],
    optionVisuals: ['gereja', 'sholat', 'pura', 'vihara'],
    correct: 1,
    topic: 'Keberagaman Agama',
  },
  {
    id: 'pkn-mc-29',
    no: 29,
    question: 'Contoh kerukunan antarumat beragama adalah ....',
    options: [
      'Berteman rukun walau beda agama',
      'Mengejek teman yang berbeda',
      'Mengganggu orang beribadah',
      'Bermusuhan dan bertengkar',
    ],
    optionVisuals: [
      'hidup_rukun',
      'opt_ejek_teman',
      'opt_ganggui_ibadah',
      'opt_bertengkar',
    ],
    correct: 0,
    topic: 'Toleransi Beragama',
  },
  {
    id: 'pkn-mc-30',
    no: 30,
    question: 'Posisi siap saat upacara bendera adalah ....',
    options: [
      'Berdiri tegak & sikap sempurna',
      'Menoleh dan mengobrol saat baris',
      'Duduk jongkok di lapangan',
      'Berlari-lari saat upacara',
    ],
    optionVisuals: [
      'opt_sikap_siap',
      'opt_ngobrol_upacara',
      'opt_jongkok_upacara',
      'opt_lari_upacara',
    ],
    correct: 0,
    topic: 'Kedisiplinan Upacara',
  },
  {
    id: 'pkn-mc-31',
    no: 31,
    question: 'Sebelum berkendara kita wajib untuk ....',
    options: ['Berdoa', 'Bermain', 'Begadang', 'Bercanda'],
    correct: 0,
    visual: 'doa',
    topic: 'Tertib Lalu Lintas',
  },
  {
    id: 'pkn-mc-32',
    no: 32,
    question: 'Saat lampu lalu lintas berwarna merah kita harus ....',
    options: ['Jalan', 'Berhenti', 'Tambah kecepatan', 'Hiraukan saja'],
    correct: 1,
    visual: 'lampu_merah',
    topic: 'Tertib Lalu Lintas',
  },
  {
    id: 'pkn-mc-33',
    no: 33,
    question: 'Saat lampu lalu lintas berwarna hijau kita harus ....',
    options: ['Tidak peduli', 'Biarkan saja', 'Berhenti', 'Jalan'],
    correct: 3,
    visual: 'lampu_hijau',
    topic: 'Tertib Lalu Lintas',
  },
  {
    id: 'pkn-mc-34',
    no: 34,
    question: 'Berikut ini yang merupakan kelengkapan berkendara yaitu ....',
    options: ['Helm', 'Bola', 'Piring', 'Topi'],
    correct: 0,
    visual: 'helm_berkendara',
    topic: 'Tertib Lalu Lintas',
  },
  {
    id: 'pkn-mc-35',
    no: 35,
    question: 'Bila kita tidak berhati-hati dalam berkendara dapat mengakibatkan ....',
    options: ['Kecelakaan', 'Baik-baik saja', 'Cepat sampai tujuan', 'Semua benar'],
    correct: 0,
    visual: 'hati_hati_jalan',
    topic: 'Tertib Lalu Lintas',
  },
];

export const PKN_ESSAY_QUESTIONS: EssayQuestion[] = [
  {
    id: 'pkn-essay-1',
    no: 1,
    question: 'Setiap hari Senin kita mengadakan .....',
    keywords: ['upacara', 'upacara bendera'],
    ideal: 'Upacara bendera',
    visual: 'upacara_bendera',
    topic: 'Kedisiplinan Sekolah',
  },
  {
    id: 'pkn-essay-2',
    no: 2,
    question: 'Kita berolahraga agar tubuh kita .....',
    keywords: ['sehat', 'kuat', 'bugar'],
    ideal: 'Sehat (sehat dan kuat)',
    visual: 'olahraga_pagi',
    topic: 'Kesehatan',
  },
  {
    id: 'pkn-essay-3',
    no: 3,
    question: 'Menebang hutan sembarangan dapat menyebabkan ....',
    keywords: ['banjir', 'longsor', 'tanah longsor', 'gundul', 'bencana'],
    ideal: 'Banjir dan tanah longsor',
    visual: 'hutan_banjir',
    topic: 'Cinta Lingkungan',
  },
  {
    id: 'pkn-essay-4',
    no: 4,
    question: 'Suku Jawa berada di pulau ….',
    keywords: ['jawa'],
    ideal: 'Pulau Jawa',
    visual: 'pulau_jawa',
    topic: 'Keberagaman Indonesia',
  },
  {
    id: 'pkn-essay-5',
    no: 5,
    question: 'Sesama teman kita harus ....',
    keywords: [
      'rukun',
      'menghormati',
      'hormat',
      'menyayangi',
      'sayang',
      'menolong',
      'tolong',
      'menghargai',
      'hargai',
      'baik',
    ],
    ideal: 'Saling menghormati / menyayangi / hidup rukun',
    visual: 'hidup_rukun',
    topic: 'Kerukunan',
  },
];

export const PAI_MC_QUESTIONS: MCQuestion[] = [
  {
    id: 'mc-1',
    no: 1,
    question: 'Rukun Islam yang ke-2 adalah ….',
    options: ['syahadat', 'puasa', 'sholat', 'ngaji'],
    correct: 2,
    visual: 'rukun_islam_lima',
    topic: 'Rukun Islam',
  },
  {
    id: 'mc-2',
    no: 2,
    question: 'Rukun Islam ke-5 adalah ….',
    options: ['naik haji', 'naik pesawat', 'naik sepeda', 'naik mobil'],
    correct: 0,
    visual: 'haji',
    topic: 'Rukun Islam',
  },
  {
    id: 'mc-3',
    no: 3,
    question: 'Gambar di samping adalah gambar ….',
    options: ['Ka’bah', 'menara', 'kotak', 'kardus'],
    correct: 0,
    visual: 'kabah',
    topic: 'Ibadah Haji',
  },
  {
    id: 'mc-4',
    no: 4,
    question: 'Gambar di atas adalah gambar orang naik haji. Naik haji adalah rukun Islam ke….',
    options: ['1', '2', '3', '5'],
    correct: 3,
    visual: 'haji',
    topic: 'Rukun Islam',
  },
  {
    id: 'mc-5',
    no: 5,
    question: 'Salah satu cara menghilangkan hadats kecil adalah dengan ….',
    options: ['mandi', 'berwudhu', 'dibasuh air tiga kali', 'cuci muka dengan sabun'],
    correct: 1,
    visual: 'wudhu',
    topic: 'Thaharah',
  },
  {
    id: 'mc-6',
    no: 6,
    question: 'Jika temanmu ada yang jatuh, sebaiknya ….',
    options: ['menertawakan', 'menghinanya', 'membiarkannya', 'segera memberi pertolongan'],
    correct: 3,
    visual: 'tolong_teman',
    topic: 'Akhlak Terpuji',
  },
  {
    id: 'mc-7',
    no: 7,
    question: 'Kalimat huruf hijaiyah di atas dibaca ….',
    options: ['ka-la-ma', 'ka-dza-ba', 'ka-ra-ma', 'ka-ta-ma'],
    correct: 0,
    arabic: 'كَ لَ مَ',
    arabicCaption: 'Perhatikan tiga huruf hijaiyah berharakat fathah di atas',
    topic: 'Huruf Hijaiyah',
  },
  {
    id: 'mc-8',
    no: 8,
    question: 'Gambar di samping adalah gambar orang ….',
    options: ['berdoa', 'bernyanyi', 'menari', 'berpidato'],
    correct: 0,
    visual: 'doa',
    topic: 'Adab & Doa',
  },
  {
    id: 'mc-9',
    no: 9,
    question: 'Saat adzan terdengar, kita ....',
    options: ['Diam dan mendengarkan', 'Berlari keluar', 'Menangis', 'Tertawa'],
    correct: 0,
    visual: 'adzan_masjid',
    topic: 'Adab Ibadah',
  },
  {
    id: 'mc-10',
    no: 10,
    question: 'Sebelum makan kita membaca ....',
    options: ['Doa', 'Lagu', 'Cerita', 'Majalah'],
    correct: 0,
    visual: 'doa_makan',
    topic: 'Adab Sehari-hari',
  },
  {
    id: 'mc-11',
    no: 11,
    question: 'Bulan puasa umat Islam adalah bulan ....',
    options: ['Ramadhan', 'Januari', 'Desember', 'Juli'],
    correct: 0,
    visual: 'ramadhan_hilal',
    topic: 'Puasa Ramadhan',
  },
  {
    id: 'mc-12',
    no: 12,
    question: 'Allah menciptakan ....',
    options: ['Langit dan bumi', 'Mainan saja', 'Rumah saja', 'Laut saja'],
    correct: 0,
    visual: 'alam_ciptaan',
    topic: 'Aqidah',
  },
  {
    id: 'mc-13',
    no: 13,
    question: 'Anak yang baik suka berkata ......',
    options: ['Kasar', 'Bohong', 'Dusta', 'Jujur'],
    correct: 3,
    visual: 'berkata_jujur',
    topic: 'Akhlak Terpuji',
  },
  {
    id: 'mc-14',
    no: 14,
    question: 'Shalat dilakukan sebanyak ..........',
    options: ['5 waktu', '1 waktu', '10 waktu', '7 hari sekali'],
    correct: 0,
    visual: 'waktu_sholat',
    topic: 'Ibadah Sholat',
  },
  {
    id: 'mc-15',
    no: 15,
    question: 'Tempat ibadah umat Islam adalah ....',
    options: ['Pasar', 'Masjid', 'Kebun', 'Gereja'],
    correct: 1,
    visual: 'masjid',
    topic: 'Pengenalan Islam',
  },
  {
    id: 'mc-16',
    no: 16,
    question: 'Saat berdoa kita mengangkat ......',
    options: ['Kaki', 'Tangan', 'Buku', 'Wajah'],
    correct: 1,
    visual: 'doa',
    topic: 'Adab & Doa',
  },
  {
    id: 'mc-17',
    no: 17,
    question: 'Mengucapkan salam adalah .........',
    options: ['Assalamu’alaikum', 'Selamat pagi', 'Sampai jumpa', 'Sampai nanti'],
    correct: 0,
    visual: 'salam_assalamualaikum',
    topic: 'Adab Sehari-hari',
  },
  {
    id: 'mc-18',
    no: 18,
    question: 'Orang tua harus kita ....',
    options: ['Hormati', 'Lawan', 'Marahi', 'Hina'],
    correct: 0,
    visual: 'hormat_orangtua',
    topic: 'Akhlak Terpuji',
  },
  {
    id: 'mc-19',
    no: 19,
    question: 'Agama yang kita pelajari adalah ......',
    options: ['Hindu', 'Kristen', 'Islam', 'Budha'],
    correct: 2,
    visual: 'masjid',
    topic: 'Pengenalan Islam',
  },
  {
    id: 'mc-20',
    no: 20,
    question: 'Tuhan umat manusia adalah .....',
    options: ['Malaikat', 'Allah SWT', 'Matahari', 'Manusia'],
    correct: 1,
    visual: 'alam_ciptaan',
    topic: 'Aqidah',
  },
  {
    id: 'mc-21',
    no: 21,
    question: 'Kitab suci agama Islam adalah ........',
    options: ['Buku cerita', 'Al-Qur’an', 'Majalah', 'Koran'],
    correct: 1,
    visual: 'quran',
    topic: 'Kitab Suci',
  },
  {
    id: 'mc-22',
    no: 22,
    question: 'Nabi terakhir adalah Nabi ......',
    options: ['Adam AS', 'Ibrahim AS', 'Musa AS', 'Muhammad SAW'],
    correct: 3,
    visual: 'cahaya_nabi',
    topic: 'Kisah Nabi',
  },
  {
    id: 'mc-23',
    no: 23,
    question: 'Sebelum shalat kita harus .....',
    options: ['Bermain', 'Wudhu', 'Cuci tangan', 'Tidur'],
    correct: 1,
    visual: 'wudhu',
    topic: 'Thaharah',
  },
  {
    id: 'mc-24',
    no: 24,
    question: 'Sesama muslim kita harus saling .......',
    options: ['Menyayangi', 'Bertengkar', 'Bermusuhan', 'Membenci'],
    correct: 0,
    visual: 'hidup_rukun',
    topic: 'Akhlak Terpuji',
  },
  {
    id: 'mc-25',
    no: 25,
    question: 'Masjid adalah tempat ibadah umat ….',
    options: ['Islam', 'Hindu', 'Budha', 'Kristen'],
    correct: 0,
    visual: 'masjid',
    topic: 'Pengenalan Islam',
  },
  {
    id: 'mc-26',
    no: 26,
    question: 'Gambar di samping menunjukkan orang yang sedang ….',
    options: ['Menari', 'Tidur', 'menyapu', 'sholat'],
    correct: 3,
    visual: 'sholat',
    topic: 'Ibadah Sholat',
  },
  {
    id: 'mc-27',
    no: 27,
    question: 'Huruf hijaiyah di samping dibaca ….',
    options: ['alif', 'tak', 'jim', 'bak'],
    correct: 0,
    arabic: 'ا',
    arabicCaption: 'Huruf hijaiyah pertama',
    needsTeacherVerification: true,
    topic: 'Huruf Hijaiyah',
  },
  {
    id: 'mc-28',
    no: 28,
    question: 'Huruf hijaiyah di samping dibaca ….',
    options: ['alif', 'tak', 'sak', 'bak'],
    correct: 3,
    arabic: 'ب',
    arabicCaption: 'Huruf hijaiyah bertitik satu di bawah',
    needsTeacherVerification: true,
    topic: 'Huruf Hijaiyah',
  },
  {
    id: 'mc-29',
    no: 29,
    question: 'Huruf hijaiyah di samping dibaca ….',
    options: ['alif', 'tak', 'dal', 'sak'],
    correct: 1,
    arabic: 'ت',
    arabicCaption: 'Huruf hijaiyah bertitik dua di atas',
    needsTeacherVerification: true,
    topic: 'Huruf Hijaiyah',
  },
  {
    id: 'mc-30',
    no: 30,
    question: 'Songkok alat sholat untuk ….',
    options: ['pria', 'wanita', 'bibi', 'nenek'],
    correct: 0,
    visual: 'songkok',
    topic: 'Perlengkapan Sholat',
  },
  {
    id: 'mc-31',
    no: 31,
    question: 'Gambar di samping adalah alat untuk ….',
    options: ['duduk', 'belajar', 'bermain', 'sholat'],
    correct: 3,
    visual: 'sajadah',
    topic: 'Perlengkapan Sholat',
  },
  {
    id: 'mc-32',
    no: 32,
    question: 'Mukena adalah alat sholat untuk ….',
    options: ['pria', 'wanita', 'laki-laki', 'kakek'],
    correct: 1,
    visual: 'mukena',
    topic: 'Perlengkapan Sholat',
  },
  {
    id: 'mc-33',
    no: 33,
    question: 'Gambar di samping adalah orang sedang …..',
    options: ['mandi', 'cuci muka', 'cuci tangan', 'berwudhu'],
    correct: 3,
    visual: 'wudhu',
    topic: 'Thaharah',
  },
  {
    id: 'mc-34',
    no: 34,
    question: 'Al-Qur’an adalah kitab suci umat ….',
    options: ['Hindu', 'Islam', 'Kristen', 'Budha'],
    correct: 1,
    visual: 'quran',
    topic: 'Kitab Suci',
  },
  {
    id: 'mc-35',
    no: 35,
    question: 'Gambar di samping adalah anak sedang …..',
    options: ['bermain', 'duduk', 'mengaji', 'mengobrol'],
    correct: 2,
    visual: 'mengaji',
    topic: 'Mengaji',
  },
];

export const PAI_ESSAY_QUESTIONS: EssayQuestion[] = [
  {
    id: 'essay-1',
    no: 1,
    question: 'Cara mensucikan hadats kecil dengan cara ….',
    keywords: ['wudhu', 'berwudhu', 'wudu', 'berwudu'],
    ideal: 'Berwudhu',
    visual: 'wudhu',
    topic: 'Thaharah',
  },
  {
    id: 'essay-2',
    no: 2,
    question: 'Sebutkan shalat wajib dalam sehari!',
    keywords: [
      'subuh',
      'dzuhur',
      'zuhur',
      'dhuhur',
      'ashar',
      'asar',
      'maghrib',
      'magrib',
      'isya',
      '5 waktu',
      'lima waktu',
    ],
    ideal: '5 waktu (Subuh, Dzuhur, Ashar, Maghrib, Isya)',
    visual: 'sholat',
    topic: 'Ibadah Sholat',
  },
  {
    id: 'essay-3',
    no: 3,
    question: 'Siapa Rosul Allah SWT yang terakhir?',
    keywords: ['muhammad'],
    ideal: 'Nabi Muhammad SAW',
    visual: 'cahaya_nabi',
    topic: 'Kisah Nabi',
  },
  {
    id: 'essay-4',
    no: 4,
    question: 'Sebutkan kitab suci umat Islam!',
    keywords: ['quran', "qur'an", 'qur’an', 'alquran', 'al-quran', "al-qur'an", 'al-qur’an', 'al quran'],
    ideal: "Al-Qur'an",
    visual: 'quran',
    topic: 'Kitab Suci',
  },
  {
    id: 'essay-5',
    no: 5,
    question: 'Kita naik haji ke kota ….',
    keywords: ['mekkah', 'makkah', 'mekah', 'makah'],
    ideal: 'Mekkah (Makkah)',
    visual: 'haji',
    topic: 'Ibadah Haji',
  },
];

export const SUBJECT_EXAMS: Record<SubjectId, SubjectExamConfig> = {
  pkn: {
    id: 'pkn',
    shortLabel: 'PKN',
    subjectName: 'Pendidikan Pancasila (PKN)',
    schedule: 'Senin, 7 Desember',
    examTime: '08.30 – 09.30 WIB',
    mcQuestions: PKN_MC_QUESTIONS,
    essayQuestions: PKN_ESSAY_QUESTIONS,
    description:
      'Ujian PKN ramah visual yang membahas hidup rukun, toleransi beragama, keberagaman suku dan profesi, cinta lingkungan, musyawarah, serta tertib berlalu lintas.',
  },
  pai: {
    id: 'pai',
    shortLabel: 'PAI',
    subjectName: 'Pendidikan Agama Islam (PAI)',
    schedule: 'Senin, 7 Desember',
    examTime: '07.30 – 08.30 WIB',
    mcQuestions: PAI_MC_QUESTIONS,
    essayQuestions: PAI_ESSAY_QUESTIONS,
    description:
      'Ujian PAI ramah visual yang membahas rukun Islam, wudhu, sholat, huruf hijaiyah, akhlak terpuji, dan pengenalan kitab suci.',
  },
  matematika: {
    id: 'matematika',
    shortLabel: 'Matematika',
    subjectName: 'Matematika',
    schedule: 'Selasa, 8 Desember',
    examTime: '08.30 – 09.30 WIB',
    mcQuestions: MATEMATIKA_MC_QUESTIONS,
    essayQuestions: MATEMATIKA_ESSAY_QUESTIONS,
    description:
      'Ujian Matematika ramah visual yang membahas membilang benda, penjumlahan dan pengurangan bergambar, mengenal uang Rupiah, pengukuran panjang dan berat, membaca jam, serta bangun datar.',
  },
  indonesia: {
    id: 'indonesia',
    shortLabel: 'B. Indonesia',
    subjectName: 'Bahasa Indonesia',
    schedule: 'Selasa, 8 Desember',
    examTime: '07.30 – 08.30 WIB',
    mcQuestions: INDONESIA_MC_QUESTIONS,
    essayQuestions: INDONESIA_ESSAY_QUESTIONS,
    description:
      'Ujian Bahasa Indonesia ramah visual yang membahas anggota tubuh, keluarga, sapaan sopan, kebersihan diri, kegiatan sehari-hari, mengenal hewan dan warna, serta menyalin kata sederhana.',
  },
};

export const HIJAIYAH_PRESETS: Array<{ label: string; arabic: string; caption: string }> = [
  { label: 'Alif (ا)', arabic: 'ا', caption: 'Huruf hijaiyah pertama' },
  { label: 'Ba / Bak (ب)', arabic: 'ب', caption: 'Huruf hijaiyah bertitik satu di bawah' },
  { label: 'Ta / Tak (ت)', arabic: 'ت', caption: 'Huruf hijaiyah bertitik dua di atas' },
  { label: 'Tsa / Sak (ث)', arabic: 'ث', caption: 'Huruf hijaiyah bertitik tiga di atas' },
  { label: 'Jim (ج)', arabic: 'ج', caption: 'Huruf hijaiyah bertitik satu di tengah' },
  { label: 'Dal (د)', arabic: 'د', caption: 'Huruf hijaiyah tanpa titik' },
];

export function checkEssayAnswer(
  subject: SubjectId,
  questionIndex: number,
  rawInput: string
): boolean {
  const ans = rawInput.toLowerCase().trim();
  if (!ans) return false;
  const list = SUBJECT_EXAMS[subject].essayQuestions;
  const q = list[questionIndex];
  if (!q) return false;

  if (subject === 'pai' && questionIndex === 1) {
    const waktuGroups = [
      ['subuh', 'shubuh'],
      ['dzuhur', 'zuhur', 'dhuhur'],
      ['ashar', 'asar'],
      ['maghrib', 'magrib'],
      ['isya', 'isha'],
    ];
    const matchedGroups = waktuGroups.filter((group) =>
      group.some((variant) => ans.includes(variant))
    ).length;
    return (
      matchedGroups >= 3 ||
      ans.includes('5 waktu') ||
      ans.includes('lima waktu') ||
      ans === '5'
    );
  }

  return q.keywords.some((k) => ans.includes(k));
}

export function getGradeDetails(score: number): {
  grade: string;
  label: string;
  greeting: string;
} {
  if (score >= 90) {
    return {
      grade: 'A',
      label: 'Sangat Baik',
      greeting: 'Luar biasa! Hasil belajarmu sangat memuaskan.',
    };
  }
  if (score >= 75) {
    return {
      grade: 'B',
      label: 'Baik',
      greeting: 'Bagus sekali! Pertahankan semangat belajarmu.',
    };
  }
  if (score >= 60) {
    return {
      grade: 'C',
      label: 'Cukup',
      greeting: 'Cukup baik, ayo berlatih lagi agar semakin lancar.',
    };
  }
  return {
    grade: 'D',
    label: 'Perlu Bimbingan',
    greeting: 'Tetap semangat belajar ya, kamu pasti bisa lebih baik!',
  };
}
