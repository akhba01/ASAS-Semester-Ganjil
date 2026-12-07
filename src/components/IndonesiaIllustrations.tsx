import type { ReactNode } from 'react';
import type { VisualKey } from '../data/questions';

export function renderIndonesiaSvg(visual: VisualKey, className: string): ReactNode | null {
  switch (visual) {
    case 'bi_mata':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Mata">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <path d="M36 80 Q120 26 204 80 Q120 134 36 80 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
          <circle cx="120" cy="80" r="26" fill="#0F766E" />
          <circle cx="120" cy="80" r="12" fill="#0F172A" />
          <circle cx="112" cy="72" r="5" fill="#FFFFFF" />
        </svg>
      );

    case 'bi_kaki':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Kaki Berjalan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          <path d="M96 34 L76 112" stroke="#0284C7" strokeWidth="22" strokeLinecap="round" />
          <ellipse cx="86" cy="122" rx="22" ry="10" fill="#DC2626" />
          <path d="M138 34 L162 112" stroke="#0369A1" strokeWidth="22" strokeLinecap="round" />
          <ellipse cx="172" cy="122" rx="22" ry="10" fill="#DC2626" />
        </svg>
      );

    case 'bi_mulut':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Mulut">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <path d="M56 80 Q90 54 120 66 Q150 54 184 80 Q120 122 56 80 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <path d="M74 82 Q120 100 166 82 Z" fill="#FFFFFF" />
          <path d="M192 64 Q206 80 192 96" stroke="#0F766E" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'bi_hidung':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Hidung Mencium Bunga">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {/* Profile nose */}
          <path d="M96 30 Q124 72 134 92 Q138 104 114 106 L96 106" fill="#FDE68A" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
          {/* Fragrant wavy lines */}
          <path d="M148 92 Q156 82 148 72" stroke="#16A34A" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Flower */}
          <circle cx="174" cy="108" r="10" fill="#F43F5E" />
          <circle cx="184" cy="118" r="10" fill="#F43F5E" />
          <circle cx="164" cy="118" r="10" fill="#F43F5E" />
          <circle cx="174" cy="115" r="7" fill="#FACC15" />
        </svg>
      );

    case 'bi_telinga_radio':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Telinga Mendengarkan Radio">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          {/* Ear */}
          <path d="M72 46 C44 46, 44 114, 72 114 C86 114, 88 94, 78 88" fill="#FDE68A" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          {/* Sound waves */}
          <path d="M104 66 Q94 80 104 94" stroke="#0F766E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M118 58 Q104 80 118 102" stroke="#0F766E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* Radio */}
          <rect x="134" y="54" width="76" height="54" rx="8" fill="#0F766E" stroke="#115E59" strokeWidth="2.5" />
          <circle cx="158" cy="82" r="14" fill="#1E293B" />
          <rect x="180" y="68" width="20" height="28" rx="3" fill="#CCFBF1" />
        </svg>
      );

    case 'bi_gambar_bapak':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Bapak">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <circle cx="120" cy="58" r="24" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
          <path d="M96 52 C96 30, 144 30, 144 52 Z" fill="#1E293B" />
          {/* Mustache */}
          <path d="M110 68 Q120 63 130 68" stroke="#1E293B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="111" cy="56" r="2.5" fill="#1E293B" />
          <circle cx="129" cy="56" r="2.5" fill="#1E293B" />
          {/* Shirt & tie */}
          <rect x="88" y="84" width="64" height="58" rx="10" fill="#0284C7" />
          <polygon points="116,84 124,84 126,122 120,132 114,122" fill="#DC2626" />
        </svg>
      );

    case 'bi_gambar_ibu':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Ibu">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FDF2F8" />
          <path d="M88 64 C88 26, 152 26, 152 64 L158 104 H82 Z" fill="#0F766E" />
          <circle cx="120" cy="58" r="21" fill="#FDE68A" />
          <circle cx="112" cy="55" r="2.5" fill="#1E293B" />
          <circle cx="128" cy="55" r="2.5" fill="#1E293B" />
          <path d="M112 66 Q120 72 128 66" stroke="#991B1B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <rect x="88" y="86" width="64" height="56" rx="10" fill="#EC4899" />
        </svg>
      );

    case 'bi_gambar_kakek':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Kakek">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <circle cx="120" cy="56" r="23" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
          <path d="M97 50 C97 30, 143 30, 143 50 Z" fill="#E2E8F0" />
          <circle cx="110" cy="56" r="6" fill="none" stroke="#1E293B" strokeWidth="2" />
          <circle cx="130" cy="56" r="6" fill="none" stroke="#1E293B" strokeWidth="2" />
          <line x1="116" y1="56" x2="124" y2="56" stroke="#1E293B" strokeWidth="2" />
          <rect x="88" y="82" width="64" height="58" rx="10" fill="#92400E" />
        </svg>
      );

    case 'bi_ayah_koran':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Ayah membaca koran">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#EFF6FF" />
          <circle cx="72" cy="40" r="14" fill="#FDE68A" />
          <rect x="54" y="54" width="36" height="50" rx="6" fill="#0284C7" />
          {/* Open newspaper */}
          <rect x="86" y="42" width="68" height="46" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
          <text x="120" y="56" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0F172A">KORAN</text>
          <line x1="94" y1="64" x2="146" y2="64" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="94" y1="74" x2="146" y2="74" stroke="#94A3B8" strokeWidth="2.5" />
        </svg>
      );

    case 'bi_ibu_menyapu':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Menyapu lantai">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F0FDFA" />
          <rect x="18" y="112" width="164" height="6" rx="3" fill="#CBD5E1" />
          <circle cx="82" cy="34" r="13" fill="#FDE68A" />
          <rect x="68" y="48" width="28" height="42" rx="6" fill="#0F766E" />
          <path d="M76 90 V112 M88 90 V112" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <line x1="96" y1="54" x2="128" y2="100" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <polygon points="118,100 138,100 144,114 114,114" fill="#D97706" />
        </svg>
      );

    case 'bi_anak_tidur':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Anak tidur di kasur">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#EFF6FF" />
          <rect x="24" y="84" width="152" height="24" rx="4" fill="#92400E" />
          <rect x="30" y="68" width="32" height="16" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="48" cy="64" r="12" fill="#FDE68A" />
          <rect x="62" y="64" width="108" height="22" rx="6" fill="#0284C7" />
          <text x="128" y="42" fontSize="16" fontWeight="bold" fill="#0F766E">Zzz</text>
        </svg>
      );

    case 'bi_sapa_guru_pagi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Wati menyapa Bu Guru pada pagi hari">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <circle cx="204" cy="30" r="16" fill="#FACC15" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          {/* Bu Guru */}
          <circle cx="164" cy="54" r="14" fill="#FDE68A" />
          <rect x="148" y="68" width="32" height="48" rx="6" fill="#0F766E" />
          <path d="M158 116 V132 M170 116 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          {/* Wati */}
          <circle cx="64" cy="70" r="12" fill="#FDE68A" />
          <rect x="52" y="84" width="24" height="32" rx="5" fill="#DC2626" />
          <path d="M58 116 V132 M70 116 V132" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <rect x="56" y="16" width="112" height="28" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <text x="112" y="34" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0F766E">
            Pagi hari
          </text>
        </svg>
      );

    case 'bi_menyapu_halaman':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Anak menyapu halaman">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="0" y="122" width="240" height="38" fill="#BBF7D0" />
          <circle cx="88" cy="48" r="14" fill="#FDE68A" />
          <rect x="74" y="64" width="28" height="36" rx="5" fill="#0284C7" />
          <path d="M82 100 V126 M94 100 V126" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <line x1="102" y1="68" x2="146" y2="118" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <polygon points="136,118 158,118 164,132 132,132" fill="#CA8A04" />
          {/* Fallen leaves */}
          <ellipse cx="180" cy="130" rx="7" ry="4" fill="#15803D" />
          <ellipse cx="198" cy="134" rx="7" ry="4" fill="#CA8A04" />
        </svg>
      );

    case 'bi_lap_kaca':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Anak membersihkan kaca jendela">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="96" y="24" width="96" height="88" rx="4" fill="#BAE6FD" stroke="#0369A1" strokeWidth="4" />
          <circle cx="64" cy="56" r="13" fill="#FDE68A" />
          <rect x="52" y="70" width="24" height="42" rx="5" fill="#0F766E" />
          <rect x="114" y="54" width="24" height="16" rx="4" fill="#FACC15" />
          <path d="M76 78 L114 62" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'bi_selang_air':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Selang air">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <circle cx="96" cy="84" r="40" fill="none" stroke="#16A34A" strokeWidth="10" />
          <circle cx="96" cy="84" r="28" fill="none" stroke="#22C55E" strokeWidth="8" />
          <path d="M134 84 H176" stroke="#16A34A" strokeWidth="9" strokeLinecap="round" />
          <polygon points="176,76 190,80 190,88 176,92" fill="#D97706" />
          {/* Water droplets */}
          <circle cx="204" cy="76" r="4" fill="#0284C7" />
          <circle cx="214" cy="88" r="4" fill="#0284C7" />
          <circle cx="204" cy="98" r="4" fill="#0284C7" />
        </svg>
      );

    case 'bi_kabel':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Kabel listrik">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <path d="M40 96 C64 42, 130 120, 166 74" fill="none" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" />
          <rect x="166" y="60" width="26" height="28" rx="4" fill="#334155" />
          <line x1="192" y1="68" x2="206" y2="68" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <line x1="192" y1="80" x2="206" y2="80" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'bi_tali':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Tali tambang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <ellipse cx="120" cy="80" rx="52" ry="30" fill="none" stroke="#92400E" strokeWidth="10" />
          <ellipse cx="120" cy="80" rx="38" ry="20" fill="none" stroke="#B45309" strokeWidth="8" />
        </svg>
      );

    case 'bi_siram_tanaman':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Menyiram tanaman">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          {/* Plant in pot */}
          <polygon points="150,104 190,104 184,132 156,132" fill="#B45309" />
          <line x1="170" y1="104" x2="170" y2="68" stroke="#16A34A" strokeWidth="4" />
          <circle cx="170" cy="60" r="14" fill="#F43F5E" />
          <circle cx="170" cy="60" r="5" fill="#FACC15" />
          {/* Watering can */}
          <rect x="64" y="48" width="44" height="32" rx="6" fill="#0284C7" />
          <line x1="108" y1="64" x2="136" y2="50" stroke="#0284C7" strokeWidth="7" strokeLinecap="round" />
          <circle cx="144" cy="64" r="3" fill="#38BDF8" />
          <circle cx="152" cy="74" r="3" fill="#38BDF8" />
        </svg>
      );

    case 'bi_bermain_luang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Anak bermain bola di taman">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="0" y="122" width="240" height="38" fill="#BBF7D0" />
          <circle cx="68" cy="54" r="13" fill="#FDE68A" />
          <rect x="56" y="68" width="24" height="34" rx="5" fill="#0F766E" />
          <path d="M62 102 V126 M74 102 V126" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <circle cx="172" cy="54" r="13" fill="#FDE68A" />
          <rect x="160" y="68" width="24" height="34" rx="5" fill="#D97706" />
          <path d="M166 102 V126 M178 102 V126" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <circle cx="120" cy="110" r="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        </svg>
      );

    case 'bi_makan_sehat':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Makanan bergizi di atas piring">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <circle cx="120" cy="80" r="56" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="4" />
          <circle cx="96" cy="84" r="20" fill="#FEF3C7" stroke="#E2E8F0" strokeWidth="2" />
          <ellipse cx="142" cy="70" rx="16" ry="11" fill="#B45309" />
          <circle cx="138" cy="100" r="12" fill="#16A34A" />
        </svg>
      );

    case 'bi_cuci_piring':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Mencuci piring">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="44" y="88" width="152" height="44" rx="8" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <circle cx="104" cy="84" r="24" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <circle cx="138" cy="84" r="24" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          {/* Soap bubbles */}
          <circle cx="96" cy="54" r="8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="122" cy="44" r="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="148" cy="54" r="7" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
        </svg>
      );

    case 'bi_masker':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Menggunakan masker kesehatan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <circle cx="120" cy="76" r="42" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="104" cy="64" r="4" fill="#1E293B" />
          <circle cx="136" cy="64" r="4" fill="#1E293B" />
          {/* Blue medical mask */}
          <rect x="90" y="76" width="60" height="32" rx="8" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="78" y1="84" x2="90" y2="86" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="150" y1="86" x2="162" y2="84" stroke="#FFFFFF" strokeWidth="3" />
        </svg>
      );

    case 'bi_sabun':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Sabun mandi">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="64" y="64" width="112" height="54" rx="22" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" />
          <text x="120" y="96" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#FFFFFF">SABUN</text>
          <circle cx="72" cy="44" r="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <circle cx="106" cy="34" r="13" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <circle cx="158" cy="42" r="9" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );

    case 'bi_handuk':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Handuk untuk mengeringkan badan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <line x1="36" y1="36" x2="204" y2="36" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <rect x="66" y="36" width="108" height="96" rx="6" fill="#0F766E" stroke="#115E59" strokeWidth="2.5" />
          <rect x="66" y="106" width="108" height="14" fill="#FFFFFF" />
        </svg>
      );

    case 'bi_sampo':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Botol sampo untuk keramas">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FAF5FF" />
          <rect x="108" y="22" width="24" height="16" rx="3" fill="#7E22CE" />
          <rect x="84" y="38" width="72" height="98" rx="14" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" />
          <rect x="96" y="64" width="48" height="36" rx="6" fill="#FFFFFF" />
          <text x="120" y="86" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#6B21A8">SAMPO</text>
        </svg>
      );

    case 'bi_pakai_baju':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Memakai baju bersih">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <path d="M84 34 L104 26 L120 38 L136 26 L156 34 L182 64 L162 82 L148 68 V132 H92 V68 L78 82 L58 64 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'bi_cuci_tangan':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Mencuci tangan dengan air bersih">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M64 26 H120 V44" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <path d="M120 48 V78" stroke="#38BDF8" strokeWidth="6" strokeDasharray="6 4" strokeLinecap="round" />
          <ellipse cx="104" cy="96" rx="22" ry="14" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
          <ellipse cx="136" cy="100" rx="22" ry="14" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
          <circle cx="118" cy="84" r="7" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="132" cy="80" r="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
        </svg>
      );

    case 'bi_ayam_2kaki':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ayam dengan dua kaki">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          {/* Legs */}
          <line x1="106" y1="98" x2="106" y2="132" stroke="#D97706" strokeWidth="5" />
          <line x1="132" y1="98" x2="132" y2="132" stroke="#D97706" strokeWidth="5" />
          {/* Body & head */}
          <ellipse cx="120" cy="82" rx="34" ry="24" fill="#FFFFFF" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="148" cy="54" r="14" fill="#FFFFFF" stroke="#92400E" strokeWidth="2.5" />
          <polygon points="160,52 172,56 160,60" fill="#F59E0B" />
          <path d="M142 40 Q148 30 156 40" fill="#EF4444" />
          <circle cx="152" cy="52" r="2.5" fill="#0F172A" />
        </svg>
      );

    case 'bi_warna_kuning':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Kartu warna kuning">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <rect x="44" y="26" width="152" height="108" rx="18" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
        </svg>
      );

    case 'bi_warna_biru':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Kartu warna biru">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <rect x="44" y="26" width="152" height="108" rx="18" fill="#2563EB" stroke="#1E3A8A" strokeWidth="3" />
        </svg>
      );

    case 'bi_warna_coklat':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Kartu warna coklat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <rect x="44" y="26" width="152" height="108" rx="18" fill="#92400E" stroke="#451A03" strokeWidth="3" />
        </svg>
      );

    case 'bi_daun_hijau':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Daun berwarna hijau">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <path d="M56 114 C56 48, 128 24, 184 40 C176 96, 128 134, 56 114 Z" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
          <path d="M44 122 L156 54" stroke="#BBF7D0" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'bi_ikan_air':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ikan berenang di air">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#BAE6FD" />
          <path d="M0 32 Q40 22 80 32 T160 32 T240 32 V160 H0 Z" fill="#38BDF8" />
          <ellipse cx="128" cy="92" rx="34" ry="20" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <polygon points="94,92 70,74 70,110" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <circle cx="146" cy="86" r="4" fill="#FFFFFF" />
          <circle cx="147" cy="86" r="2" fill="#0F172A" />
          <circle cx="176" cy="64" r="5" fill="#FFFFFF" fillOpacity="0.8" />
          <circle cx="184" cy="48" r="4" fill="#FFFFFF" fillOpacity="0.8" />
        </svg>
      );

    case 'bi_apel':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Buah apel merah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <circle cx="120" cy="88" r="38" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <line x1="120" y1="50" x2="124" y2="30" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="136" cy="36" rx="14" ry="7" fill="#16A34A" transform="rotate(-20 136 36)" />
        </svg>
      );

    case 'bi_jeruk':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Buah jeruk">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <circle cx="120" cy="86" r="38" fill="#F97316" stroke="#C2410C" strokeWidth="3" />
          <ellipse cx="132" cy="42" rx="14" ry="6" fill="#16A34A" transform="rotate(-15 132 42)" />
        </svg>
      );

    case 'bi_semangka':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Buah semangka">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <path d="M56 76 A64 64 0 0 0 184 76 Z" fill="#16A34A" />
          <path d="M66 76 A54 54 0 0 0 174 76 Z" fill="#EF4444" />
          <circle cx="102" cy="96" r="3" fill="#0F172A" />
          <circle cx="120" cy="108" r="3" fill="#0F172A" />
          <circle cx="138" cy="96" r="3" fill="#0F172A" />
        </svg>
      );

    case 'bi_bawang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Bawang merah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FAF5FF" />
          <ellipse cx="96" cy="94" rx="28" ry="26" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" />
          <polygon points="88,70 96,48 104,70" fill="#7E22CE" />
          <ellipse cx="148" cy="98" rx="24" ry="22" fill="#C084FC" stroke="#6B21A8" strokeWidth="2.5" />
          <polygon points="142,78 148,58 154,78" fill="#7E22CE" />
        </svg>
      );

    case 'bi_cabai':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Cabai merah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <path d="M84 44 C78 88, 108 124, 152 126 C126 106, 108 78, 104 44 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M90 44 L96 28" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'bi_rani_menari':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Rani menari dengan selendang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FDF2F8" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          <circle cx="120" cy="46" r="13" fill="#FDE68A" />
          <path d="M108 62 H132 L144 106 H96 Z" fill="#EC4899" />
          <path d="M112 106 V132 M128 106 V132" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          {/* Arms & flowing dance scarf */}
          <path d="M108 68 L74 52 M132 68 L166 52" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          <path d="M74 52 Q52 72 68 96" stroke="#FACC15" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M166 52 Q188 72 172 96" stroke="#FACC15" strokeWidth="5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'bi_senam':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Kegiatan senam bersama">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="0" y="124" width="240" height="36" fill="#BBF7D0" />
          {[76, 164].map((cx, i) => (
            <g key={cx}>
              <circle cx={cx} cy="52" r="13" fill="#FDE68A" />
              <rect x={cx - 12} y="66" width="24" height="36" rx="5" fill={i === 0 ? '#0F766E' : '#0284C7'} />
              <path d={`M${cx - 12} 72 L${cx - 30} 48 M${cx + 12} 72 L${cx + 30} 48`} stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
              <path d={`M${cx - 6} 102 V126 M${cx + 6} 102 V126`} stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      );

    case 'bi_radio_tari':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Radio untuk mengiringi musik tari">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <line x1="168" y1="54" x2="190" y2="20" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <rect x="52" y="54" width="136" height="78" rx="10" fill="#0F766E" stroke="#115E59" strokeWidth="3" />
          <circle cx="94" cy="94" r="22" fill="#1E293B" />
          <rect x="132" y="74" width="38" height="36" rx="4" fill="#CCFBF1" />
          <text x="58" y="38" fontSize="22" fontWeight="bold" fill="#D97706">♪</text>
          <text x="122" y="34" fontSize="22" fontWeight="bold" fill="#0F766E">♫</text>
        </svg>
      );

    case 'bi_membaca_buku':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Irma sedang membaca buku">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <circle cx="120" cy="46" r="16" fill="#FDE68A" />
          <path d="M92 108 C92 70, 148 70, 148 108 Z" fill="#0F766E" />
          {/* Open book */}
          <path d="M62 84 L120 96 L178 84 V134 L120 144 L62 134 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <line x1="120" y1="96" x2="120" y2="144" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="74" y1="104" x2="108" y2="109" stroke="#94A3B8" strokeWidth="3" />
          <line x1="132" y1="109" x2="166" y2="104" stroke="#94A3B8" strokeWidth="3" />
        </svg>
      );

    case 'bi_tebalkan_buku':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Menebalkan kata buku">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="24" y="28" width="192" height="104" rx="12" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" strokeDasharray="6 4" />
          <text
            x="120"
            y="88"
            textAnchor="middle"
            fontSize="44"
            fontWeight="bold"
            letterSpacing="8"
            fill="none"
            stroke="#0F766E"
            strokeWidth="2"
            strokeDasharray="4 3"
          >
            buku
          </text>
          <text x="120" y="118" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#475569">
            Salin dan ketik kata di atas!
          </text>
        </svg>
      );

    case 'bi_jiplak_mata':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Menjiplak kata mata">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="24" y="28" width="192" height="104" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" strokeDasharray="6 4" />
          <text
            x="120"
            y="88"
            textAnchor="middle"
            fontSize="44"
            fontWeight="bold"
            letterSpacing="8"
            fill="none"
            stroke="#0284C7"
            strokeWidth="2"
            strokeDasharray="4 3"
          >
            mata
          </text>
          <text x="120" y="118" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#475569">
            Salin dan ketik kata di atas!
          </text>
        </svg>
      );

    case 'bi_apotek_obat':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Apotek dan obat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="44" y="22" width="152" height="28" rx="6" fill="#16A34A" />
          <text x="120" y="41" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#FFFFFF">
            APOTEK
          </text>
          <rect x="86" y="64" width="68" height="72" rx="8" fill="#FFFFFF" stroke="#16A34A" strokeWidth="3" />
          <rect x="114" y="80" width="12" height="38" rx="2" fill="#16A34A" />
          <rect x="101" y="93" width="38" height="12" rx="2" fill="#16A34A" />
        </svg>
      );

    case 'bi_rini_sakit':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Rini sedang sakit">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <rect x="28" y="102" width="184" height="28" rx="6" fill="#92400E" />
          <rect x="34" y="82" width="38" height="20" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="56" cy="76" r="14" fill="#FDE68A" />
          {/* Warm forehead compress */}
          <rect x="46" y="62" width="20" height="7" rx="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <rect x="74" y="76" width="130" height="28" rx="8" fill="#EF4444" />
          {/* Thermometer */}
          <rect x="176" y="34" width="12" height="38" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
          <circle cx="182" cy="72" r="8" fill="#EF4444" />
        </svg>
      );

    default:
      return null;
  }
}

export const INDONESIA_SVG_CAPTIONS: Partial<Record<VisualKey, string>> = {
  bi_mata: 'Mata — indra untuk melihat',
  bi_kaki: 'Kaki — anggota tubuh untuk berjalan',
  bi_mulut: 'Mulut — digunakan untuk berbicara',
  bi_hidung: 'Hidung — indra untuk mencium bau',
  bi_telinga_radio: 'Telinga — indra untuk mendengarkan radio',
  bi_gambar_bapak: 'Gambar anggota keluarga (Bapak)',
  bi_gambar_ibu: 'Gambar anggota keluarga (Ibu)',
  bi_gambar_kakek: 'Gambar anggota keluarga (Kakek)',
  bi_sapa_guru_pagi: 'Wati bertemu Bu Guru pada pagi hari',
  bi_menyapu_halaman: 'Anak sedang menyapu halaman',
  bi_lap_kaca: 'Anak sedang membersihkan kaca',
  bi_selang_air: 'Selang air untuk menyiram atau mengalirkan air',
  bi_kabel: 'Kabel listrik',
  bi_tali: 'Tali tambang',
  bi_anak_tidur: 'Ketika lelah dan mengantuk sebaiknya tidur',
  bi_siram_tanaman: 'Mengisi waktu luang dengan menyiram tanaman',
  bi_bermain_luang: 'Mengisi waktu luang dengan bermain bersama',
  bi_makan_sehat: 'Makanan sehat agar badan kuat',
  bi_cuci_piring: 'Membantu orang tua mencuci piring',
  bi_ibu_menyapu: 'Membantu orang tua menyapu lantai',
  bi_masker: 'Memakai masker untuk menjaga kesehatan',
  bi_sabun: 'Sabun mandi untuk membersihkan badan',
  bi_handuk: 'Handuk untuk mengeringkan badan setelah mandi',
  bi_sampo: 'Sampo digunakan saat keramas',
  bi_pakai_baju: 'Setelah mandi dan mengeringkan badan, kita memakai baju',
  bi_cuci_tangan: 'Mencuci tangan sebelum makan',
  bi_ayam_2kaki: 'Ayam memiliki 2 kaki',
  bi_warna_kuning: 'Perhatikan warna pada kartu di atas',
  bi_warna_biru: 'Perhatikan warna pada kartu di atas',
  bi_warna_coklat: 'Perhatikan warna pada kartu di atas',
  bi_daun_hijau: 'Daun berwarna hijau',
  bi_ikan_air: 'Ikan hidup di dalam air',
  bi_apel: 'Perhatikan gambar buah di atas',
  bi_jeruk: 'Perhatikan gambar buah di atas',
  bi_semangka: 'Perhatikan gambar buah di atas',
  bi_bawang: 'Perhatikan gambar bumbu dapur di atas',
  bi_cabai: 'Perhatikan gambar bumbu dapur di atas',
  bi_rani_menari: 'Rani sedang melakukan kegiatan menari',
  bi_senam: 'Anak-anak sedang melakukan senam agar badan bugar',
  bi_radio_tari: 'Radio — alat untuk memutar musik pengiring tari',
  bi_membaca_buku: 'Irma sedang membaca buku',
  bi_tebalkan_buku: 'Salin dan ketik kata "buku" di kotak jawaban',
  bi_jiplak_mata: 'Salin dan ketik kata "mata" di kotak jawaban',
  bi_apotek_obat: 'Apotek — tempat membeli obat',
  bi_rini_sakit: 'Rini sedang sakit dan beristirahat di tempat tidur',
};
