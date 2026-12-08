import type { ReactNode } from 'react';
import type { VisualKey } from '../data/questions';

export function renderIpaIpsSvg(visual: VisualKey, className: string): ReactNode | null {
  switch (visual) {
    // IPA Visuals
    case 'ipa_pantai':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Pantai">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          <circle cx="192" cy="34" r="18" fill="#FBBF24" />
          <path d="M0 90 Q60 80 120 90 T240 90 V130 H0 Z" fill="#0284C7" />
          <path d="M0 108 Q60 98 120 108 T240 108 V160 H0 Z" fill="#38BDF8" />
          <path d="M0 116 Q110 108 240 134 V160 H0 Z" fill="#FDE68A" />
          {/* Coconut tree */}
          <path d="M44 134 Q54 88 46 48" stroke="#92400E" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M46 48 Q22 38 14 54 M46 48 Q26 62 20 72 M46 48 Q72 36 82 50 M46 48 Q70 58 74 70" stroke="#16A34A" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="42" cy="54" r="4.5" fill="#78350F" />
          <circle cx="50" cy="54" r="4.5" fill="#78350F" />
        </svg>
      );

    case 'ipa_sawah':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Sawah Dataran Rendah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          <circle cx="44" cy="34" r="16" fill="#FBBF24" />
          <rect x="0" y="76" width="240" height="84" fill="#86EFAC" />
          {/* Terraced rice paddy plots */}
          <path d="M0 96 H240 M0 118 H240 M0 140 H240" stroke="#15803D" strokeWidth="3" />
          <path d="M70 76 L44 160 M170 76 L196 160" stroke="#15803D" strokeWidth="3" />
          {/* Green rice shoots */}
          {[40, 88, 136, 184].map((x) => (
            <g key={x} stroke="#166534" strokeWidth="2.5" strokeLinecap="round">
              <line x1={x} y1="112" x2={x - 5} y2="100" />
              <line x1={x} y1="112" x2={x} y2="98" />
              <line x1={x} y1="112" x2={x + 5} y2="100" />
            </g>
          ))}
        </svg>
      );

    case 'ipa_gunung':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Gunung">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          <circle cx="196" cy="34" r="16" fill="#FBBF24" />
          <ellipse cx="64" cy="36" rx="22" ry="10" fill="#FFFFFF" />
          <polygon points="10,136 86,38 162,136" fill="#15803D" />
          <polygon points="86,136 160,46 234,136" fill="#16A34A" />
          <polygon points="86,38 66,64 106,64" fill="#DCFCE7" />
          <rect x="0" y="132" width="240" height="28" fill="#22C55E" />
        </svg>
      );

    case 'ipa_perahu_laut':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Perahu di Laut">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          <path d="M0 108 Q40 96 80 108 T160 108 T240 108 V160 H0 Z" fill="#0284C7" />
          {/* Sailboat */}
          <path d="M62 102 H178 L160 124 H80 Z" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
          <rect x="118" y="34" width="5" height="68" fill="#78350F" />
          <polygon points="123,36 172,92 123,92" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <polygon points="118,46 78,92 118,92" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        </svg>
      );

    case 'ipa_pohon_teh':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Kebun Teh di Dataran Tinggi">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#ECFEFF" />
          <polygon points="0,92 70,40 146,92" fill="#94A3B8" opacity="0.45" />
          <polygon points="110,92 180,34 240,92" fill="#64748B" opacity="0.4" />
          {/* Tea hills */}
          <path d="M0 98 Q80 68 160 94 T240 88 V160 H0 Z" fill="#22C55E" />
          <path d="M0 116 Q90 92 180 118 T240 112 V160 H0 Z" fill="#16A34A" />
          <path d="M0 134 Q100 116 200 138 T240 132 V160 H0 Z" fill="#15803D" />
        </svg>
      );

    case 'ipa_kerang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Kerang Pantai">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF9C3" />
          <path d="M62 104 C50 62, 82 32, 120 32 C158 32, 190 62, 178 104 L144 122 H96 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="3" />
          <path d="M120 34 V120 M92 42 L110 120 M148 42 L130 120 M70 66 L100 120 M170 66 L140 120" stroke="#9A3412" strokeWidth="2.5" />
          <rect x="92" y="118" width="56" height="14" rx="6" fill="#EA580C" />
        </svg>
      );

    case 'ipa_pasir_pantai':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Pasir Pantai">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          <path d="M0 86 Q120 74 240 94 V160 H0 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          {/* Sandcastle & bucket */}
          <rect x="78" y="66" width="54" height="44" rx="4" fill="#F59E0B" />
          <rect x="74" y="56" width="14" height="12" fill="#D97706" />
          <rect x="98" y="56" width="14" height="12" fill="#D97706" />
          <rect x="122" y="56" width="14" height="12" fill="#D97706" />
          <path d="M96 110 V88 C96 80 114 80 114 88 V110 Z" fill="#78350F" />
          <circle cx="166" cy="116" r="3" fill="#B45309" />
          <circle cx="52" cy="126" r="3" fill="#B45309" />
          <circle cx="188" cy="132" r="2.5" fill="#B45309" />
        </svg>
      );

    case 'ipa_pelampung':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Pelampung Renang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          <circle cx="120" cy="80" r="46" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          {/* White stripes */}
          <path d="M108 36 H132 L128 56 H112 Z" fill="#FFFFFF" />
          <path d="M108 124 H132 L128 104 H112 Z" fill="#FFFFFF" />
          <path d="M76 68 V92 L96 88 V72 Z" fill="#FFFFFF" />
          <path d="M164 68 V92 L144 88 V72 Z" fill="#FFFFFF" />
          <circle cx="120" cy="80" r="22" fill="#E0F2FE" stroke="#991B1B" strokeWidth="3" />
        </svg>
      );

    case 'ipa_karang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Batu Karang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#ECFEFF" />
          <path d="M0 118 Q60 110 120 118 T240 118 V160 H0 Z" fill="#0284C7" />
          <path d="M52 126 L68 62 L92 78 L118 42 L144 74 L172 56 L188 126 Z" fill="#64748B" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <path d="M84 126 L98 90 L122 100 L146 84 L162 126 Z" fill="#94A3B8" />
        </svg>
      );

    case 'ipa_batu':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Batu Benda Padat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <ellipse cx="120" cy="126" rx="76" ry="12" fill="#CBD5E1" />
          <path d="M58 118 L70 64 L112 44 L166 56 L184 110 L152 124 H84 Z" fill="#64748B" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <path d="M84 82 L114 66 L142 84" stroke="#94A3B8" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'ipa_ikan_laut':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Ikan di Laut">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          <ellipse cx="114" cy="80" rx="52" ry="30" fill="#F97316" stroke="#C2410C" strokeWidth="3" />
          <polygon points="164,80 198,54 198,106" fill="#EA580C" stroke="#C2410C" strokeWidth="2.5" />
          <circle cx="84" cy="74" r="6" fill="#FFFFFF" />
          <circle cx="83" cy="74" r="3" fill="#0F172A" />
          <path d="M108 54 C114 70, 114 90, 108 106" stroke="#FFFFFF" strokeWidth="7" fill="none" />
          <circle cx="48" cy="48" r="5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="38" cy="34" r="4" fill="#FFFFFF" opacity="0.8" />
        </svg>
      );

    case 'ipa_benda_cair_air':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Air Benda Cair">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M78 36 H162 L150 132 H90 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M84 68 Q120 60 156 68 L148 128 H92 Z" fill="#38BDF8" />
          <ellipse cx="120" cy="68" rx="36" ry="6" fill="#7DD3FC" />
        </svg>
      );

    case 'ipa_ban':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Ban Benda Padat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <circle cx="120" cy="80" r="48" fill="#1E293B" stroke="#0F172A" strokeWidth="4" />
          <circle cx="120" cy="80" r="24" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
          <circle cx="120" cy="80" r="7" fill="#334155" />
        </svg>
      );

    case 'ipa_sepatu':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Sepatu Benda Padat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <path d="M52 104 L68 54 L104 60 L122 86 L186 94 C196 96, 198 118, 186 118 H52 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" strokeLinejoin="round" />
          <rect x="48" y="114" width="144" height="12" rx="5" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
          <line x1="106" y1="68" x2="120" y2="68" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <line x1="114" y1="78" x2="128" y2="78" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'ipa_es_batu':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Air Membeku Jadi Es">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#ECFEFF" />
          <rect x="64" y="46" width="52" height="52" rx="8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <rect x="124" y="60" width="52" height="52" rx="8" fill="#7DD3FC" stroke="#0284C7" strokeWidth="3" />
          <path d="M76 58 L92 58 M76 68 L84 68" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <path d="M136 72 L152 72" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'ipa_kulkas_es':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Lemari Es">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="82" y="18" width="76" height="124" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          <line x1="82" y1="62" x2="158" y2="62" stroke="#0284C7" strokeWidth="3" />
          <rect x="142" y="34" width="6" height="16" rx="3" fill="#0F766E" />
          <rect x="142" y="76" width="6" height="28" rx="3" fill="#0F766E" />
          {/* Snowflake icon */}
          <path d="M110 40 H130 M120 30 V50" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'ipa_es_mencair':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Es Mencair">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <circle cx="188" cy="36" r="18" fill="#FBBF24" />
          <ellipse cx="120" cy="122" rx="68" ry="14" fill="#38BDF8" />
          <rect x="90" y="64" width="60" height="54" rx="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <path d="M104 78 L124 78" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'ipa_oli':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Botol Oli Benda Cair">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEFCE8" />
          <path d="M84 44 H140 L154 68 V130 H84 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="3" strokeLinejoin="round" />
          <rect x="92" y="30" width="24" height="14" rx="3" fill="#DC2626" />
          <rect x="98" y="78" width="42" height="32" rx="4" fill="#FFFFFF" />
          <text x="119" y="99" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#78350F">OLI</text>
        </svg>
      );

    case 'ipa_musim_kemarau':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Musim Kemarau Panas">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF3C7" />
          <circle cx="120" cy="54" r="28" fill="#F59E0B" />
          <path d="M120 14 V22 M120 86 V94 M80 54 H88 M152 54 H160 M92 26 L98 32 M142 76 L148 82 M148 26 L142 32 M98 76 L92 82" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <rect x="0" y="114" width="240" height="46" fill="#D97706" />
          <path d="M36 128 L56 140 L44 152 M124 124 L144 138 L130 154 M186 126 L202 142" stroke="#78350F" strokeWidth="3" fill="none" />
        </svg>
      );

    case 'ipa_musim_hujan':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Musim Hujan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E2E8F0" />
          {/* Cloud */}
          <ellipse cx="96" cy="48" rx="36" ry="20" fill="#64748B" />
          <ellipse cx="140" cy="46" rx="34" ry="22" fill="#475569" />
          {/* Raindrops */}
          {[68, 96, 124, 152, 176].map((x) => (
            <line key={x} x1={x} y1="74" x2={x - 10} y2="104" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          ))}
          {/* Umbrella */}
          <path d="M84 124 C84 96, 156 96, 156 124 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M120 124 V146 C120 152, 110 152, 110 146" stroke="#1E293B" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'ipa_tanah_kering':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Tanah Kering Retak">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF3C7" />
          <rect x="0" y="74" width="240" height="86" fill="#B45309" />
          <path d="M24 88 L56 114 L38 148 M84 82 L106 116 L138 102 L124 150 M166 86 L186 122 L216 146" stroke="#451A03" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="188" cy="36" r="20" fill="#F59E0B" />
        </svg>
      );

    case 'ipa_panen_pepaya':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Memetik Buah Pepaya">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="148" y="34" width="16" height="106" fill="#92400E" />
          <path d="M156 38 L120 20 M156 38 L196 24 M156 38 L130 56" stroke="#16A34A" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="142" cy="64" rx="11" ry="18" fill="#F97316" />
          <ellipse cx="170" cy="66" rx="11" ry="18" fill="#22C55E" />
          {/* Child picking papaya */}
          <circle cx="84" cy="66" r="14" fill="#FDE68A" />
          <rect x="70" y="82" width="28" height="40" rx="6" fill="#0F766E" />
          <path d="M98 92 L134 68" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'ipa_tanam_kebun':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Menanam Pohon Pepaya di Tanah Kebun">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="0" y="106" width="240" height="54" fill="#78350F" />
          <rect x="114" y="42" width="12" height="66" fill="#15803D" />
          <circle cx="120" cy="38" r="22" fill="#22C55E" />
          <ellipse cx="120" cy="108" rx="34" ry="10" fill="#451A03" />
        </svg>
      );

    case 'ipa_jalan_aspal':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Jalan Aspal Keras">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E2E8F0" />
          <polygon points="40,150 96,42 144,42 200,150" fill="#334155" />
          <line x1="120" y1="54" x2="120" y2="82" stroke="#FACC15" strokeWidth="5" strokeDasharray="10 8" />
          <line x1="120" y1="98" x2="120" y2="140" stroke="#FACC15" strokeWidth="6" strokeDasharray="12 10" />
        </svg>
      );

    case 'ipa_dalam_kamar':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Di Dalam Kamar Tidur">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <rect x="34" y="88" width="172" height="44" rx="6" fill="#94A3B8" />
          <rect x="44" y="72" width="46" height="22" rx="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <rect x="92" y="80" width="108" height="32" rx="4" fill="#38BDF8" />
        </svg>
      );

    case 'ipa_buah_pepaya':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Buah Pepaya Matang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <ellipse cx="96" cy="84" rx="34" ry="48" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
          <ellipse cx="160" cy="88" rx="28" ry="40" fill="#FB923C" stroke="#9A3412" strokeWidth="3" />
          <ellipse cx="160" cy="88" rx="14" ry="24" fill="#FDE047" />
          <circle cx="156" cy="80" r="2.5" fill="#1E293B" />
          <circle cx="164" cy="88" r="2.5" fill="#1E293B" />
          <circle cx="158" cy="96" r="2.5" fill="#1E293B" />
        </svg>
      );

    case 'ipa_kuda':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Kuda Berkaki Empat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="0" y="128" width="240" height="32" fill="#BBF7D0" />
          {/* Body */}
          <ellipse cx="118" cy="82" rx="44" ry="24" fill="#92400E" />
          {/* Neck & Head */}
          <path d="M148 76 L170 40 L194 48 L186 64 L164 62 L156 84 Z" fill="#92400E" />
          {/* Mane & Tail */}
          <path d="M76 76 Q54 88 58 112" stroke="#451A03" strokeWidth="7" fill="none" strokeLinecap="round" />
          {/* 4 Legs */}
          <line x1="88" y1="98" x2="84" y2="132" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
          <line x1="104" y1="98" x2="104" y2="132" stroke="#92400E" strokeWidth="8" strokeLinecap="round" />
          <line x1="136" y1="98" x2="136" y2="132" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
          <line x1="150" y1="98" x2="154" y2="132" stroke="#92400E" strokeWidth="8" strokeLinecap="round" />
          <circle cx="176" cy="48" r="3" fill="#FFFFFF" />
        </svg>
      );

    case 'ipa_burung':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Burung Berkaki Dua">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <line x1="40" y1="122" x2="200" y2="122" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="118" cy="76" rx="34" ry="24" fill="#0284C7" />
          <circle cx="144" cy="58" r="16" fill="#0284C7" />
          <polygon points="158,56 174,60 158,64" fill="#F59E0B" />
          <circle cx="148" cy="54" r="3" fill="#FFFFFF" />
          <ellipse cx="112" cy="78" rx="20" ry="12" fill="#38BDF8" />
          {/* 2 Legs */}
          <line x1="110" y1="98" x2="106" y2="122" stroke="#D97706" strokeWidth="4" />
          <line x1="126" y1="98" x2="130" y2="122" stroke="#D97706" strokeWidth="4" />
        </svg>
      );

    case 'ipa_organ_usus':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Organ Pencernaan Usus">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <path d="M120 22 V44 C100 48, 92 66, 114 74 C138 80, 148 60, 126 48" stroke="#F97316" strokeWidth="14" fill="none" strokeLinecap="round" />
          {/* Intestine coils */}
          <path d="M84 88 H156 M84 104 H156 M84 120 H156 M84 88 C74 88, 74 104, 84 104 M156 104 C166 104, 166 120, 156 120 M120 120 V138" stroke="#FB7185" strokeWidth="12" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'ipa_vitamin_a_wortel':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Wortel Vitamin A untuk Mata">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFF7ED" />
          {/* Eye */}
          <path d="M36 74 Q78 44 120 74 Q78 104 36 74 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <circle cx="78" cy="74" r="14" fill="#0F766E" />
          <circle cx="78" cy="74" r="6" fill="#0F172A" />
          {/* Carrot */}
          <polygon points="154,128 176,46 198,128" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" transform="rotate(24 176 86)" />
          <path d="M188 46 L186 24 M194 48 L206 30" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'ipa_gosok_gigi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Menggosok Gigi">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          {/* Clean white tooth */}
          <path d="M78 46 C78 30, 108 30, 114 42 C120 30, 150 30, 150 46 C150 74, 144 122, 130 122 C120 122, 120 94, 114 94 C108 94, 108 122, 98 122 C84 122, 78 74, 78 46 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
          {/* Toothbrush */}
          <rect x="116" y="76" width="84" height="10" rx="5" fill="#0284C7" />
          <rect x="116" y="62" width="28" height="14" rx="3" fill="#BAE6FD" />
        </svg>
      );

    case 'ipa_matahari':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Matahari">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEFCE8" />
          <circle cx="120" cy="80" r="36" fill="#FACC15" stroke="#EA580C" strokeWidth="3" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="120"
              y1="26"
              x2="120"
              y2="14"
              stroke="#F59E0B"
              strokeWidth="5"
              strokeLinecap="round"
              transform={`rotate(${deg} 120 80)`}
            />
          ))}
        </svg>
      );

    case 'ipa_bumi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Planet Bumi">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#0F172A" />
          <circle cx="120" cy="80" r="46" fill="#0284C7" stroke="#38BDF8" strokeWidth="3" />
          <path d="M90 56 Q116 46 126 70 Q108 92 86 84 Z" fill="#22C55E" />
          <path d="M132 82 Q154 78 156 104 Q134 118 124 98 Z" fill="#16A34A" />
        </svg>
      );

    case 'ipa_pelangi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Pelangi Setelah Hujan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          <path d="M36 124 A84 84 0 0 1 204 124" stroke="#EF4444" strokeWidth="10" fill="none" />
          <path d="M46 124 A74 74 0 0 1 194 124" stroke="#F59E0B" strokeWidth="10" fill="none" />
          <path d="M56 124 A64 64 0 0 1 184 124" stroke="#FACC15" strokeWidth="10" fill="none" />
          <path d="M66 124 A54 54 0 0 1 174 124" stroke="#22C55E" strokeWidth="10" fill="none" />
          <path d="M76 124 A44 44 0 0 1 164 124" stroke="#3B82F6" strokeWidth="10" fill="none" />
          <ellipse cx="48" cy="124" rx="24" ry="12" fill="#FFFFFF" />
          <ellipse cx="192" cy="124" rx="24" ry="12" fill="#FFFFFF" />
        </svg>
      );

    case 'ipa_lebah':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Lebah Penghasil Madu">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEFCE8" />
          <ellipse cx="108" cy="54" rx="16" ry="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <ellipse cx="132" cy="54" rx="16" ry="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <ellipse cx="120" cy="88" rx="42" ry="26" fill="#FACC15" stroke="#1E293B" strokeWidth="3" />
          <path d="M104 65 V111 M124 63 V113 M144 69 V107" stroke="#1E293B" strokeWidth="7" />
          <circle cx="88" cy="84" r="4" fill="#1E293B" />
        </svg>
      );

    // IPS Visuals
    case 'ips_keluarga_inti':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Keluarga Inti: Ayah, Ibu, dan Anak">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          {/* Father */}
          <circle cx="68" cy="48" r="14" fill="#FDE68A" />
          <rect x="52" y="64" width="32" height="52" rx="6" fill="#0F766E" />
          <path d="M60 116 V132 M76 116 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          {/* Mother */}
          <circle cx="172" cy="50" r="14" fill="#FDE68A" />
          <rect x="156" y="66" width="32" height="50" rx="6" fill="#DB2777" />
          <path d="M164 116 V132 M180 116 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          {/* Child */}
          <circle cx="120" cy="72" r="12" fill="#FDE68A" />
          <rect x="108" y="86" width="24" height="32" rx="5" fill="#0284C7" />
          <path d="M114 118 V132 M126 118 V132" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'ips_nenek':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Nenek Berkacamata">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <circle cx="120" cy="30" r="14" fill="#CBD5E1" />
          <circle cx="120" cy="64" r="28" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
          <path d="M92 58 C92 34, 148 34, 148 58 Z" fill="#E2E8F0" />
          {/* Glasses */}
          <circle cx="109" cy="64" r="7" fill="none" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="131" cy="64" r="7" fill="none" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="116" y1="64" x2="124" y2="64" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M112 78 Q120 84 128 78" stroke="#92400E" strokeWidth="2.5" fill="none" />
          <path d="M84 146 C84 104, 156 104, 156 146 Z" fill="#A855F7" />
        </svg>
      );

    case 'ips_anak_sekolah':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Anak Sekolah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          <circle cx="120" cy="48" r="16" fill="#FDE68A" />
          <path d="M104 42 C104 28, 136 28, 136 42 Z" fill="#1E293B" />
          <rect x="102" y="66" width="36" height="32" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="102" y="96" width="36" height="22" fill="#DC2626" />
          <path d="M112 118 V132 M128 118 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'ips_rumah':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Rumah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <polygon points="50,74 120,24 190,74" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" strokeLinejoin="round" />
          <rect x="64" y="74" width="112" height="62" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
          <rect x="106" y="96" width="28" height="40" rx="3" fill="#92400E" />
          <rect x="76" y="88" width="20" height="20" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <rect x="144" y="88" width="20" height="20" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );

    case 'ips_ruang_tamu':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Ruang Tamu">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="0" y="120" width="240" height="40" fill="#FDE68A" />
          {/* Sofa */}
          <rect x="52" y="64" width="136" height="46" rx="10" fill="#0F766E" />
          <rect x="44" y="84" width="18" height="36" rx="6" fill="#115E59" />
          <rect x="178" y="84" width="18" height="36" rx="6" fill="#115E59" />
          <rect x="62" y="94" width="116" height="24" rx="4" fill="#14B8A6" />
          {/* Coffee table */}
          <rect x="86" y="122" width="68" height="12" rx="4" fill="#92400E" />
        </svg>
      );

    case 'ips_kamar_tidur':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Kamar Tidur">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="34" y="64" width="14" height="72" rx="4" fill="#78350F" />
          <rect x="192" y="82" width="14" height="54" rx="4" fill="#78350F" />
          <rect x="48" y="92" width="144" height="32" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <rect x="52" y="76" width="38" height="18" rx="6" fill="#BAE6FD" />
          <rect x="92" y="92" width="100" height="32" rx="4" fill="#0284C7" />
        </svg>
      );

    case 'ips_dapur':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Dapur">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFF7ED" />
          <rect x="36" y="88" width="168" height="52" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          {/* Stove & pot */}
          <rect x="64" y="80" width="54" height="8" rx="2" fill="#334155" />
          <rect x="74" y="54" width="34" height="26" rx="4" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <rect x="148" y="24" width="44" height="34" rx="4" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
        </svg>
      );

    case 'ips_kamar_mandi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Kamar Mandi">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#ECFEFF" />
          {/* Bathtub */}
          <path d="M52 84 H188 L174 128 H66 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="46" y="76" width="148" height="12" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          {/* Shower pipe */}
          <path d="M64 76 V34 H92" stroke="#64748B" strokeWidth="5" fill="none" strokeLinecap="round" />
          <line x1="88" y1="42" x2="84" y2="58" stroke="#38BDF8" strokeWidth="3" strokeDasharray="4 4" />
          <line x1="98" y1="42" x2="100" y2="58" stroke="#38BDF8" strokeWidth="3" strokeDasharray="4 4" />
        </svg>
      );

    case 'ips_memasak':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Memasak di Dapur">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <ellipse cx="110" cy="98" rx="48" ry="18" fill="#334155" />
          <rect x="156" y="92" width="42" height="10" rx="5" fill="#78350F" />
          {/* Sunny side up egg / veggies inside pan */}
          <circle cx="102" cy="96" r="12" fill="#FFFFFF" />
          <circle cx="102" cy="96" r="6" fill="#FACC15" />
          <circle cx="128" cy="96" r="7" fill="#22C55E" />
          {/* Steam */}
          <path d="M92 68 Q84 54 94 40 M120 64 Q112 50 122 36" stroke="#94A3B8" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'ips_suasana_desa':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Suasana Desa">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          <polygon points="0,104 64,44 134,104" fill="#15803D" />
          <polygon points="104,104 176,38 240,104" fill="#16A34A" />
          <rect x="0" y="100" width="240" height="60" fill="#86EFAC" />
          {/* Small village house */}
          <polygon points="100,98 126,76 152,98" fill="#B45309" />
          <rect x="106" y="98" width="40" height="28" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
          <circle cx="52" cy="86" r="16" fill="#16A34A" />
          <rect x="49" y="100" width="6" height="22" fill="#78350F" />
        </svg>
      );

    case 'ips_suasana_kota':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Suasana Kota">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          <rect x="30" y="42" width="38" height="88" fill="#64748B" />
          <rect x="76" y="24" width="44" height="106" fill="#0284C7" />
          <rect x="128" y="48" width="38" height="82" fill="#475569" />
          <rect x="174" y="34" width="38" height="96" fill="#0F766E" />
          {/* Windows */}
          {[86, 100].map((x) =>
            [36, 54, 72, 90].map((y) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="10" height="10" fill="#FEF08A" />
            ))
          )}
          <rect x="0" y="126" width="240" height="34" fill="#334155" />
          <line x1="20" y1="142" x2="60" y2="142" stroke="#FACC15" strokeWidth="4" />
          <line x1="100" y1="142" x2="140" y2="142" stroke="#FACC15" strokeWidth="4" />
          <line x1="180" y1="142" x2="220" y2="142" stroke="#FACC15" strokeWidth="4" />
        </svg>
      );

    case 'ips_dokter':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Profesi Dokter">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <circle cx="120" cy="48" r="18" fill="#FDE68A" />
          <path d="M84 140 C84 82, 156 82, 156 140 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
          {/* Red medical cross */}
          <rect x="134" y="96" width="12" height="4" fill="#DC2626" />
          <rect x="138" y="92" width="4" height="12" fill="#DC2626" />
          {/* Stethoscope */}
          <path d="M104 72 C104 102, 136 102, 136 72" stroke="#334155" strokeWidth="4" fill="none" />
        </svg>
      );

    case 'ips_sungai':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Sungai Mengalir">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#DCFCE7" />
          <path d="M96 0 C68 48, 168 92, 108 160 H164 C208 92, 108 48, 132 0 Z" fill="#0284C7" />
          <circle cx="48" cy="54" r="18" fill="#16A34A" />
          <circle cx="196" cy="96" r="20" fill="#15803D" />
        </svg>
      );

    case 'ips_wayang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Kesenian Wayang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {/* Wayang shadow puppet silhouette */}
          <rect x="117" y="114" width="6" height="36" fill="#78350F" />
          <path d="M98 42 Q120 18 136 42 L130 62 H102 Z" fill="#D97706" stroke="#78350F" strokeWidth="2" />
          <path d="M94 64 H146 L138 118 H102 Z" fill="#1E293B" stroke="#D97706" strokeWidth="2.5" />
          <path d="M94 74 L68 108 M146 74 L172 108" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'ips_reog':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Kesenian Reog">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          {/* Peacock feather fan crown */}
          <path d="M44 96 A76 76 0 0 1 196 96 Z" fill="#0F766E" stroke="#D97706" strokeWidth="3" />
          {[68, 92, 120, 148, 172].map((x, idx) => (
            <circle key={x} cx={x} cy={idx === 2 ? 36 : 48} r="7" fill="#FACC15" stroke="#1E293B" strokeWidth="1.5" />
          ))}
          {/* Lion barong mask */}
          <circle cx="120" cy="96" r="28" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
          <circle cx="109" cy="90" r="5" fill="#FFFFFF" />
          <circle cx="131" cy="90" r="5" fill="#FFFFFF" />
          <rect x="108" y="104" width="24" height="8" rx="3" fill="#FEF08A" />
        </svg>
      );

    case 'ips_indonesia_map':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Peta Negara Indonesia">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          {/* Stylized archipelago islands: Sumatra, Jawa, Kalimantan, Sulawesi, Papua */}
          <path d="M22 46 L52 78 L42 88 L16 58 Z" fill="#16A34A" />
          <path d="M52 96 L96 104 L92 114 L48 106 Z" fill="#15803D" />
          <path d="M84 44 L116 42 L118 76 L88 78 Z" fill="#22C55E" />
          <path d="M132 54 L152 52 L144 84 L128 80 Z" fill="#16A34A" />
          <path d="M174 66 L218 76 L212 96 L174 86 Z" fill="#15803D" />
          <text x="120" y="142" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0F766E">
            INDONESIA
          </text>
        </svg>
      );

    case 'ips_bendera_indonesia':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Bendera Merah Putih Indonesia">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="48" y="20" width="8" height="124" rx="3" fill="#475569" />
          <rect x="56" y="26" width="132" height="36" fill="#DC2626" />
          <rect x="56" y="62" width="132" height="36" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        </svg>
      );

    case 'ips_terminal':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Terminal Bus">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <rect x="26" y="34" width="188" height="22" rx="4" fill="#0F766E" />
          <text x="120" y="49" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFFFFF">TERMINAL BUS</text>
          {/* Bus */}
          <rect x="52" y="68" width="136" height="54" rx="10" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
          <rect x="64" y="78" width="32" height="20" rx="3" fill="#BAE6FD" />
          <rect x="104" y="78" width="32" height="20" rx="3" fill="#BAE6FD" />
          <rect x="144" y="78" width="32" height="20" rx="3" fill="#BAE6FD" />
          <circle cx="84" cy="124" r="12" fill="#1E293B" />
          <circle cx="156" cy="124" r="12" fill="#1E293B" />
        </svg>
      );

    case 'ips_pilot':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Pilot Mengendalikan Pesawat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          <ellipse cx="120" cy="86" rx="72" ry="18" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <polygon points="104,76 142,36 154,36 132,76" fill="#0284C7" />
          <polygon points="56,78 44,54 64,54 76,78" fill="#DC2626" />
          {[96, 114, 132, 150].map((x) => (
            <circle key={x} cx={x} cy="84" r="4" fill="#38BDF8" />
          ))}
        </svg>
      );

    default:
      return null;
  }
}

export const IPA_IPS_SVG_CAPTIONS: Partial<Record<VisualKey, string>> = {
  ipa_pantai: 'Pantai — wilayah daratan yang berbatasan langsung dengan laut',
  ipa_sawah: 'Sawah di dataran rendah',
  ipa_gunung: 'Gunung — permukaan bumi yang menjulang tinggi',
  ipa_perahu_laut: 'Perahu banyak dijumpai di laut',
  ipa_pohon_teh: 'Kebun teh tumbuh subur di dataran tinggi yang sejuk',
  ipa_kerang: 'Kerang — benda yang sering dijumpai di pantai',
  ipa_pasir_pantai: 'Pasir banyak dijumpai di pantai',
  ipa_pelampung: 'Pelampung membantu menjaga keselamatan saat berenang',
  ipa_karang: 'Batu karang di tepi laut',
  ipa_batu: 'Batu termasuk benda padat',
  ipa_ikan_laut: 'Ikan hidup di laut',
  ipa_benda_cair_air: 'Air termasuk benda cair',
  ipa_ban: 'Ban termasuk benda padat',
  ipa_sepatu: 'Sepatu termasuk benda padat',
  ipa_es_batu: 'Air jika didinginkan akan membeku menjadi es',
  ipa_kulkas_es: 'Lemari es membekukan air menjadi es',
  ipa_es_mencair: 'Es batu dapat mencair jika terkena panas',
  ipa_oli: 'Oli merupakan benda cair',
  ipa_musim_kemarau: 'Musim kemarau ditandai udara panas dan sinar matahari terik',
  ipa_musim_hujan: 'Musim hujan ditandai turunnya air hujan dari awan',
  ipa_tanah_kering: 'Tanah kering retak-retak ciri musim kemarau',
  ipa_panen_pepaya: 'Memetik buah pepaya yang sudah masak',
  ipa_tanam_kebun: 'Menanam pohon pepaya di tanah kebun yang subur',
  ipa_jalan_aspal: 'Jalan aspal bukan tempat menanam pohon',
  ipa_dalam_kamar: 'Dalam kamar tidur bukan tempat menanam pohon',
  ipa_buah_pepaya: 'Buah pepaya yang matang rasanya manis',
  ipa_kuda: 'Kuda memiliki 4 kaki',
  ipa_burung: 'Burung memiliki 2 kaki',
  ipa_organ_usus: 'Usus berfungsi mencerna makanan di dalam tubuh',
  ipa_vitamin_a_wortel: 'Makanan bervitamin A seperti wortel baik untuk kesehatan mata',
  ipa_gosok_gigi: 'Menggosok gigi dua kali sehari menjaga gigi tetap sehat',
  ipa_matahari: 'Matahari memancarkan cahaya dan panas pada siang hari',
  ipa_bumi: 'Bumi tempat tinggal makhluk hidup',
  ipa_pelangi: 'Pelangi sering muncul setelah hujan reda',
  ipa_lebah: 'Lebah menghasilkan madu',
  ips_keluarga_inti: 'Keluarga inti terdiri dari Ayah, Ibu, dan Anak',
  ips_nenek: 'Nenek adalah salah satu anggota keluarga',
  ips_anak_sekolah: 'Anak adalah keturunan Ayah dan Ibu',
  ips_rumah: 'Rumah sebagai tempat tinggal keluarga',
  ips_ruang_tamu: 'Ruang tamu digunakan untuk menerima tamu',
  ips_kamar_tidur: 'Kamar tidur digunakan untuk beristirahat',
  ips_dapur: 'Dapur digunakan untuk memasak makanan',
  ips_kamar_mandi: 'Kamar mandi digunakan untuk membersihkan diri',
  ips_memasak: 'Kegiatan memasak di dapur',
  ips_suasana_desa: 'Suasana pedesaan yang asri dan tenang',
  ips_suasana_kota: 'Suasana perkotaan dengan banyak gedung dan jalan raya',
  ips_dokter: 'Dokter bekerja memeriksa pasien di rumah sakit',
  ips_sungai: 'Sungai adalah aliran air tawar di daratan',
  ips_wayang: 'Wayang merupakan kesenian tradisional Indonesia',
  ips_reog: 'Reog merupakan kesenian tradisional Jawa Timur',
  ips_indonesia_map: 'Kita tinggal di negara Indonesia',
  ips_bendera_indonesia: 'Bendera Indonesia berwarna Merah dan Putih',
  ips_terminal: 'Terminal adalah tempat pemberhentian bus umum',
  ips_pilot: 'Pilot adalah profesi yang mengendalikan pesawat terbang',
};
