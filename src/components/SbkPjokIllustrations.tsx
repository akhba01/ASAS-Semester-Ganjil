import { ReactNode } from 'react';
import { VisualKey } from '../data/questions';

export function renderSbkPjokSvg(visual: VisualKey, className: string): ReactNode | null {
  switch (visual) {
    // ===== KETERAMPILAN / SBK =====
    case 'sbk_lukisan':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Lukisan pemandangan berbingkai">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="48" y="18" width="144" height="114" rx="6" fill="#92400E" stroke="#78350F" strokeWidth="3" />
          <rect x="58" y="28" width="124" height="94" fill="#E0F2FE" />
          <circle cx="84" cy="52" r="12" fill="#FACC15" />
          <polygon points="62,102 104,58 142,102" fill="#15803D" />
          <polygon points="108,102 146,50 178,102" fill="#16A34A" />
          <rect x="58" y="102" width="124" height="20" fill="#22C55E" />
        </svg>
      );

    case 'sbk_vas_bunga':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Vas bunga keramik dengan bunga">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FDF2F8" />
          <rect x="44" y="134" width="152" height="8" rx="4" fill="#CBD5E1" />
          {/* Stems */}
          <path d="M120 74 V42 M120 74 L98 46 M120 74 L142 48" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          {/* Flowers */}
          <circle cx="120" cy="36" r="11" fill="#EC4899" />
          <circle cx="120" cy="36" r="4.5" fill="#FACC15" />
          <circle cx="96" cy="44" r="9" fill="#F59E0B" />
          <circle cx="96" cy="44" r="3.5" fill="#FFFBEB" />
          <circle cx="144" cy="46" r="9" fill="#EF4444" />
          <circle cx="144" cy="46" r="3.5" fill="#FDE047" />
          {/* Vase */}
          <path d="M98 70 H142 L134 86 C152 96, 152 124, 136 134 H104 C88 124, 88 96, 106 86 Z" fill="#0F766E" stroke="#115E59" strokeWidth="2.5" />
          <path d="M98 106 H142" stroke="#5EEAD4" strokeWidth="3" />
        </svg>
      );

    case 'sbk_boneka':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Boneka beruang lucu">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <circle cx="94" cy="36" r="12" fill="#B45309" />
          <circle cx="146" cy="36" r="12" fill="#B45309" />
          <circle cx="120" cy="54" r="24" fill="#D97706" />
          <ellipse cx="120" cy="60" rx="11" ry="8" fill="#FDE68A" />
          <circle cx="111" cy="48" r="3" fill="#1E293B" />
          <circle cx="129" cy="48" r="3" fill="#1E293B" />
          <circle cx="120" cy="57" r="3.5" fill="#451A03" />
          {/* Body */}
          <ellipse cx="120" cy="104" rx="26" ry="30" fill="#D97706" />
          <ellipse cx="120" cy="106" rx="15" ry="18" fill="#FDE68A" />
          {/* Arms & legs */}
          <ellipse cx="86" cy="96" rx="12" ry="8" fill="#B45309" />
          <ellipse cx="154" cy="96" rx="12" ry="8" fill="#B45309" />
          <circle cx="98" cy="134" r="11" fill="#B45309" />
          <circle cx="142" cy="134" r="11" fill="#B45309" />
        </svg>
      );

    case 'sbk_matahari_lingkaran':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gambar matahari berbentuk lingkaran berwarna kuning">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="120"
              y1="80"
              x2={120 + Math.cos((deg * Math.PI) / 180) * 58}
              y2={80 + Math.sin((deg * Math.PI) / 180) * 58}
              stroke="#F59E0B"
              strokeWidth="6"
              strokeLinecap="round"
            />
          ))}
          <circle cx="120" cy="80" r="34" fill="#FACC15" stroke="#D97706" strokeWidth="3" />
        </svg>
      );

    case 'sbk_jendela_persegi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gambar jendela berbentuk persegi">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="70" y="30" width="100" height="100" rx="4" fill="#92400E" stroke="#78350F" strokeWidth="3" />
          <rect x="80" y="40" width="36" height="36" fill="#BAE6FD" />
          <rect x="124" y="40" width="36" height="36" fill="#BAE6FD" />
          <rect x="80" y="84" width="36" height="36" fill="#BAE6FD" />
          <rect x="124" y="84" width="36" height="36" fill="#BAE6FD" />
        </svg>
      );

    case 'sbk_gunung_segitiga':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gambar gunung berbentuk segitiga">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          <rect x="0" y="128" width="240" height="32" fill="#86EFAC" />
          <polygon points="48,128 120,28 192,128" fill="#15803D" stroke="#14532D" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="102,54 120,28 138,54 128,48 120,56 112,48" fill="#FFFFFF" />
        </svg>
      );

    case 'sbk_pensil_warna':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Pensil warna untuk menggambar">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {[
            { x: 64, color: '#EF4444' },
            { x: 96, color: '#FACC15' },
            { x: 128, color: '#22C55E' },
            { x: 160, color: '#2563EB' },
          ].map((p) => (
            <g key={p.x}>
              <polygon points={`${p.x},44 ${p.x + 10},22 ${p.x + 20},44`} fill="#FDE68A" stroke="#92400E" strokeWidth="1.5" />
              <polygon points={`${p.x + 6},30 ${p.x + 10},22 ${p.x + 14},30`} fill={p.color} />
              <rect x={p.x} y="44" width="20" height="92" rx="2" fill={p.color} stroke="#1E293B" strokeWidth="2" />
            </g>
          ))}
        </svg>
      );

    case 'sbk_penghapus':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Penghapus pensil">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <g transform="rotate(-14 120 80)">
            <rect x="64" y="54" width="112" height="52" rx="8" fill="#FFFFFF" stroke="#475569" strokeWidth="3" />
            <rect x="64" y="54" width="44" height="52" rx="6" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2" />
            <rect x="108" y="54" width="68" height="52" rx="6" fill="#F1F5F9" />
          </g>
        </svg>
      );

    case 'sbk_patung':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Patung karya seni tiga dimensi">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F1F5F9" />
          <rect x="76" y="114" width="88" height="28" rx="4" fill="#475569" stroke="#334155" strokeWidth="2" />
          <rect x="86" y="102" width="68" height="12" rx="2" fill="#94A3B8" />
          {/* Bust statue */}
          <path d="M92 102 C92 78, 148 78, 148 102 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
          <rect x="112" y="68" width="16" height="16" fill="#CBD5E1" />
          <circle cx="120" cy="52" r="20" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
          <path d="M110 48 Q120 42 130 48" stroke="#64748B" strokeWidth="2" fill="none" />
        </svg>
      );

    case 'sbk_awan_biru':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gambar awan berwarna biru">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <path
            d="M66 112 C46 112, 34 98, 38 80 C40 64, 56 54, 74 58 C84 36, 120 30, 142 48 C156 38, 182 44, 188 64 C204 68, 210 88, 198 102 C192 110, 180 112, 168 112 Z"
            fill="#38BDF8"
            stroke="#0284C7"
            strokeWidth="3"
          />
        </svg>
      );

    case 'sbk_warna_merah':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Bercak cat warna merah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <circle cx="120" cy="80" r="46" fill="#EF4444" stroke="#B91C1C" strokeWidth="4" />
          <circle cx="80" cy="54" r="14" fill="#EF4444" />
          <circle cx="164" cy="108" r="12" fill="#EF4444" />
        </svg>
      );

    case 'sbk_kaligrafi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Karya seni kaligrafi berbingkai">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="44" y="20" width="152" height="120" rx="8" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <rect x="54" y="30" width="132" height="100" rx="4" fill="#FFFBEB" />
          {/* Decorative Arabic-inspired calligraphic strokes */}
          <path d="M84 96 C92 54, 114 48, 116 92 C118 108, 144 104, 152 68" stroke="#0F766E" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M98 52 L106 44 M138 56 L146 48" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <circle cx="120" cy="64" r="3.5" fill="#0F766E" />
        </svg>
      );

    case 'sbk_arca':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Arca batu kuno">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <rect x="68" y="122" width="104" height="20" rx="4" fill="#64748B" />
          <path d="M84 122 C84 82, 156 82, 156 122 Z" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <circle cx="120" cy="64" r="20" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <polygon points="104,48 120,24 136,48" fill="#64748B" />
          <circle cx="113" cy="62" r="2.5" fill="#1E293B" />
          <circle cx="127" cy="62" r="2.5" fill="#1E293B" />
        </svg>
      );

    case 'sbk_origami':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Origami burung kertas lipat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <polygon points="56,98 110,72 134,116" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <polygon points="110,72 152,32 134,116" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <polygon points="134,116 178,76 196,82 156,118" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
          <polygon points="178,76 198,64 190,80" fill="#F59E0B" />
        </svg>
      );

    case 'sbk_foto':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Bingkai foto potret">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="64" y="18" width="112" height="124" rx="6" fill="#FFFFFF" stroke="#334155" strokeWidth="3" />
          <rect x="76" y="30" width="88" height="86" fill="#CCFBF1" />
          <circle cx="120" cy="62" r="16" fill="#FDE68A" />
          <path d="M94 116 C94 86, 146 86, 146 116 Z" fill="#0F766E" />
          {/* Camera flash badge */}
          <rect x="148" y="94" width="38" height="28" rx="5" fill="#1E293B" />
          <circle cx="167" cy="108" r="8" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );

    case 'sbk_patung_kayu':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Patung ukiran dari bahan kayu">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="76" y="122" width="88" height="18" rx="4" fill="#78350F" />
          <path d="M96 122 L100 72 H140 L144 122 Z" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="120" cy="50" r="20" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <path d="M108 92 H132 M106 106 H134" stroke="#78350F" strokeWidth="2" />
        </svg>
      );

    case 'sbk_memuji_karya':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Siswa memuji hasil gambar teman">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          {/* Easel drawing */}
          <rect x="132" y="28" width="76" height="62" rx="4" fill="#FFFFFF" stroke="#92400E" strokeWidth="3" />
          <polygon points="146,80 170,48 194,80" fill="#16A34A" />
          <circle cx="188" cy="44" r="7" fill="#FACC15" />
          {/* Child giving thumbs up */}
          <circle cx="64" cy="58" r="16" fill="#FDE68A" />
          <path d="M44 134 C44 92, 84 92, 84 134 Z" fill="#0F766E" />
          {/* Star praise */}
          <polygon points="104,36 108,45 118,46 110,52 112,62 104,57 96,62 98,52 90,46 100,45" fill="#FACC15" stroke="#D97706" strokeWidth="1.5" />
        </svg>
      );

    case 'sbk_angklung':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Alat musik tradisional Angklung">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {/* Frame */}
          <rect x="64" y="120" width="112" height="12" rx="4" fill="#92400E" />
          <line x1="76" y1="26" x2="76" y2="124" stroke="#78350F" strokeWidth="5" />
          <line x1="164" y1="26" x2="164" y2="124" stroke="#78350F" strokeWidth="5" />
          <line x1="72" y1="46" x2="168" y2="46" stroke="#78350F" strokeWidth="4" />
          {/* Bamboo tubes */}
          <rect x="92" y="24" width="18" height="96" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="2" />
          <rect x="130" y="40" width="18" height="80" rx="4" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
        </svg>
      );

    case 'sbk_gitar':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Alat musik petik Gitar">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <g transform="rotate(-32 120 82)">
            <ellipse cx="90" cy="82" rx="34" ry="28" fill="#D97706" stroke="#78350F" strokeWidth="3" />
            <ellipse cx="122" cy="82" rx="24" ry="22" fill="#D97706" stroke="#78350F" strokeWidth="3" />
            <circle cx="102" cy="82" r="11" fill="#451A03" />
            <rect x="142" y="75" width="64" height="14" rx="2" fill="#78350F" />
            <rect x="202" y="72" width="18" height="20" rx="3" fill="#451A03" />
            <line x1="82" y1="78" x2="202" y2="78" stroke="#FEF3C7" strokeWidth="1.5" />
            <line x1="82" y1="82" x2="202" y2="82" stroke="#FEF3C7" strokeWidth="1.5" />
            <line x1="82" y1="86" x2="202" y2="86" stroke="#FEF3C7" strokeWidth="1.5" />
          </g>
        </svg>
      );

    case 'sbk_suling':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Alat musik tiup Suling">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <g transform="rotate(-18 120 80)">
            <rect x="34" y="70" width="172" height="20" rx="6" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
            <rect x="52" y="70" width="10" height="20" fill="#78350F" />
            {[90, 110, 130, 150, 170].map((cx) => (
              <circle key={cx} cx={cx} cy="80" r="3.5" fill="#451A03" />
            ))}
          </g>
        </svg>
      );

    case 'sbk_rebana':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Alat musik tabuh Rebana">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <ellipse cx="120" cy="86" rx="58" ry="48" fill="#92400E" stroke="#78350F" strokeWidth="3" />
          <ellipse cx="120" cy="76" rx="54" ry="42" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
          <circle cx="72" cy="88" r="6" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
          <circle cx="168" cy="88" r="6" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
          <circle cx="120" cy="126" r="6" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
        </svg>
      );

    case 'sbk_seni_musik':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi seni musik dengan not balok dan gitar">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          {/* Musical staff & notes */}
          <path d="M52 96 V40 L108 30 V86" stroke="#0F766E" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="44" cy="98" rx="12" ry="9" fill="#0F766E" />
          <ellipse cx="100" cy="88" rx="12" ry="9" fill="#0F766E" />
          <path d="M156 106 V44 L182 54" stroke="#D97706" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="148" cy="108" rx="12" ry="9" fill="#D97706" />
        </svg>
      );

    case 'sbk_menyanyi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Anak menyanyi memegang mikrofon">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FDF2F8" />
          <circle cx="104" cy="54" r="18" fill="#FDE68A" />
          <path d="M78 138 C78 90, 130 90, 130 138 Z" fill="#EC4899" />
          {/* Microphone */}
          <line x1="138" y1="86" x2="124" y2="114" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
          <circle cx="141" cy="80" r="9" fill="#64748B" />
          {/* Music note */}
          <path d="M168 62 V30 L186 36" stroke="#0F766E" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="163" cy="64" r="6" fill="#0F766E" />
        </svg>
      );

    case 'sbk_bunga':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gambar bunga mekar">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FDF2F8" />
          <line x1="120" y1="74" x2="120" y2="140" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="100" cy="112" rx="16" ry="7" fill="#22C55E" transform="rotate(-24 100 112)" />
          <ellipse cx="140" cy="108" rx="16" ry="7" fill="#22C55E" transform="rotate(24 140 108)" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle
              key={deg}
              cx={120 + Math.cos((deg * Math.PI) / 180) * 20}
              cy={58 + Math.sin((deg * Math.PI) / 180) * 20}
              r="14"
              fill="#EC4899"
            />
          ))}
          <circle cx="120" cy="58" r="12" fill="#FACC15" />
        </svg>
      );

    // ===== PJOK =====
    case 'pjok_basket':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Olahraga bola basket dengan ring">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {/* Hoop & backboard */}
          <rect x="148" y="24" width="58" height="44" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
          <rect x="164" y="40" width="26" height="18" fill="none" stroke="#EF4444" strokeWidth="2.5" />
          <ellipse cx="177" cy="64" rx="16" ry="5" fill="none" stroke="#EA580C" strokeWidth="3" />
          <path d="M163 66 L169 86 H185 L191 66" fill="none" stroke="#94A3B8" strokeWidth="2" />
          {/* Basketball */}
          <circle cx="88" cy="84" r="34" fill="#EA580C" stroke="#9A3412" strokeWidth="3" />
          <path d="M54 84 H122 M88 50 V118" stroke="#431407" strokeWidth="2.5" />
          <path d="M64 60 Q88 84 64 108 M112 60 Q88 84 112 108" stroke="#431407" strokeWidth="2.5" fill="none" />
        </svg>
      );

    case 'pjok_sepak_bola':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Olahraga sepak bola dengan gawang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="0" y="114" width="240" height="46" fill="#22C55E" />
          {/* Goal */}
          <path d="M138 114 V44 H212 V114" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round" />
          <line x1="158" y1="44" x2="158" y2="114" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="178" y1="44" x2="178" y2="114" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="198" y1="44" x2="198" y2="114" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Soccer ball */}
          <circle cx="78" cy="108" r="24" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
          <polygon points="78,96 89,104 85,117 71,117 67,104" fill="#1E293B" />
        </svg>
      );

    case 'pjok_voli':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Olahraga bola voli dengan net">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="0" y="126" width="240" height="34" fill="#FDE68A" />
          {/* Net */}
          <line x1="40" y1="54" x2="40" y2="132" stroke="#334155" strokeWidth="4" />
          <line x1="200" y1="54" x2="200" y2="132" stroke="#334155" strokeWidth="4" />
          <rect x="40" y="56" width="160" height="34" fill="#FFFFFF" fillOpacity="0.6" stroke="#0F766E" strokeWidth="2.5" />
          {/* Volleyball */}
          <circle cx="120" cy="40" r="22" fill="#FACC15" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M102 32 Q120 44 138 32 M112 20 Q120 40 112 60" stroke="#1E293B" strokeWidth="2" fill="none" />
        </svg>
      );

    case 'pjok_lapangan_bulutangkis':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Lapangan bulu tangkis dan kok">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="34" y="34" width="172" height="96" fill="#15803D" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="120" y1="34" x2="120" y2="130" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="5 4" />
          <line x1="34" y1="52" x2="206" y2="52" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="34" y1="112" x2="206" y2="112" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="86" y1="34" x2="86" y2="130" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="154" y1="34" x2="154" y2="130" stroke="#FFFFFF" strokeWidth="2" />
          {/* Shuttlecock */}
          <polygon points="154,28 166,14 178,28" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <circle cx="166" cy="30" r="5" fill="#EF4444" />
        </svg>
      );

    case 'pjok_lapangan_sepakbola':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Lapangan sepak bola hijau">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#DCFCE7" />
          <rect x="26" y="28" width="188" height="104" fill="#16A34A" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="120" y1="28" x2="120" y2="132" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="120" cy="80" r="18" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <rect x="26" y="54" width="24" height="52" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <rect x="190" y="54" width="24" height="52" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>
      );

    case 'pjok_lapangan_voli':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Lapangan bola voli">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="34" y="34" width="172" height="92" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="120" y1="34" x2="120" y2="126" stroke="#1E293B" strokeWidth="4" />
          <line x1="88" y1="34" x2="88" y2="126" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="152" y1="34" x2="152" y2="126" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );

    case 'pjok_tenis_meja':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Olahraga tenis meja dengan bet dan meja pingpong">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          {/* Table */}
          <polygon points="44,82 196,82 216,114 24,114" fill="#0F766E" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="120" y1="74" x2="120" y2="114" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="48" y1="114" x2="48" y2="142" stroke="#334155" strokeWidth="5" />
          <line x1="192" y1="114" x2="192" y2="142" stroke="#334155" strokeWidth="5" />
          {/* Paddle & ball */}
          <circle cx="72" cy="48" r="18" fill="#DC2626" stroke="#991B1B" strokeWidth="2" />
          <rect x="68" y="64" width="8" height="16" rx="2" fill="#B45309" />
          <circle cx="156" cy="52" r="8" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2" />
        </svg>
      );

    case 'pjok_lompat_jauh':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Olahraga atletik lompat jauh">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="0" y="122" width="126" height="38" fill="#94A3B8" />
          <rect x="126" y="122" width="114" height="38" fill="#FDE68A" />
          {/* Jumping athlete */}
          <circle cx="132" cy="48" r="12" fill="#FDE68A" />
          <path d="M112 66 L136 60 L124 88 H104 Z" fill="#0F766E" />
          <path d="M124 88 L158 106 M106 88 L88 108" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <path d="M62 110 Q116 74 166 112" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="5 4" fill="none" />
        </svg>
      );

    case 'pjok_lompat_gawang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Olahraga atletik lari lompat gawang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="0" y="126" width="240" height="34" fill="#DC2626" />
          {/* Hurdle */}
          <path d="M112 126 V86 H148 V126" fill="none" stroke="#FFFFFF" strokeWidth="5" />
          {/* Runner leaping */}
          <circle cx="124" cy="40" r="11" fill="#FDE68A" />
          <rect x="114" y="52" width="20" height="24" rx="4" fill="#0284C7" />
          <path d="M124 76 L154 70 M114 76 L92 92" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'pjok_lompat_tinggi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Olahraga atletik lompat tinggi">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="76" y="114" width="88" height="28" rx="4" fill="#0284C7" />
          <line x1="68" y1="42" x2="68" y2="142" stroke="#334155" strokeWidth="4" />
          <line x1="172" y1="42" x2="172" y2="142" stroke="#334155" strokeWidth="4" />
          <line x1="68" y1="62" x2="172" y2="62" stroke="#EF4444" strokeWidth="4" />
          <circle cx="98" cy="46" r="10" fill="#FDE68A" />
          <path d="M108 46 Q126 36 144 52" stroke="#0F766E" strokeWidth="10" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'pjok_push_up':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gerakan kebugaran jasmani push up">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="20" y="126" width="200" height="10" rx="4" fill="#CBD5E1" />
          <circle cx="164" cy="70" r="12" fill="#FDE68A" />
          <path d="M62 118 L152 82" stroke="#0F766E" strokeWidth="14" strokeLinecap="round" />
          <line x1="150" y1="86" x2="156" y2="126" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" />
          <line x1="62" y1="118" x2="54" y2="126" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'pjok_sit_up':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gerakan kebugaran jasmani sit up">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="24" y="122" width="192" height="12" rx="4" fill="#0284C7" />
          {/* Torso rising */}
          <circle cx="84" cy="56" r="12" fill="#FDE68A" />
          <path d="M90 70 L114 114" stroke="#0F766E" strokeWidth="14" strokeLinecap="round" />
          {/* Bent knees */}
          <path d="M114 114 L146 86 L172 118" stroke="#1E293B" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'pjok_back_up':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gerakan kebugaran jasmani back up">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="24" y="120" width="192" height="12" rx="4" fill="#16A34A" />
          <circle cx="164" cy="76" r="12" fill="#FDE68A" />
          <path d="M58 114 Q112 120 154 88" stroke="#0F766E" strokeWidth="14" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'pjok_bola':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Bola olahraga berbentuk bulat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <circle cx="120" cy="80" r="46" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
          <polygon points="120,60 138,73 131,94 109,94 102,73" fill="#1E293B" />
          <line x1="120" y1="34" x2="120" y2="60" stroke="#1E293B" strokeWidth="3" />
          <line x1="138" y1="73" x2="162" y2="64" stroke="#1E293B" strokeWidth="3" />
          <line x1="102" y1="73" x2="78" y2="64" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );

    case 'pjok_renang_kaki':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gerakan kaki naik turun saat berenang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M0 84 Q40 74 80 84 T160 84 T240 84 V160 H0 Z" fill="#38BDF8" />
          <circle cx="166" cy="74" r="12" fill="#FDE68A" />
          <path d="M104 88 L154 82" stroke="#0F766E" strokeWidth="12" strokeLinecap="round" />
          {/* Kicking legs up and down */}
          <path d="M104 88 L56 72 M104 88 L56 106" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" />
          <path d="M44 64 V80 M44 98 V114" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="3 3" />
        </svg>
      );

    case 'pjok_kotak_sampah':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Kotak tempat sampah di depan kelas">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="30" y="132" width="180" height="8" rx="4" fill="#CBD5E1" />
          <rect x="86" y="48" width="68" height="84" rx="6" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
          <rect x="78" y="36" width="84" height="14" rx="4" fill="#15803D" />
          <rect x="108" y="26" width="24" height="10" rx="3" fill="#14532D" />
          <line x1="104" y1="66" x2="104" y2="114" stroke="#BBF7D0" strokeWidth="4" strokeLinecap="round" />
          <line x1="120" y1="66" x2="120" y2="114" stroke="#BBF7D0" strokeWidth="4" strokeLinecap="round" />
          <line x1="136" y1="66" x2="136" y2="114" stroke="#BBF7D0" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'pjok_engklek':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Anak bermain engklek dengan melompat satu kaki">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {/* Hopscotch squares on ground */}
          <rect x="44" y="122" width="34" height="22" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <rect x="78" y="122" width="34" height="22" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <rect x="112" y="122" width="34" height="22" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <rect x="146" y="122" width="34" height="22" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          {/* Hopping child */}
          <circle cx="112" cy="40" r="12" fill="#FDE68A" />
          <rect x="100" y="54" width="24" height="32" rx="4" fill="#0F766E" />
          <path d="M112 86 V118 M118 86 L134 102" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'pjok_berlari':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Gerakan anak berlari cepat">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#EFF6FF" />
          <rect x="0" y="102" width="200" height="28" fill="#BBF7D0" />
          <circle cx="104" cy="36" r="12" fill="#FDE68A" />
          <path d="M92 50 L114 50 L110 80 H88 Z" fill="#0F766E" />
          <path d="M90 58 L70 70 M112 58 L134 48" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          <path d="M94 80 L72 104 M108 80 L132 100" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'pjok_lompat_tali':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Anak bermain lompat tali">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FDF2F8" />
          <rect x="0" y="132" width="240" height="28" fill="#CBD5E1" />
          {/* Jump rope arc */}
          <path d="M72 82 Q120 156 168 82" fill="none" stroke="#EC4899" strokeWidth="4" />
          {/* Jumping child */}
          <circle cx="120" cy="40" r="13" fill="#FDE68A" />
          <rect x="108" y="54" width="24" height="32" rx="4" fill="#0284C7" />
          <path d="M108 66 L72 82 M132 66 L168 82" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          <path d="M114 86 V114 M126 86 V114" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'pjok_pantul_bola':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Anak memantulkan bola basket ke lantai">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="20" y="134" width="200" height="8" rx="4" fill="#CBD5E1" />
          <circle cx="84" cy="46" r="13" fill="#FDE68A" />
          <rect x="72" y="60" width="24" height="38" rx="4" fill="#0F766E" />
          <path d="M78 98 V134 M90 98 V134" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <path d="M96 72 L126 84" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          {/* Bouncing ball */}
          <circle cx="144" cy="116" r="16" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <path d="M132 94 L144 102 L156 94" fill="none" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="3 3" />
        </svg>
      );

    case 'pjok_lempar_bola':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Anak melempar bola ke depan">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#EFF6FF" />
          <rect x="0" y="106" width="200" height="24" fill="#BBF7D0" />
          <circle cx="64" cy="40" r="12" fill="#FDE68A" />
          <rect x="54" y="54" width="20" height="30" rx="4" fill="#0284C7" />
          <path d="M58 84 V106 M70 84 V106" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <path d="M74 60 L102 44" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          <circle cx="144" cy="36" r="12" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <path d="M108 42 Q122 34 132 36" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="4 3" fill="none" />
        </svg>
      );

    case 'pjok_tangkap_bola':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Anak menangkap bola dengan dua tangan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <circle cx="120" cy="48" r="14" fill="#FDE68A" />
          <rect x="106" y="64" width="28" height="42" rx="4" fill="#0F766E" />
          <path d="M114 106 V136 M126 106 V136" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <path d="M106 74 L86 82 M134 74 L154 82" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          <circle cx="120" cy="84" r="15" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
        </svg>
      );

    case 'pjok_berputar':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Anak melakukan gerakan memutar badan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <circle cx="120" cy="46" r="13" fill="#FDE68A" />
          <rect x="108" y="60" width="24" height="36" rx="4" fill="#0F766E" />
          <path d="M114 96 V130 M126 96 V130" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <path d="M84 72 H156" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          <path d="M72 88 C68 106, 172 106, 168 88" fill="none" stroke="#D97706" strokeWidth="3.5" strokeDasharray="5 4" />
          <polygon points="164,84 176,88 166,94" fill="#D97706" />
        </svg>
      );

    case 'pjok_mendarat_benar':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Mendarat dengan dua kaki dan lutut menekuk">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F0FDF4" />
          <rect x="28" y="102" width="144" height="16" rx="4" fill="#16A34A" />
          <circle cx="100" cy="34" r="12" fill="#FDE68A" />
          <rect x="88" y="48" width="24" height="26" rx="4" fill="#0F766E" />
          {/* Bent knees landing safely */}
          <path d="M94 74 L84 88 L92 102 M106 74 L116 88 L108 102" stroke="#1E293B" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M88 54 L72 64 M112 54 L128 64" stroke="#FDE68A" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'pjok_mendarat_salah':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Mendarat jatuh tengkurap">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <rect x="28" y="102" width="144" height="16" rx="4" fill="#94A3B8" />
          <circle cx="144" cy="90" r="11" fill="#FDE68A" />
          <path d="M64 96 H134" stroke="#DC2626" strokeWidth="12" strokeLinecap="round" />
        </svg>
      );

    case 'pjok_lompat_depan':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Anak melompat ke arah depan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="0" y="128" width="240" height="32" fill="#BBF7D0" />
          <circle cx="96" cy="48" r="12" fill="#FDE68A" />
          <rect x="84" y="62" width="24" height="30" rx="4" fill="#0284C7" />
          <path d="M90 92 L82 114 M102 92 L114 110" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          {/* Forward arrow */}
          <path d="M132 80 H192" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" />
          <polygon points="186,70 204,80 186,90" fill="#0F766E" />
        </svg>
      );

    case 'pjok_dorong_tembok':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Anak mendorong tembok melatih otot bahu">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <rect x="158" y="20" width="54" height="120" fill="#94A3B8" stroke="#64748B" strokeWidth="2.5" />
          <circle cx="102" cy="54" r="13" fill="#FDE68A" />
          <path d="M78 134 L98 68" stroke="#0F766E" strokeWidth="16" strokeLinecap="round" />
          <line x1="104" y1="74" x2="158" y2="74" stroke="#FDE68A" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'pjok_renang_meluncur':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gerakan renang meluncur lurus di air">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M0 92 Q40 82 80 92 T160 92 T240 92 V160 H0 Z" fill="#38BDF8" />
          {/* Straight gliding swimmer */}
          <circle cx="152" cy="76" r="11" fill="#FDE68A" />
          <line x1="62" y1="84" x2="196" y2="84" stroke="#0F766E" strokeWidth="10" strokeLinecap="round" />
          <path d="M168 62 H208" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          <polygon points="204,56 216,62 204,68" fill="#0284C7" />
        </svg>
      );

    case 'pjok_renang_mengambang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gerakan renang mengambang terlentang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M0 86 Q40 76 80 86 T160 86 T240 86 V160 H0 Z" fill="#38BDF8" />
          <circle cx="172" cy="78" r="11" fill="#FDE68A" />
          <line x1="66" y1="84" x2="160" y2="84" stroke="#0F766E" strokeWidth="12" strokeLinecap="round" />
        </svg>
      );

    case 'pjok_belajar_renang':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Anak belajar berenang memakai pelampung">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#EFF6FF" />
          <path d="M0 74 Q40 64 80 74 T160 74 T200 74 V130 H0 Z" fill="#38BDF8" />
          <circle cx="100" cy="52" r="13" fill="#FDE68A" />
          <ellipse cx="100" cy="72" rx="28" ry="10" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
        </svg>
      );

    case 'pjok_baju_renang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Pakaian baju renang anak">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M86 30 L102 30 L106 46 H134 L138 30 L154 30 L160 66 L148 70 L146 126 H126 L120 98 L114 126 H94 L92 70 L80 66 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" />
          <line x1="94" y1="84" x2="146" y2="84" stroke="#38BDF8" strokeWidth="5" />
        </svg>
      );

    case 'pjok_kemoceng':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Kemoceng alat pembersih debu">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <g transform="rotate(-35 120 80)">
            <rect x="44" y="75" width="76" height="10" rx="4" fill="#92400E" />
            <ellipse cx="148" cy="80" rx="38" ry="20" fill="#EF4444" />
            <ellipse cx="154" cy="80" rx="30" ry="14" fill="#FACC15" />
          </g>
        </svg>
      );

    case 'pjok_pel_lantai':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Kain pel untuk mengepel lantai">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <line x1="120" y1="22" x2="120" y2="108" stroke="#0F766E" strokeWidth="7" strokeLinecap="round" />
          <rect x="76" y="106" width="88" height="12" rx="4" fill="#334155" />
          <rect x="70" y="118" width="100" height="18" rx="6" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );

    case 'pjok_pengki':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Pengki alat pengangkat sampah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <line x1="120" y1="24" x2="120" y2="104" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
          <path d="M74 102 H166 L154 134 H86 Z" fill="#16A34A" stroke="#14532D" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );

    case 'pjok_gunting_rumput':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gunting pemotong rumput">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <path d="M114 78 L178 46 L170 64 Z" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <path d="M114 82 L178 114 L170 96 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <line x1="60" y1="54" x2="114" y2="80" stroke="#16A34A" strokeWidth="8" strokeLinecap="round" />
          <line x1="60" y1="106" x2="114" y2="80" stroke="#16A34A" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    default:
      return null;
  }
}

export const SBK_PJOK_SVG_CAPTIONS: Partial<Record<VisualKey, string>> = {
  sbk_lukisan: 'Karya seni rupa dua dimensi di atas kanvas',
  sbk_vas_bunga: 'Karya kerajinan tempat bunga',
  sbk_boneka: 'Karya kerajinan mainan beruang',
  sbk_matahari_lingkaran: 'Lukisan matahari berwarna kuning',
  sbk_jendela_persegi: 'Gambar jendela rumah',
  sbk_gunung_segitiga: 'Lukisan gunung menjulang',
  sbk_pensil_warna: 'Alat untuk menggambar dan mewarnai',
  sbk_penghapus: 'Alat untuk menghapus coretan pensil',
  sbk_patung: 'Karya seni tiga dimensi',
  sbk_awan_biru: 'Gambar awan di langit',
  sbk_warna_merah: 'Contoh warna cerah',
  sbk_kaligrafi: 'Karya seni tulisan indah berbingkai',
  sbk_arca: 'Karya seni patung batu tradisional',
  sbk_origami: 'Karya seni melipat kertas',
  sbk_foto: 'Karya potret gambar nyata',
  sbk_patung_kayu: 'Karya seni pahat berbahan kayu',
  sbk_memuji_karya: 'Menghargai dan memuji hasil karya teman',
  sbk_angklung: 'Alat musik tradisional dari bambu',
  sbk_gitar: 'Alat musik petik berdawai',
  sbk_suling: 'Alat musik tiup tradisional',
  sbk_rebana: 'Alat musik pukul tradisional',
  sbk_seni_musik: 'Notasi nada dan alunan lagu',
  sbk_menyanyi: 'Bernyanyi dengan suara merdu',
  sbk_bunga: 'Gambar tanaman hias berbunga',
  pjok_basket: 'Permainan bola dengan ring tinggi',
  pjok_sepak_bola: 'Permainan bola dan gawang di lapangan hijau',
  pjok_voli: 'Permainan bola melewati net tinggi',
  pjok_lapangan_bulutangkis: 'Lapangan dengan garis ganda dan kok',
  pjok_lapangan_sepakbola: 'Lapangan hijau berukuran besar dengan dua gawang',
  pjok_lapangan_voli: 'Lapangan persegi panjang dengan net di tengah',
  pjok_tenis_meja: 'Permainan bola kecil menggunakan meja dan bet',
  pjok_lompat_jauh: 'Cabang atletik melompat ke bak pasir',
  pjok_lompat_gawang: 'Cabang atletik berlari melewati rintangan gawang',
  pjok_lompat_tinggi: 'Cabang atletik melompati mistar tinggi',
  pjok_push_up: 'Gerakan menumpu dengan kedua tangan di lantai',
  pjok_sit_up: 'Gerakan mengangkat badan dari posisi berbaring',
  pjok_back_up: 'Gerakan melatih otot punggung saat tengkurap',
  pjok_bola: 'Benda bulat untuk kegiatan olahraga',
  pjok_renang_kaki: 'Gerakan kedua kaki di dalam air saat berenang',
  pjok_kotak_sampah: 'Tempat sampah yang diletakkan di depan kelas',
  pjok_engklek: 'Permainan tradisional melompat di atas kotak',
  pjok_berlari: 'Anak sedang berlari',
  pjok_lompat_tali: 'Permainan olahraga menggunakan tali lompat',
  pjok_pantul_bola: 'Memantulkan bola ke lantai',
  pjok_lempar_bola: 'Melempar bola ke depan',
  pjok_tangkap_bola: 'Menangkap bola dengan kedua tangan',
  pjok_berputar: 'Gerakan memutar badan di tempat',
  pjok_mendarat_benar: 'Mendarat dengan kedua kaki dan lutut menekuk',
  pjok_mendarat_salah: 'Jatuh tengkurap saat mendarat',
  pjok_lompat_depan: 'Gerakan melompat ke arah depan',
  pjok_dorong_tembok: 'Gerakan mendorong tembok dengan kedua tangan',
  pjok_renang_meluncur: 'Gerakan tubuh lurus ke depan di permukaan air',
  pjok_renang_mengambang: 'Gerakan mengapung tenang di atas air',
  pjok_belajar_renang: 'Belajar berenang menggunakan pelampung',
  pjok_baju_renang: 'Pakaian khusus untuk berenang',
  pjok_kemoceng: 'Kemoceng — alat pembersih debu',
  pjok_pel_lantai: 'Alat pel untuk membersihkan lantai',
  pjok_pengki: 'Pengki — alat pengangkat sampah',
  pjok_gunting_rumput: 'Alat pemotong rumput taman',
};
