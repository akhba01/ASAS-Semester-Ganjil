import { ReactNode } from 'react';
import { VisualKey } from '../data/questions';

export function renderMenjahitSvg(visual: VisualKey, className: string): ReactNode | null {
  switch (visual) {
    case 'mjh_jarum_jahit':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Jarum jahit tangan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <g transform="rotate(-25 120 80)">
            <ellipse cx="52" cy="80" rx="16" ry="7" fill="#64748B" />
            <ellipse cx="52" cy="80" rx="9" ry="3" fill="#F8FAFC" />
            <polygon points="64,74 196,80 64,86" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          </g>
        </svg>
      );

    case 'mjh_benang_jahit':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gulungan benang jahit">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {/* Spool ends */}
          <ellipse cx="120" cy="36" rx="34" ry="9" fill="#92400E" />
          <rect x="92" y="42" width="56" height="76" fill="#0F766E" />
          <ellipse cx="120" cy="122" rx="34" ry="9" fill="#92400E" />
          {/* Thread lines */}
          {[54, 66, 78, 90, 102, 110].map((y) => (
            <line key={y} x1="92" y1={y} x2="148" y2={y} stroke="#14B8A6" strokeWidth="2.5" />
          ))}
          {/* Loose thread */}
          <path d="M148 92 Q184 92 178 122 Q174 140 198 134" fill="none" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'mjh_gunting_kain':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gunting pemotong kain">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          {/* Blades */}
          <polygon points="104,78 194,52 184,70" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <polygon points="104,82 194,108 184,90" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <circle cx="114" cy="80" r="4" fill="#1E293B" />
          {/* Handles */}
          <ellipse cx="70" cy="58" rx="22" ry="14" fill="none" stroke="#DC2626" strokeWidth="7" />
          <ellipse cx="70" cy="102" rx="22" ry="14" fill="none" stroke="#DC2626" strokeWidth="7" />
          <line x1="88" y1="66" x2="108" y2="78" stroke="#DC2626" strokeWidth="7" strokeLinecap="round" />
          <line x1="88" y1="94" x2="108" y2="82" stroke="#DC2626" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'mjh_meteran':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Meteran pita pengukur kain">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {/* Rolled tape */}
          <circle cx="88" cy="76" r="36" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
          <circle cx="88" cy="76" r="14" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.5" />
          {/* Extended tape strip */}
          <path d="M88 112 H198 V92 H116" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
          {[104, 120, 136, 152, 168, 184].map((x) => (
            <line key={x} x1={x} y1="92" x2={x} y2="102" stroke="#78350F" strokeWidth="2" />
          ))}
        </svg>
      );

    case 'mjh_mesin_jahit':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Mesin jahit">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          {/* Base bed */}
          <rect x="44" y="114" width="152" height="22" rx="5" fill="#0F766E" />
          {/* Right pillar & top arm */}
          <path d="M156 114 V44 H70 V78 H92 V64 H140 V114 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" strokeLinejoin="round" />
          {/* Handwheel */}
          <ellipse cx="176" cy="58" rx="10" ry="18" fill="#334155" />
          {/* Needle */}
          <line x1="80" y1="78" x2="80" y2="112" stroke="#475569" strokeWidth="3" />
          {/* Spool on top */}
          <rect x="130" y="26" width="16" height="18" rx="2" fill="#EF4444" />
        </svg>
      );

    case 'mjh_kancing':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Kancing baju berlubang empat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <circle cx="120" cy="80" r="44" fill="#0284C7" stroke="#0369A1" strokeWidth="4" />
          <circle cx="120" cy="80" r="34" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <circle cx="108" cy="68" r="5" fill="#FFFFFF" />
          <circle cx="132" cy="68" r="5" fill="#FFFFFF" />
          <circle cx="108" cy="92" r="5" fill="#FFFFFF" />
          <circle cx="132" cy="92" r="5" fill="#FFFFFF" />
        </svg>
      );

    case 'mjh_resleting':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Resleting pakaian">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F1F5F9" />
          <rect x="92" y="20" width="22" height="120" fill="#0F766E" />
          <rect x="126" y="20" width="22" height="120" fill="#0F766E" />
          {/* Teeth */}
          {[30, 42, 54, 66, 78, 90, 102, 114, 126].map((y) => (
            <rect key={y} x="112" y={y} width="16" height="6" rx="1" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
          ))}
          {/* Slider pull */}
          <rect x="108" y="54" width="24" height="18" rx="3" fill="#475569" />
          <rect x="114" y="70" width="12" height="22" rx="4" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
        </svg>
      );

    case 'mjh_jarum_pentul':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Jarum pentul kepala warna-warni">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FDF2F8" />
          {[
            { x: 74, color: '#EF4444' },
            { x: 104, color: '#FACC15' },
            { x: 134, color: '#22C55E' },
            { x: 164, color: '#3B82F6' },
          ].map((p) => (
            <g key={p.x}>
              <line x1={p.x} y1="48" x2={p.x} y2="128" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx={p.x} cy="42" r="10" fill={p.color} stroke="#1E293B" strokeWidth="2" />
            </g>
          ))}
        </svg>
      );

    case 'mjh_bidal':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Bidal pelindung jari saat menjahit">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <path d="M88 120 L96 48 C98 34, 142 34, 144 48 L152 120 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
          <ellipse cx="120" cy="120" rx="32" ry="8" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          {[104, 116, 128, 136].map((x) => (
            <g key={x}>
              <circle cx={x} cy="62" r="2.5" fill="#64748B" />
              <circle cx={x} cy="78" r="2.5" fill="#64748B" />
              <circle cx={x} cy="94" r="2.5" fill="#64748B" />
            </g>
          ))}
        </svg>
      );

    case 'mjh_kain':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gulungan kain bahan baju">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <ellipse cx="120" cy="48" rx="64" ry="20" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" />
          <rect x="56" y="48" width="128" height="72" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
          <ellipse cx="120" cy="120" rx="64" ry="20" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.5" />
          <ellipse cx="120" cy="48" rx="22" ry="7" fill="#E2E8F0" />
        </svg>
      );

    case 'mjh_pola_baju':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Pola kertas untuk membuat baju">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="44" y="20" width="152" height="120" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <path
            d="M84 34 L106 34 Q120 48 134 34 L156 34 L172 58 L154 68 L148 56 V126 H92 V56 L86 68 L68 58 Z"
            fill="#FEF3C7"
            stroke="#D97706"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
        </svg>
      );

    case 'mjh_kapur_jahit':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Kapur jahit segitiga untuk menandai kain">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="34" y="46" width="172" height="84" rx="6" fill="#0F766E" />
          <line x1="56" y1="88" x2="180" y2="88" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="6 5" />
          <polygon points="94,54 146,54 120,104" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'mjh_gunting_benang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gunting benang kecil cekris">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <path d="M58 64 Q58 80 58 96" fill="none" stroke="#16A34A" strokeWidth="10" strokeLinecap="round" />
          <path d="M58 64 L138 64 L168 78 L138 78 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <path d="M58 96 L138 96 L168 82 L138 82 Z" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <rect x="54" y="58" width="76" height="12" rx="4" fill="#16A34A" />
          <rect x="54" y="90" width="76" height="12" rx="4" fill="#16A34A" />
        </svg>
      );

    case 'mjh_pendedel':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Pendedel pembuka jahitan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <g transform="rotate(-25 120 80)">
            <rect x="46" y="70" width="78" height="20" rx="8" fill="#DC2626" />
            <rect x="124" y="75" width="38" height="10" fill="#94A3B8" />
            <path d="M162 75 L194 66 L176 80 L190 92 L162 85 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <circle cx="176" cy="80" r="3" fill="#EF4444" />
          </g>
        </svg>
      );

    case 'mjh_masukkan_benang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Memasukkan benang ke lubang jarum">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          {/* Needle eye zoomed */}
          <rect x="108" y="34" width="24" height="96" rx="12" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <ellipse cx="120" cy="64" rx="6" ry="18" fill="#F0FDFA" stroke="#475569" strokeWidth="2" />
          {/* Thread passing through */}
          <path d="M52 72 Q90 54 120 64 Q150 74 188 56" fill="none" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'mjh_simpul_benang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Mengikat simpul di ujung benang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <path d="M50 86 Q90 86 116 74 Q138 64 128 84 Q118 100 108 82 Q132 76 190 76" fill="none" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" />
          <circle cx="120" cy="82" r="9" fill="#0F766E" />
        </svg>
      );

    case 'mjh_tusuk_jelujur':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Tusuk jelujur garis putus-putus lurus">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="28" y="34" width="184" height="92" rx="8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="46" y1="80" x2="194" y2="80" stroke="#DC2626" strokeWidth="6" strokeDasharray="16 12" strokeLinecap="round" />
        </svg>
      );

    case 'mjh_tusuk_feston':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Tusuk feston di tepi kain">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FDF2F8" />
          <rect x="28" y="48" width="184" height="78" rx="6" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2.5" />
          <line x1="28" y1="48" x2="212" y2="48" stroke="#BE185D" strokeWidth="4" />
          {[48, 76, 104, 132, 160, 188].map((x) => (
            <path key={x} d={`M${x} 46 V72 M${x} 72 H${x + 28}`} stroke="#9D174D" strokeWidth="4" fill="none" strokeLinecap="round" />
          ))}
        </svg>
      );

    case 'mjh_bantalan_jarum':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Bantalan tempat menancapkan jarum">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <line x1="100" y1="54" x2="86" y2="28" stroke="#475569" strokeWidth="3" />
          <circle cx="86" cy="28" r="5" fill="#FACC15" />
          <line x1="120" y1="50" x2="120" y2="22" stroke="#475569" strokeWidth="3" />
          <circle cx="120" cy="22" r="5" fill="#3B82F6" />
          <line x1="140" y1="54" x2="154" y2="28" stroke="#475569" strokeWidth="3" />
          <circle cx="154" cy="28" r="5" fill="#22C55E" />
          <ellipse cx="120" cy="94" rx="58" ry="38" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
          <path d="M98 76 Q120 66 142 76" stroke="#FCA5A5" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'mjh_aman_menjahit':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Siswa menjahit dengan rapi dan hati-hati di meja">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <circle cx="120" cy="48" r="16" fill="#FDE68A" />
          <rect x="96" y="66" width="48" height="38" rx="6" fill="#0F766E" />
          <rect x="44" y="102" width="152" height="34" rx="6" fill="#B45309" />
          <rect x="92" y="88" width="56" height="22" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );

    case 'mjh_kain_perca':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Potongan kain perca warna-warni">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="44" y="34" width="56" height="56" rx="4" fill="#EF4444" transform="rotate(-10 44 34)" />
          <rect x="98" y="42" width="56" height="56" rx="4" fill="#3B82F6" transform="rotate(8 98 42)" />
          <rect x="136" y="64" width="56" height="56" rx="4" fill="#22C55E" transform="rotate(-6 136 64)" />
          <rect x="76" y="76" width="56" height="56" rx="4" fill="#FACC15" transform="rotate(12 76 76)" />
        </svg>
      );

    case 'mjh_kain_flanel':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Lembaran kain flanel berwarna cerah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FDF2F8" />
          <rect x="48" y="32" width="110" height="80" rx="6" fill="#EC4899" stroke="#BE185D" strokeWidth="2" />
          <rect x="64" y="44" width="110" height="80" rx="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <rect x="80" y="56" width="110" height="80" rx="6" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );

    case 'mjh_jahit_robek':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Menjahit bagian baju yang robek">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="52" y="28" width="136" height="104" rx="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
          <path d="M96 52 L144 108" stroke="#94A3B8" strokeWidth="3" />
          <path d="M100 66 L112 56 M112 80 L124 70 M124 94 L136 84" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'mjh_pasang_kancing':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Memasang kancing dengan jarum dan benang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="54" y="26" width="132" height="108" rx="8" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.5" />
          <circle cx="120" cy="80" r="24" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
          <line x1="112" y1="72" x2="128" y2="88" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="128" y1="72" x2="112" y2="88" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'mjh_benang_putih':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gulungan benang jahit berwarna putih">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F1F5F9" />
          <ellipse cx="120" cy="36" rx="34" ry="9" fill="#92400E" />
          <rect x="92" y="42" width="56" height="76" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="120" cy="122" rx="34" ry="9" fill="#92400E" />
          {[56, 70, 84, 98, 110].map((y) => (
            <line key={y} x1="92" y1={y} x2="148" y2={y} stroke="#E2E8F0" strokeWidth="2" />
          ))}
        </svg>
      );

    case 'mjh_cempal':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Cempal kain pelapis tangan tahan panas">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="68" y="34" width="104" height="94" rx="16" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
          <line x1="88" y1="34" x2="88" y2="128" stroke="#FCA5A5" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="120" y1="34" x2="120" y2="128" stroke="#FCA5A5" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="152" y1="34" x2="152" y2="128" stroke="#FCA5A5" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="120" cy="26" r="8" fill="none" stroke="#B91C1C" strokeWidth="3" />
        </svg>
      );

    case 'mjh_kotak_jahit':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Kotak penyimpanan alat menjahit">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="52" y="54" width="136" height="76" rx="8" fill="#0F766E" stroke="#115E59" strokeWidth="3" />
          <rect x="46" y="42" width="148" height="20" rx="5" fill="#14B8A6" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M98 42 V28 H142 V42" fill="none" stroke="#115E59" strokeWidth="5" strokeLinecap="round" />
          <rect x="108" y="58" width="24" height="14" rx="3" fill="#FACC15" />
        </svg>
      );

    case 'mjh_saku_baju':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Saku atau kantong pada baju">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="52" y="24" width="136" height="112" rx="8" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M86 52 H154 V98 L120 116 L86 98 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="3" strokeLinejoin="round" />
          <line x1="88" y1="60" x2="152" y2="60" stroke="#0284C7" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      );

    default:
      return null;
  }
}

export const MENJAHIT_SVG_CAPTIONS: Partial<Record<VisualKey, string>> = {
  mjh_jarum_jahit: 'Jarum jahit untuk menjahit dengan tangan',
  mjh_benang_jahit: 'Gulungan benang jahit',
  mjh_gunting_kain: 'Gunting kain untuk memotong bahan',
  mjh_meteran: 'Meteran pita untuk mengukur panjang kain',
  mjh_mesin_jahit: 'Mesin jahit untuk menjahit pakaian',
  mjh_kancing: 'Kancing baju berlubang empat',
  mjh_resleting: 'Resleting penutup pakaian atau tas',
  mjh_jarum_pentul: 'Jarum pentul untuk menyemat kain sementara',
  mjh_bidal: 'Bidal — pelindung jari saat menjahit',
  mjh_kain: 'Gulungan bahan kain',
  mjh_pola_baju: 'Pola kertas potongan pakaian',
  mjh_kapur_jahit: 'Kapur jahit untuk menandai kain',
  mjh_gunting_benang: 'Gunting kecil pemotong benang',
  mjh_pendedel: 'Pendedel untuk melepas jahitan salah',
  mjh_masukkan_benang: 'Memasukkan ujung benang ke lubang jarum',
  mjh_simpul_benang: 'Mengikat simpul di ujung benang',
  mjh_tusuk_jelujur: 'Tusuk jelujur lurus berjarak teratur',
  mjh_tusuk_feston: 'Tusuk feston untuk tepi kain',
  mjh_bantalan_jarum: 'Bantalan jarum agar jarum tersimpan aman',
  mjh_aman_menjahit: 'Menjahit dengan tenang dan hati-hati',
  mjh_kain_perca: 'Potongan kain perca warna-warni',
  mjh_kain_flanel: 'Lembaran kain flanel untuk kerajinan',
  mjh_jahit_robek: 'Menjahit bagian baju yang robek',
  mjh_pasang_kancing: 'Memasang kancing dengan jarum dan benang',
  mjh_benang_putih: 'Benang jahit berwarna putih',
  mjh_cempal: 'Cempal — lap tangan tahan panas dari kain',
  mjh_kotak_jahit: 'Kotak tempat menyimpan perlengkapan jahit',
  mjh_saku_baju: 'Saku (kantong) pada pakaian',
};
