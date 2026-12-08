import { useState } from 'react';
import { GENERATED_IMAGES, VisualKey } from '../data/questions';
import { INDONESIA_SVG_CAPTIONS, renderIndonesiaSvg } from './IndonesiaIllustrations';
import { INGRIS_BINA_JAWA_SVG_CAPTIONS, renderInggrisBinaJawaSvg } from './InggrisBinaJawaIllustrations';
import { IPA_IPS_SVG_CAPTIONS, renderIpaIpsSvg } from './IpaIpsIllustrations';
import { MATH_SVG_CAPTIONS, renderMathSvg } from './MathIllustrations';
import { MENJAHIT_SVG_CAPTIONS, renderMenjahitSvg } from './MenjahitIllustrations';
import { SBK_PJOK_SVG_CAPTIONS, renderSbkPjokSvg } from './SbkPjokIllustrations';

interface QuestionVisualProps {
  visual?: VisualKey;
  arabic?: string;
  arabicCaption?: string;
  customImageDataUrl?: string;
  compact?: boolean;
}

export function BespokeSvgIllustration({
  visual,
  className = 'w-52 h-36 mx-auto',
}: {
  visual: VisualKey;
  className?: string;
}) {
  const mathSvg = renderMathSvg(visual, className);
  if (mathSvg) return <>{mathSvg}</>;

  const indonesiaSvg = renderIndonesiaSvg(visual, className);
  if (indonesiaSvg) return <>{indonesiaSvg}</>;

  const ipaIpsSvg = renderIpaIpsSvg(visual, className);
  if (ipaIpsSvg) return <>{ipaIpsSvg}</>;

  const inggrisBinaJawaSvg = renderInggrisBinaJawaSvg(visual, className);
  if (inggrisBinaJawaSvg) return <>{inggrisBinaJawaSvg}</>;

  const sbkPjokSvg = renderSbkPjokSvg(visual, className);
  if (sbkPjokSvg) return <>{sbkPjokSvg}</>;

  const menjahitSvg = renderMenjahitSvg(visual, className);
  if (menjahitSvg) return <>{menjahitSvg}</>;

  switch (visual) {
    case 'masjid':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Masjid">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          <rect x="38" y="54" width="18" height="78" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M35 54 L47 36 L59 54 Z" fill="#0F766E" />
          <circle cx="47" cy="31" r="3.5" fill="#D97706" />
          <rect x="184" y="54" width="18" height="78" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M181 54 L193 36 L205 54 Z" fill="#0F766E" />
          <circle cx="193" cy="31" r="3.5" fill="#D97706" />
          <path d="M74 74 C74 36, 166 36, 166 74 Z" fill="#0F766E" />
          <path d="M120 22 V36" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <circle cx="120" cy="19" r="5" fill="#D97706" />
          <rect x="62" y="74" width="116" height="58" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M104 132 V100 C104 88, 136 88, 136 100 V132 Z" fill="#0F766E" />
          <path d="M74 114 V98 C74 92, 90 92, 90 98 V114 Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" />
          <path d="M150 114 V98 C150 92, 166 92, 166 98 V114 Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" />
        </svg>
      );

    case 'pura':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Pura Hindu">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="20" y="134" width="200" height="8" rx="4" fill="#CBD5E1" />
          {/* Candi Bentar split gate */}
          <path d="M58 134 L72 48 L96 48 L96 134 Z" fill="#92400E" stroke="#78350F" strokeWidth="2" />
          <path d="M182 134 L168 48 L144 48 L144 134 Z" fill="#92400E" stroke="#78350F" strokeWidth="2" />
          {/* Tiered Meru roof in center background */}
          <path d="M102 134 V72 H138 V134 Z" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
          <path d="M96 72 L120 52 L144 72 Z" fill="#1E293B" />
          <path d="M101 56 L120 38 L139 56 Z" fill="#1E293B" />
          <path d="M106 42 L120 26 L134 42 Z" fill="#1E293B" />
          <line x1="120" y1="18" x2="120" y2="26" stroke="#D97706" strokeWidth="3" />
        </svg>
      );

    case 'vihara':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Vihara Budha">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <rect x="24" y="134" width="192" height="8" rx="4" fill="#CBD5E1" />
          <rect x="64" y="78" width="112" height="56" fill="#FFFFFF" stroke="#B91C1C" strokeWidth="2.5" />
          {/* Curved pagoda roof */}
          <path d="M44 78 Q120 48 196 78 L180 84 Q120 62 60 84 Z" fill="#B91C1C" />
          <path d="M68 54 Q120 28 172 54 L160 60 Q120 40 80 60 Z" fill="#DC2626" />
          <circle cx="120" cy="24" r="6" fill="#D97706" />
          <rect x="106" y="96" width="28" height="38" rx="4" fill="#D97706" />
        </svg>
      );

    case 'songkok':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Songkok">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <ellipse cx="120" cy="122" rx="74" ry="12" fill="#E2E8F0" />
          <path d="M58 58 C58 46, 182 46, 182 58 L186 112 C186 122, 54 122, 54 112 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <ellipse cx="120" cy="54" rx="60" ry="10" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
        </svg>
      );

    case 'sajadah':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Sajadah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          {[80, 96, 112, 128, 144, 160].map((x) => (
            <g key={x}>
              <line x1={x} y1="14" x2={x} y2="24" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
              <line x1={x} y1="136" x2={x} y2="146" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          <rect x="72" y="24" width="96" height="112" rx="5" fill="#0F766E" stroke="#115E59" strokeWidth="2.5" />
          <rect x="82" y="34" width="76" height="92" rx="3" fill="#CCFBF1" stroke="#D97706" strokeWidth="2" />
          <path d="M92 118 V70 C92 50, 120 42, 120 42 C120 42, 148 50, 148 70 V118 Z" fill="#0D9488" />
        </svg>
      );

    case 'mukena':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Mukena">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <path d="M78 112 L70 144 H170 L162 112 Z" fill="#E2E8F0" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M120 24 C90 24, 72 56, 62 116 C86 126, 154 126, 178 116 C168 56, 150 24, 120 24 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <ellipse cx="120" cy="54" rx="17" ry="20" fill="#FEF3C7" stroke="#0F766E" strokeWidth="2.5" />
        </svg>
      );

    case 'quran':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Al-Qur'an">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <path d="M84 110 L156 142 M156 110 L84 142" stroke="#92400E" strokeWidth="8" strokeLinecap="round" />
          <path d="M46 42 L120 56 L194 42 V108 L120 122 L46 108 Z" fill="#0F766E" stroke="#115E59" strokeWidth="2.5" />
          <path d="M54 46 L117 58 V114 L54 102 Z" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <path d="M186 46 L123 58 V114 L186 102 Z" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
        </svg>
      );

    case 'suku_papua':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Adat Papua">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEFCE8" />
          {/* Feather crown */}
          <path d="M90 48 L76 20 M105 42 L100 14 M120 40 L120 12 M135 42 L140 14 M150 48 L164 20" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <rect x="86" y="42" width="68" height="12" rx="4" fill="#B45309" />
          <circle cx="120" cy="68" r="20" fill="#78350F" />
          <circle cx="113" cy="66" r="2.5" fill="#FFFFFF" />
          <circle cx="127" cy="66" r="2.5" fill="#FFFFFF" />
          <path d="M112 76 Q120 82 128 76" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Grass skirt & Tifa drum */}
          <path d="M96 90 H144 L154 134 H86 Z" fill="#CA8A04" stroke="#713F12" strokeWidth="2" />
          <rect x="160" y="76" width="22" height="52" rx="4" fill="#78350F" stroke="#451A03" strokeWidth="2" />
        </svg>
      );

    case 'suku_bali':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Adat Bali">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {/* Udeng headband */}
          <path d="M94 48 Q120 26 146 48 L142 58 H98 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <circle cx="120" cy="68" r="19" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
          {/* White beskap & gold sash */}
          <rect x="92" y="88" width="56" height="44" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="92" y="114" width="56" height="24" fill="#CA8A04" />
          {/* Frangipani flower */}
          <circle cx="146" cy="52" r="5" fill="#FBBF24" />
        </svg>
      );

    case 'suku_sunda':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Adat Sunda">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <path d="M96 48 C96 32, 144 32, 144 48 Z" fill="#1E293B" />
          <circle cx="120" cy="66" r="19" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
          <rect x="92" y="86" width="56" height="50" rx="6" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M92 114 H148 V136 H92 Z" fill="#0F766E" />
        </svg>
      );

    case 'nelayan':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Nelayan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          {/* Sea waves */}
          <path d="M0 112 Q40 100 80 112 T160 112 T240 112 V160 H0 Z" fill="#0284C7" />
          {/* Boat */}
          <path d="M46 106 H194 L172 126 H68 Z" fill="#92400E" />
          {/* Fisherman */}
          <path d="M100 54 L120 40 L140 54 Z" fill="#D97706" />
          <circle cx="120" cy="66" r="12" fill="#FDE68A" />
          <rect x="108" y="78" width="24" height="28" rx="4" fill="#0F766E" />
          {/* Fishing net */}
          <path d="M132 84 L184 98 L168 118 Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" />
        </svg>
      );

    case 'guru':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Profesi Guru">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          {/* Blackboard */}
          <rect x="30" y="20" width="180" height="78" rx="6" fill="#0F766E" stroke="#92400E" strokeWidth="4" />
          <line x1="48" y1="42" x2="112" y2="42" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="48" y1="56" x2="96" y2="56" stroke="#CCFBF1" strokeWidth="3" strokeLinecap="round" />
          {/* Teacher */}
          <circle cx="164" cy="72" r="14" fill="#FDE68A" />
          <path d="M142 138 C142 104, 186 104, 186 138 Z" fill="#0284C7" />
          <line x1="146" y1="104" x2="108" y2="66" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'gudeg_jogja':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Gudeg Yogyakarta">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <ellipse cx="120" cy="126" rx="72" ry="12" fill="#E2E8F0" />
          {/* Clay pot kendil */}
          <path d="M74 68 C66 96, 80 124, 120 124 C160 124, 174 96, 166 68 Z" fill="#9A3412" stroke="#7C2D12" strokeWidth="2.5" />
          <ellipse cx="120" cy="68" rx="46" ry="12" fill="#7C2D12" />
          <ellipse cx="120" cy="68" rx="38" ry="8" fill="#B45309" />
          {/* Egg & tempe inside */}
          <ellipse cx="106" cy="68" rx="9" ry="6" fill="#FEF3C7" />
          <ellipse cx="132" cy="68" rx="10" ry="6" fill="#78350F" />
        </svg>
      );

    case 'olahraga_pagi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Olahraga Pagi">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <circle cx="192" cy="34" r="18" fill="#FBBF24" />
          <rect x="0" y="124" width="240" height="36" fill="#BBF7D0" />
          {/* Running child */}
          <circle cx="116" cy="48" r="13" fill="#FDE68A" />
          <path d="M104 62 L126 62 L130 96 H102 Z" fill="#0F766E" />
          <path d="M104 68 L82 82 M126 68 L148 56" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" />
          <path d="M108 96 L90 124 M124 96 L144 118" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'hutan_banjir':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Hutan Gundul dan Banjir">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F1F5F9" />
          {/* Tree stumps */}
          <rect x="44" y="84" width="24" height="24" fill="#78350F" />
          <ellipse cx="56" cy="84" rx="12" ry="5" fill="#FDE68A" />
          <rect x="164" y="86" width="24" height="22" fill="#78350F" />
          <ellipse cx="176" cy="86" rx="12" ry="5" fill="#FDE68A" />
          {/* Muddy flood water */}
          <path d="M0 110 Q40 100 80 110 T160 110 T240 110 V160 H0 Z" fill="#0284C7" />
          <path d="M0 126 Q50 118 100 126 T200 126 T240 126 V160 H0 Z" fill="#0369A1" />
        </svg>
      );

    case 'pulau_jawa':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Peta Pulau Jawa">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          {/* Stylized silhouette of Java Island */}
          <path
            d="M28 72 L52 64 L88 74 L124 66 L158 76 L198 78 L214 90 L194 98 L142 94 L92 92 L46 88 L26 84 Z"
            fill="#16A34A"
            stroke="#14532D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="118" cy="80" r="6" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );

    case 'lampu_merah':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Lampu Lalu Lintas Merah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <rect x="114" y="114" width="12" height="36" fill="#475569" />
          <rect x="94" y="18" width="52" height="104" rx="12" fill="#1E293B" />
          <circle cx="120" cy="40" r="14" fill="#EF4444" stroke="#FCA5A5" strokeWidth="3" />
          <circle cx="120" cy="70" r="12" fill="#475569" />
          <circle cx="120" cy="100" r="12" fill="#475569" />
        </svg>
      );

    case 'lampu_hijau':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Lampu Lalu Lintas Hijau">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <rect x="114" y="114" width="12" height="36" fill="#475569" />
          <rect x="94" y="18" width="52" height="104" rx="12" fill="#1E293B" />
          <circle cx="120" cy="40" r="12" fill="#475569" />
          <circle cx="120" cy="70" r="12" fill="#475569" />
          <circle cx="120" cy="100" r="14" fill="#22C55E" stroke="#86EFAC" strokeWidth="3" />
        </svg>
      );

    case 'helm_berkendara':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Helm Berkendara">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <path d="M62 96 C62 42, 178 42, 178 96 L166 122 H74 Z" fill="#0F766E" stroke="#115E59" strokeWidth="3" />
          <path d="M116 62 H174 C174 82, 166 96, 152 102 H116 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M88 122 V136 H124 V122" stroke="#1E293B" strokeWidth="4" fill="none" />
        </svg>
      );

    case 'tolong_teman':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Menolong Teman">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="16" y="128" width="208" height="8" rx="4" fill="#CBD5E1" />
          {/* Standing helper */}
          <circle cx="88" cy="52" r="13" fill="#FDE68A" />
          <rect x="76" y="66" width="24" height="36" rx="4" fill="#0F766E" />
          <path d="M82 102 V128 M94 102 V128" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          {/* Helping hand */}
          <path d="M100 76 L132 96" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" />
          {/* Friend sitting on ground */}
          <circle cx="152" cy="84" r="12" fill="#FDE68A" />
          <rect x="140" y="96" width="24" height="26" rx="4" fill="#0284C7" />
          <path d="M140 122 H114" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    // Visual Option Cards (Q21 - Q30)
    case 'opt_tanam_pohon':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Menanam pohon">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F0FDF4" />
          <rect x="0" y="100" width="200" height="30" fill="#BBF7D0" />
          <rect x="94" y="64" width="12" height="38" fill="#78350F" />
          <circle cx="100" cy="48" r="26" fill="#16A34A" />
          <circle cx="82" cy="54" r="16" fill="#22C55E" />
          <circle cx="118" cy="54" r="16" fill="#22C55E" />
          <path d="M148 76 L124 88 L148 94 Z" fill="#0284C7" />
        </svg>
      );

    case 'opt_tebang_pohon':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Menebang pohon sembarangan">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <rect x="0" y="100" width="200" height="30" fill="#E2E8F0" />
          <rect x="46" y="78" width="20" height="24" fill="#78350F" />
          <rect x="96" y="82" width="46" height="16" rx="3" fill="#92400E" />
          <line x1="68" y1="30" x2="132" y2="94" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
          <line x1="132" y1="30" x2="68" y2="94" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'opt_buang_sampah':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Membuang sampah sembarangan">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <path d="M0 90 Q50 82 100 90 T200 90 V130 H0 Z" fill="#7DD3FC" />
          <rect x="64" y="92" width="22" height="14" rx="3" fill="#EF4444" transform="rotate(-12 64 92)" />
          <circle cx="118" cy="100" r="9" fill="#94A3B8" />
          <rect x="142" y="92" width="18" height="16" rx="2" fill="#F59E0B" />
        </svg>
      );

    case 'opt_makan_ayam':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Makan ayam goreng">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FFFBEB" />
          <ellipse cx="100" cy="86" rx="54" ry="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <ellipse cx="92" cy="80" rx="22" ry="13" fill="#B45309" />
          <rect x="112" y="76" width="22" height="8" rx="4" fill="#FEF3C7" />
        </svg>
      );

    case 'opt_sayang_kucing':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Menyayangi hewan">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F0FDFA" />
          {/* Cute cat */}
          <circle cx="100" cy="68" r="24" fill="#F59E0B" />
          <polygon points="80,52 86,30 98,48" fill="#F59E0B" />
          <polygon points="120,52 114,30 102,48" fill="#F59E0B" />
          <circle cx="92" cy="66" r="3" fill="#1E293B" />
          <circle cx="108" cy="66" r="3" fill="#1E293B" />
          <path d="M96 75 Q100 80 104 75" stroke="#1E293B" strokeWidth="2.5" fill="none" />
          {/* Heart */}
          <path d="M148 44 C148 36 160 36 160 44 C160 36 172 36 172 44 C172 54 160 62 160 62 C160 62 148 54 148 44 Z" fill="#EF4444" />
        </svg>
      );

    case 'opt_lempar_burung':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Melempar burung">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <circle cx="136" cy="48" r="14" fill="#38BDF8" />
          <polygon points="150,48 162,44 150,54" fill="#F59E0B" />
          <circle cx="74" cy="84" r="9" fill="#64748B" />
          <line x1="84" y1="78" x2="116" y2="58" stroke="#DC2626" strokeWidth="3" strokeDasharray="4 4" />
        </svg>
      );

    case 'opt_tarik_ekor':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Menarik ekor hewan">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <ellipse cx="116" cy="80" rx="28" ry="18" fill="#F59E0B" />
          <circle cx="144" cy="68" r="12" fill="#F59E0B" />
          <path d="M88 80 Q62 66 54 84" stroke="#B45309" strokeWidth="6" fill="none" strokeLinecap="round" />
          <line x1="68" y1="30" x2="132" y2="94" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'opt_tendang_hewan':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Menendang hewan">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <path d="M62 34 L86 84" stroke="#1E293B" strokeWidth="10" strokeLinecap="round" />
          <circle cx="132" cy="88" r="16" fill="#94A3B8" />
          <line x1="68" y1="30" x2="132" y2="94" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
          <line x1="132" y1="30" x2="68" y2="94" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'opt_musyawarah':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Kegiatan musyawarah">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F0FDFA" />
          <circle cx="52" cy="52" r="12" fill="#FDE68A" />
          <circle cx="100" cy="46" r="12" fill="#FDE68A" />
          <circle cx="148" cy="52" r="12" fill="#FDE68A" />
          <rect x="44" y="72" width="112" height="32" rx="6" fill="#0F766E" />
          <rect x="78" y="80" width="44" height="16" rx="3" fill="#FFFFFF" />
        </svg>
      );

    case 'opt_main_sendiri':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Bermain bola sendiri">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F8FAFC" />
          <circle cx="82" cy="48" r="12" fill="#FDE68A" />
          <rect x="72" y="62" width="20" height="34" rx="4" fill="#0284C7" />
          <circle cx="132" cy="96" r="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );

    case 'opt_tidur_kelas':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Tidur di kelas">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F8FAFC" />
          <rect x="44" y="78" width="112" height="22" rx="4" fill="#92400E" />
          <circle cx="84" cy="68" r="12" fill="#FDE68A" />
          <rect x="96" y="64" width="44" height="14" rx="4" fill="#64748B" />
        </svg>
      );

    case 'opt_bertengkar':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Bertengkar dengan teman">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <circle cx="64" cy="52" r="12" fill="#FDE68A" />
          <circle cx="136" cy="52" r="12" fill="#FDE68A" />
          <rect x="52" y="66" width="24" height="34" rx="4" fill="#DC2626" />
          <rect x="124" y="66" width="24" height="34" rx="4" fill="#DC2626" />
          <polygon points="100,48 108,64 96,64 104,80 90,64 102,64" fill="#F59E0B" />
        </svg>
      );

    case 'opt_sumpah_pemuda':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Peringatan Sumpah Pemuda">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          {/* Flag Merah Putih */}
          <rect x="96" y="20" width="6" height="92" fill="#475569" />
          <rect x="102" y="22" width="54" height="18" fill="#DC2626" />
          <rect x="102" y="40" width="54" height="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          {/* Youth hands raised */}
          <circle cx="62" cy="78" r="10" fill="#FDE68A" />
          <rect x="52" y="88" width="20" height="28" rx="4" fill="#0F766E" />
          <circle cx="138" cy="78" r="10" fill="#FDE68A" />
          <rect x="128" y="88" width="20" height="28" rx="4" fill="#0284C7" />
        </svg>
      );

    case 'opt_main_game':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Bermain gim">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F8FAFC" />
          <rect x="54" y="42" width="92" height="48" rx="16" fill="#334155" />
          <circle cx="78" cy="66" r="9" fill="#94A3B8" />
          <circle cx="122" cy="60" r="5" fill="#F59E0B" />
          <circle cx="132" cy="72" r="5" fill="#10B981" />
        </svg>
      );

    case 'opt_belanja_pasar':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Berbelanja di pasar">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FFFBEB" />
          <rect x="52" y="48" width="96" height="60" rx="6" fill="#F59E0B" />
          <rect x="64" y="64" width="72" height="44" fill="#FFFFFF" />
          <circle cx="84" cy="86" r="10" fill="#16A34A" />
          <circle cx="114" cy="86" r="10" fill="#EF4444" />
        </svg>
      );

    case 'opt_berenang':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Berenang di kolam">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#EFF6FF" />
          <path d="M0 78 Q40 68 80 78 T160 78 T200 78 V130 H0 Z" fill="#38BDF8" />
          <circle cx="100" cy="64" r="13" fill="#FDE68A" />
        </svg>
      );

    case 'opt_rebut_buku':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Berebut buku">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <circle cx="56" cy="54" r="11" fill="#FDE68A" />
          <circle cx="144" cy="54" r="11" fill="#FDE68A" />
          <rect x="82" y="60" width="36" height="28" rx="3" fill="#0284C7" />
          <path d="M66 74 H82 M118 74 H134" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'opt_ejek_teman':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Mengejek teman">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <circle cx="64" cy="58" r="13" fill="#FDE68A" />
          <circle cx="136" cy="58" r="13" fill="#FDE68A" />
          <path d="M130 62 Q136 56 142 62" stroke="#1E293B" strokeWidth="2" fill="none" />
          <line x1="82" y1="58" x2="112" y2="58" stroke="#DC2626" strokeWidth="3" strokeDasharray="4 4" />
        </svg>
      );

    case 'opt_coret_meja':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Mencoret meja">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <rect x="44" y="64" width="112" height="36" rx="4" fill="#D97706" />
          <path d="M64 76 Q84 68 96 86 T132 78" stroke="#DC2626" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'opt_bantu_ibu':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Membantu ibu menyapu">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F0FDFA" />
          <circle cx="88" cy="42" r="12" fill="#FDE68A" />
          <rect x="76" y="56" width="24" height="36" rx="4" fill="#0F766E" />
          <line x1="104" y1="54" x2="132" y2="104" stroke="#92400E" strokeWidth="4" />
          <polygon points="124,104 142,104 146,118 120,118" fill="#D97706" />
        </svg>
      );

    case 'opt_berbagi_makan':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Berbagi makanan">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F0FDFA" />
          <circle cx="58" cy="48" r="12" fill="#FDE68A" />
          <circle cx="142" cy="48" r="12" fill="#FDE68A" />
          <rect x="82" y="64" width="36" height="24" rx="5" fill="#F59E0B" />
          <path d="M100 42 C100 36 108 36 108 42 C108 36 116 36 116 42 C116 48 108 54 108 54 C108 54 100 48 100 42 Z" fill="#EF4444" />
        </svg>
      );

    case 'opt_ganggui_ibadah':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Mengganggu ibadah">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <circle cx="64" cy="54" r="12" fill="#FDE68A" />
          <rect x="52" y="68" width="24" height="32" rx="4" fill="#0F766E" />
          <polygon points="124,52 152,40 152,72 124,60" fill="#DC2626" />
        </svg>
      );

    case 'opt_sikap_siap':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Posisi siap upacara bendera">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F0FDFA" />
          <circle cx="100" cy="34" r="12" fill="#FDE68A" />
          <path d="M90 28 H110 L106 20 H94 Z" fill="#DC2626" />
          <rect x="86" y="48" width="28" height="34" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="86" y="82" width="28" height="28" fill="#DC2626" />
          <line x1="82" y1="50" x2="82" y2="82" stroke="#FDE68A" strokeWidth="5" strokeLinecap="round" />
          <line x1="118" y1="50" x2="118" y2="82" stroke="#FDE68A" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'opt_ngobrol_upacara':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Mengobrol saat upacara">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <circle cx="68" cy="48" r="11" fill="#FDE68A" />
          <circle cx="132" cy="48" r="11" fill="#FDE68A" />
          <rect x="82" y="24" width="36" height="18" rx="6" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
          <rect x="58" y="62" width="20" height="38" rx="4" fill="#DC2626" />
          <rect x="122" y="62" width="20" height="38" rx="4" fill="#DC2626" />
        </svg>
      );

    case 'opt_jongkok_upacara':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Duduk jongkok saat upacara">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <circle cx="100" cy="58" r="12" fill="#FDE68A" />
          <rect x="84" y="72" width="32" height="28" rx="8" fill="#DC2626" />
          <rect x="44" y="100" width="112" height="8" rx="4" fill="#CBD5E1" />
        </svg>
      );

    case 'opt_lari_upacara':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Berlari saat upacara">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FEF2F2" />
          <circle cx="104" cy="42" r="11" fill="#FDE68A" />
          <path d="M94 56 H114 L118 82 H90 Z" fill="#DC2626" />
          <path d="M94 82 L76 106 M112 82 L134 102" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'suku_indonesia':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Keberagaman Suku Indonesia">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="20" y="128" width="200" height="8" rx="4" fill="#CBD5E1" />
          {/* Child 1 (Jawa blangkon) */}
          <path d="M40 52 C40 40, 68 40, 68 52 Z" fill="#78350F" />
          <circle cx="54" cy="64" r="13" fill="#FDE68A" />
          <rect x="41" y="78" width="26" height="44" rx="5" fill="#0F766E" />
          {/* Child 2 (Papua feather headband) */}
          <path d="M108 42 L104 26 M120 40 L120 22 M132 42 L136 26" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <circle cx="120" cy="62" r="13" fill="#92400E" />
          <rect x="107" y="76" width="26" height="46" rx="5" fill="#CA8A04" />
          {/* Child 3 (Bali/Sunda flower & kebaya) */}
          <circle cx="186" cy="64" r="13" fill="#FDE68A" />
          <circle cx="198" cy="54" r="4.5" fill="#FBBF24" />
          <rect x="173" y="78" width="26" height="44" rx="5" fill="#DC2626" />
          {/* Connecting heart */}
          <path d="M114 102 C114 96 120 96 120 102 C120 96 126 96 126 102 C126 109 120 114 120 114 C120 114 114 109 114 102 Z" fill="#EF4444" />
        </svg>
      );

    case 'natal_pohon':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Pohon Natal dan Kado">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <rect x="24" y="134" width="192" height="8" rx="4" fill="#CBD5E1" />
          {/* Tree trunk */}
          <rect x="110" y="110" width="20" height="24" fill="#78350F" />
          {/* Pine tiers */}
          <polygon points="120,26 84,66 156,66" fill="#15803D" />
          <polygon points="120,48 70,92 170,92" fill="#16A34A" />
          <polygon points="120,70 58,116 182,116" fill="#15803D" />
          {/* Top star */}
          <polygon points="120,12 124,21 134,21 126,27 129,36 120,30 111,36 114,27 106,21 116,21" fill="#FBBF24" />
          {/* Ornaments */}
          <circle cx="110" cy="60" r="4" fill="#EF4444" />
          <circle cx="134" cy="78" r="4" fill="#FBBF24" />
          <circle cx="96" cy="96" r="4.5" fill="#38BDF8" />
          <circle cx="144" cy="102" r="4.5" fill="#EF4444" />
          {/* Gift boxes */}
          <rect x="66" y="114" width="24" height="20" rx="2" fill="#DC2626" />
          <rect x="76" y="114" width="4" height="20" fill="#FBBF24" />
          <rect x="150" y="116" width="22" height="18" rx="2" fill="#0284C7" />
          <rect x="159" y="116" width="4" height="18" fill="#FFFFFF" />
        </svg>
      );

    case 'buang_sampah_tegur':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Menegur dan Membuang Sampah ke Tempat Sampah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          {/* Green trash bin */}
          <rect x="148" y="64" width="46" height="68" rx="6" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
          <rect x="142" y="54" width="58" height="12" rx="4" fill="#15803D" />
          <rect x="162" y="46" width="18" height="8" rx="3" fill="#14532D" />
          <line x1="162" y1="78" x2="162" y2="118" stroke="#BBF7D0" strokeWidth="3" strokeLinecap="round" />
          <line x1="171" y1="78" x2="171" y2="118" stroke="#BBF7D0" strokeWidth="3" strokeLinecap="round" />
          <line x1="180" y1="78" x2="180" y2="118" stroke="#BBF7D0" strokeWidth="3" strokeLinecap="round" />
          {/* Crumpled trash & guiding arrow */}
          <circle cx="104" cy="120" r="10" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <path d="M106 104 Q124 54 160 48" stroke="#0F766E" strokeWidth="3" strokeDasharray="5 4" fill="none" />
          <polygon points="158,42 170,48 158,54" fill="#0F766E" />
          {/* Child politely reminding */}
          <circle cx="54" cy="60" r="13" fill="#FDE68A" />
          <rect x="42" y="74" width="24" height="34" rx="4" fill="#0F766E" />
          <path d="M66 82 L94 74" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          <path d="M48 108 V132 M60 108 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          {/* Polite reminder speech bubble */}
          <rect x="28" y="16" width="96" height="26" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <text x="76" y="33" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0F766E">
            Buang di sini!
          </text>
        </svg>
      );

    case 'belasungkawa':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Turut Berduka kepada Tetangga">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F1F5F9" />
          <rect x="18" y="132" width="204" height="8" rx="4" fill="#CBD5E1" />
          {/* Quiet home backdrop */}
          <rect x="136" y="54" width="76" height="78" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <polygon points="128,54 174,24 220,54" fill="#475569" />
          <rect x="164" y="88" width="22" height="44" rx="2" fill="#94A3B8" />
          {/* Sympathetic neighbor comforting */}
          <circle cx="64" cy="58" r="13" fill="#FDE68A" />
          <rect x="52" y="72" width="24" height="38" rx="4" fill="#0F766E" />
          <path d="M58 110 V132 M70 110 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <circle cx="106" cy="62" r="13" fill="#FDE68A" />
          <rect x="94" y="76" width="24" height="36" rx="4" fill="#475569" />
          <path d="M100 112 V132 M112 112 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <path d="M74 78 L98 80" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          {/* Soft white flower */}
          <circle cx="85" cy="40" r="7" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="85" cy="40" r="2.5" fill="#FBBF24" />
        </svg>
      );

    case 'kerja_bakti':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Gotong Royong Kerja Bakti">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="0" y="126" width="240" height="34" fill="#BBF7D0" />
          {/* Person 1 sweeping */}
          <circle cx="66" cy="52" r="13" fill="#FDE68A" />
          <rect x="54" y="66" width="24" height="36" rx="4" fill="#0F766E" />
          <path d="M60 102 V128 M72 102 V128" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <line x1="76" y1="74" x2="104" y2="118" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <polygon points="96,118 114,118 118,130 92,130" fill="#D97706" />
          {/* Person 2 carrying sapling / bag */}
          <circle cx="164" cy="52" r="13" fill="#FDE68A" />
          <rect x="152" y="66" width="24" height="36" rx="4" fill="#0284C7" />
          <path d="M158 102 V128 M170 102 V128" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <rect x="128" y="84" width="24" height="28" rx="6" fill="#16A34A" />
          {/* Small bush/tree */}
          <circle cx="204" cy="108" r="14" fill="#22C55E" />
          <rect x="201" y="118" width="6" height="12" fill="#78350F" />
        </svg>
      );

    case 'tenang_ibadah':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Menghormati Orang yang Sedang Beribadah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="18" y="132" width="204" height="8" rx="4" fill="#CBD5E1" />
          {/* Person praying peacefully */}
          <rect x="132" y="122" width="68" height="10" rx="3" fill="#0F766E" />
          <circle cx="166" cy="64" r="13" fill="#FDE68A" />
          <path d="M152 78 H180 L184 122 H148 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          {/* Respectful friend standing quietly */}
          <circle cx="64" cy="56" r="13" fill="#FDE68A" />
          <rect x="52" y="70" width="24" height="38" rx="4" fill="#0284C7" />
          <path d="M58 108 V132 M70 108 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          {/* Quiet / mute badge */}
          <circle cx="114" cy="40" r="16" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <polygon points="105,36 111,36 117,30 117,50 111,44 105,44" fill="#0F766E" />
          <line x1="103" y1="50" x2="125" y2="30" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'hati_hati_jalan':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Bahaya Kecelakaan Jika Tidak Berhati-hati di Jalan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          {/* Road */}
          <rect x="0" y="114" width="240" height="46" fill="#475569" />
          <line x1="16" y1="136" x2="54" y2="136" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
          <line x1="94" y1="136" x2="146" y2="136" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
          <line x1="186" y1="136" x2="224" y2="136" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
          {/* Fallen tilted bicycle/scooter */}
          <g transform="rotate(-18 148 106)">
            <circle cx="126" cy="108" r="14" fill="none" stroke="#1E293B" strokeWidth="4.5" />
            <circle cx="174" cy="108" r="14" fill="none" stroke="#1E293B" strokeWidth="4.5" />
            <path d="M126 108 L150 88 L174 108 M150 88 L142 74" stroke="#DC2626" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          </g>
          {/* Caution triangle sign */}
          <polygon points="56,30 88,84 24,84" fill="#FACC15" stroke="#DC2626" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="53" y="46" width="6" height="19" rx="3" fill="#1E293B" />
          <circle cx="56" cy="74" r="3.5" fill="#1E293B" />
          {/* Impact burst */}
          <polygon points="104,64 112,74 102,78 112,86 98,84 96,72" fill="#EF4444" />
        </svg>
      );

    case 'rukun_islam_lima':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Rukun Islam ke-2 adalah Sholat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="14" y="132" width="212" height="10" rx="4" fill="#0F766E" />
          {[
            { x: 22, num: '1', active: false },
            { x: 64, num: '2', active: true },
            { x: 106, num: '3', active: false },
            { x: 148, num: '4', active: false },
            { x: 190, num: '5', active: false },
          ].map((pillar) => (
            <g key={pillar.x}>
              <rect
                x={pillar.x}
                y={pillar.active ? 34 : 50}
                width={pillar.active ? 34 : 26}
                height={pillar.active ? 98 : 82}
                rx="4"
                fill={pillar.active ? '#D97706' : '#FFFFFF'}
                stroke={pillar.active ? '#92400E' : '#0F766E'}
                strokeWidth="2.5"
              />
              <rect
                x={pillar.x - 3}
                y={pillar.active ? 28 : 44}
                width={pillar.active ? 40 : 32}
                height="8"
                rx="3"
                fill={pillar.active ? '#B45309' : '#0F766E'}
              />
              <text
                x={pillar.x + (pillar.active ? 17 : 13)}
                y={pillar.active ? 58 : 96}
                textAnchor="middle"
                fontSize={pillar.active ? '16' : '18'}
                fontWeight="bold"
                fill={pillar.active ? '#FFFFFF' : '#0F766E'}
              >
                {pillar.num}
              </text>
              {pillar.active && (
                <g>
                  {/* Mini praying figure on sajadah inside pillar #2 */}
                  <circle cx={pillar.x + 17} cy={76} r="5.5" fill="#FEF3C7" />
                  <path d={`M${pillar.x + 10} 102 L${pillar.x + 17} 83 L${pillar.x + 24} 102 Z`} fill="#FFFFFF" />
                  <rect x={pillar.x + 7} y={104} width="20" height="4" rx="2" fill="#FEF3C7" />
                  <text
                    x={pillar.x + 17}
                    y={122}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="bold"
                    fill="#FFFFFF"
                  >
                    SHOLAT
                  </text>
                </g>
              )}
            </g>
          ))}
        </svg>
      );

    case 'adzan_masjid':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Adzan dari Menara Masjid">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          {/* Minaret */}
          <rect x="52" y="54" width="32" height="78" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M46 54 L68 24 L90 54 Z" fill="#0F766E" />
          <circle cx="68" cy="18" r="4" fill="#D97706" />
          {/* Speaker & sound waves */}
          <polygon points="88,42 104,34 104,54 88,46" fill="#D97706" />
          <path d="M112 36 Q120 44 112 52" stroke="#0F766E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M122 30 Q134 44 122 58" stroke="#0F766E" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Child listening attentively */}
          <circle cx="170" cy="64" r="13" fill="#FDE68A" />
          <path d="M158 56 C158 46, 182 46, 182 56 Z" fill="#1E293B" />
          <rect x="158" y="78" width="24" height="34" rx="4" fill="#0F766E" />
          <path d="M164 112 V132 M176 112 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'doa_makan':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Berdoa Sebelum Makan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {/* Table */}
          <rect x="28" y="106" width="184" height="30" rx="6" fill="#B45309" />
          {/* Child raising hands in prayer */}
          <circle cx="120" cy="40" r="14" fill="#FDE68A" />
          <path d="M104 54 H136 L142 106 H98 Z" fill="#0F766E" />
          <path d="M98 76 L84 62 M142 76 L156 62" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" />
          {/* Plate of food */}
          <ellipse cx="120" cy="108" rx="34" ry="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <ellipse cx="120" cy="105" rx="16" ry="7" fill="#FEF3C7" />
        </svg>
      );

    case 'ramadhan_hilal':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Bulan Sabit Ramadhan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#0F172A" />
          {/* Crescent moon */}
          <path d="M96 30 A34 34 0 1 0 132 82 A26 26 0 1 1 96 30 Z" fill="#FBBF24" />
          {/* Twinkling stars */}
          <circle cx="154" cy="34" r="3" fill="#FDE047" />
          <circle cx="182" cy="52" r="2.5" fill="#FDE047" />
          <circle cx="52" cy="44" r="2.5" fill="#FDE047" />
          {/* Mosque dome silhouette */}
          <path d="M40 160 V126 H200 V160 Z" fill="#0F766E" />
          <path d="M84 126 C84 96, 156 96, 156 126 Z" fill="#115E59" />
          <rect x="52" y="96" width="14" height="30" fill="#115E59" />
          <rect x="174" y="96" width="14" height="30" fill="#115E59" />
        </svg>
      );

    case 'alam_ciptaan':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Langit, Gunung, dan Bumi">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          {/* Sun & clouds */}
          <circle cx="192" cy="34" r="16" fill="#FBBF24" />
          <ellipse cx="64" cy="36" rx="22" ry="10" fill="#FFFFFF" />
          <ellipse cx="78" cy="32" rx="16" ry="9" fill="#FFFFFF" />
          {/* Mountains */}
          <polygon points="0,120 66,52 132,120" fill="#15803D" />
          <polygon points="88,120 154,44 226,120" fill="#16A34A" />
          {/* Sea / river & green earth */}
          <rect x="0" y="114" width="240" height="46" fill="#22C55E" />
          <path d="M0 132 Q60 122 120 132 T240 132 V160 H0 Z" fill="#0284C7" />
        </svg>
      );

    case 'berkata_jujur':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Anak Berkata Jujur dan Baik">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          {/* Two children */}
          <circle cx="72" cy="70" r="14" fill="#FDE68A" />
          <rect x="58" y="86" width="28" height="46" rx="6" fill="#0F766E" />
          <circle cx="168" cy="70" r="14" fill="#FDE68A" />
          <rect x="154" y="86" width="28" height="46" rx="6" fill="#0284C7" />
          {/* Speech bubble with checkmark */}
          <rect x="92" y="24" width="56" height="36" rx="12" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M108 42 L117 50 L132 34" stroke="#16A34A" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'waktu_sholat':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Lima Waktu Sholat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          {/* Sky arc from dawn to night */}
          <path d="M26 106 Q120 22 214 106" stroke="#94A3B8" strokeWidth="3" strokeDasharray="6 6" fill="none" />
          <rect x="16" y="122" width="208" height="22" rx="6" fill="#0F766E" />
          <text x="120" y="137" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFFFFF">
            5 WAKTU SHOLAT
          </text>
          {/* Five numbered prayer-time orbs along the arc */}
          {[
            { cx: 34, cy: 96, fill: '#FDBA74', textFill: '#7C2D12', label: '1' },
            { cx: 74, cy: 62, fill: '#FDE047', textFill: '#713F12', label: '2' },
            { cx: 120, cy: 44, fill: '#FBBF24', textFill: '#78350F', label: '3' },
            { cx: 166, cy: 62, fill: '#FB923C', textFill: '#FFFFFF', label: '4' },
            { cx: 206, cy: 96, fill: '#1E293B', textFill: '#FDE047', label: '5' },
          ].map((orb) => (
            <g key={orb.label}>
              <circle cx={orb.cx} cy={orb.cy} r="14" fill={orb.fill} stroke="#FFFFFF" strokeWidth="2.5" />
              <text
                x={orb.cx}
                y={orb.cy + 5}
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill={orb.textFill}
              >
                {orb.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'ucap_salam':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Saling Menyapa dan Menyayangi">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          {/* Two children greeting */}
          <circle cx="78" cy="62" r="14" fill="#FDE68A" />
          <rect x="64" y="78" width="28" height="36" rx="5" fill="#0F766E" />
          <path d="M72 114 V132 M84 114 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <circle cx="162" cy="62" r="14" fill="#FDE68A" />
          <rect x="148" y="78" width="28" height="36" rx="5" fill="#D97706" />
          <path d="M156 114 V132 M168 114 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          {/* Handshake / wave */}
          <path d="M92 92 L120 98 L148 92" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Friendly heart speech bubble */}
          <rect x="96" y="22" width="48" height="28" rx="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M114 35 C114 30 120 30 120 35 C120 30 126 30 126 35 C126 40 120 44 120 44 C120 44 114 40 114 35 Z" fill="#EF4444" />
        </svg>
      );

    case 'salam_assalamualaikum':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Mengucapkan Salam Assalamu'alaikum">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          {/* Speech bubble with Assalamu'alaikum */}
          <rect x="42" y="14" width="156" height="30" rx="12" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <text x="120" y="33" textAnchor="middle" fontSize="12.5" fontWeight="bold" fill="#0F766E">
            Assalamu&apos;alaikum
          </text>
          {/* Child 1 with songkok */}
          <path d="M64 60 C64 50, 92 50, 92 60 Z" fill="#1E293B" />
          <circle cx="78" cy="70" r="13" fill="#FDE68A" />
          <rect x="65" y="84" width="26" height="32" rx="5" fill="#0F766E" />
          <path d="M72 116 V132 M84 116 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          {/* Child 2 with hijab */}
          <path d="M144 68 C144 50, 180 50, 180 68 L178 92 H146 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <circle cx="162" cy="70" r="11" fill="#FDE68A" />
          <rect x="149" y="86" width="26" height="30" rx="5" fill="#0D9488" />
          <path d="M156 116 V132 M168 116 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          {/* Friendly greeting */}
          <path d="M91 96 L120 100 L149 96" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'hormat_orangtua':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Anak Menghormati Orang Tua">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="20" y="132" width="200" height="8" rx="4" fill="#CBD5E1" />
          {/* Parent */}
          <circle cx="84" cy="46" r="15" fill="#FDE68A" />
          <rect x="68" y="62" width="32" height="50" rx="6" fill="#0F766E" />
          <path d="M76 112 V132 M92 112 V132" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          {/* Child bowing respectfully / salim */}
          <circle cx="152" cy="70" r="12" fill="#FDE68A" />
          <rect x="142" y="84" width="24" height="30" rx="5" fill="#0284C7" />
          <path d="M148 114 V132 M160 114 V132" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <path d="M100 84 L142 88" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" />
          {/* Heart */}
          <path d="M114 36 C114 30 122 30 122 36 C122 30 130 30 130 36 C130 43 122 49 122 49 C122 49 114 43 114 36 Z" fill="#EF4444" />
        </svg>
      );

    case 'cahaya_nabi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Kaligrafi Nabi Muhammad SAW">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          {/* Ornate Islamic medallion with Muhammad SAW calligraphy */}
          <circle cx="120" cy="64" r="44" fill="#0F766E" stroke="#D97706" strokeWidth="4" />
          <circle cx="120" cy="64" r="38" fill="#115E59" stroke="#FDE68A" strokeWidth="1.5" strokeDasharray="4 3" />
          <text
            x="120"
            y="72"
            textAnchor="middle"
            fontSize="24"
            fontWeight="bold"
            fill="#FEF3C7"
          >
            مُحَمَّدٌ ﷺ
          </text>
          {/* Open scroll / guidance */}
          <rect x="52" y="118" width="136" height="26" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <text x="120" y="135" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0F766E">
            Nabi Muhammad SAW
          </text>
        </svg>
      );

    case 'berdoa_mulai':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Anak Berdoa">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <circle cx="120" cy="48" r="16" fill="#FDE68A" />
          <path d="M96 132 C96 86, 144 86, 144 132 Z" fill="#0F766E" />
          <path d="M98 94 L80 72 M142 94 L160 72" stroke="#FDE68A" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Soal">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <circle cx="120" cy="80" r="36" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M120 56 L126 74 L144 80 L126 86 L120 104 L114 86 L96 80 L114 74 Z" fill="#0F766E" />
        </svg>
      );
  }
}

const SVG_CAPTIONS: Partial<Record<VisualKey, string>> = {
  masjid: 'Masjid — tempat ibadah umat Islam',
  pura: 'Pura — tempat ibadah umat Hindu',
  vihara: 'Vihara — tempat ibadah umat Budha',
  songkok: 'Songkok (peci) — alat sholat untuk pria',
  sajadah: 'Sajadah — alas untuk melaksanakan sholat',
  mukena: 'Mukena — alat sholat untuk wanita',
  quran: "Al-Qur'an — kitab suci umat Islam",
  suku_papua: 'Pakaian adat Suku Papua dengan tifa',
  suku_bali: 'Pakaian adat Suku Bali dengan udeng',
  suku_sunda: 'Pakaian adat Suku Sunda',
  nelayan: 'Profesi Nelayan menangkap ikan di laut',
  guru: 'Profesi Guru mengajar di depan papan tulis',
  gudeg_jogja: 'Gudeg — makanan khas dari Yogyakarta',
  olahraga_pagi: 'Berolahraga pada pagi hari agar tubuh sehat',
  hutan_banjir: 'Hutan gundul yang ditebang sembarangan menyebabkan banjir',
  pulau_jawa: 'Peta Pulau Jawa — tempat tinggal Suku Jawa',
  lampu_merah: 'Lampu lalu lintas berwarna merah artinya berhenti',
  lampu_hijau: 'Lampu lalu lintas berwarna hijau artinya jalan',
  helm_berkendara: 'Helm — kelengkapan wajib saat berkendara',
  tolong_teman: 'Menolong teman yang sedang terjatuh',
  opt_tanam_pohon: 'Menanam pohon untuk menjaga kelestarian alam',
  suku_indonesia: 'Saling menghargai teman dari berbagai suku di Indonesia',
  natal_pohon: 'Hari Raya Natal dirayakan umat Kristen',
  buang_sampah_tegur: 'Menegur dengan baik agar membuang sampah ke tempatnya',
  belasungkawa: 'Turut berduka saat ada tetangga yang meninggal dunia',
  kerja_bakti: 'Bergotong royong membantu kerja bakti di lingkungan',
  tenang_ibadah: 'Menghormati dan menjaga ketenangan saat orang beribadah',
  hati_hati_jalan: 'Tidak berhati-hati saat berkendara dapat mengakibatkan kecelakaan',
  rukun_islam_lima: 'Rukun Islam ke-2 adalah Sholat',
  adzan_masjid: 'Saat adzan terdengar, kita diam dan mendengarkan',
  doa_makan: 'Membaca doa sebelum makan',
  ramadhan_hilal: 'Bulan Ramadhan — bulan puasa umat Islam',
  alam_ciptaan: 'Langit, gunung, dan bumi adalah ciptaan Allah SWT',
  berkata_jujur: 'Anak yang baik selalu berkata jujur',
  waktu_sholat: 'Sholat wajib dilakukan sebanyak 5 waktu dalam sehari',
  ucap_salam: 'Saling menyapa dan menyayangi sesama teman',
  salam_assalamualaikum: "Mengucapkan salam: Assalamu'alaikum",
  hormat_orangtua: 'Menghormati dan menyayangi orang tua',
  cahaya_nabi: 'Nabi Muhammad SAW — Nabi dan Rasul terakhir',
  berdoa_mulai: 'Berdoa sebelum memulai kegiatan',
  ...MATH_SVG_CAPTIONS,
  ...INDONESIA_SVG_CAPTIONS,
  ...IPA_IPS_SVG_CAPTIONS,
  ...INGRIS_BINA_JAWA_SVG_CAPTIONS,
  ...SBK_PJOK_SVG_CAPTIONS,
  ...MENJAHIT_SVG_CAPTIONS,
};

export function QuestionVisual({
  visual,
  arabic,
  arabicCaption,
  customImageDataUrl,
  compact = false,
}: QuestionVisualProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [customFailedFor, setCustomFailedFor] = useState<string | null>(null);

  const isSafeCustomSrc =
    Boolean(customImageDataUrl) &&
    (customImageDataUrl!.startsWith('data:image/') ||
      customImageDataUrl!.startsWith('https://')) &&
    customFailedFor !== customImageDataUrl;

  if (isSafeCustomSrc && customImageDataUrl) {
    return (
      <figure className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-4">
        <img
          src={customImageDataUrl}
          alt="Gambar soal pilihan guru"
          referrerPolicy="no-referrer"
          onError={() => setCustomFailedFor(customImageDataUrl)}
          className={`${compact ? 'max-h-40' : 'max-h-64'} w-auto rounded-lg object-contain`}
        />
        <figcaption className="mt-2.5 text-xs text-slate-500">
          Gambar soal pilihan guru
        </figcaption>
      </figure>
    );
  }

  if (arabic) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-6 py-7 text-center">
        <div
          dir="rtl"
          lang="ar"
          className={`font-arabic font-bold text-teal-900 select-none ${
            compact ? 'text-5xl leading-relaxed' : 'text-7xl sm:text-8xl leading-[1.35]'
          }`}
        >
          {arabic}
        </div>
        {arabicCaption && (
          <p className="mt-3 text-sm text-slate-500">{arabicCaption}</p>
        )}
      </div>
    );
  }

  if (!visual) return null;

  const generated = GENERATED_IMAGES[visual];
  if (generated && failedSrc !== generated.src) {
    return (
      <figure className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
        <div className={`flex items-center justify-center bg-white ${compact ? 'p-2' : 'p-3'}`}>
          <img
            src={generated.src}
            alt={generated.alt}
            referrerPolicy="no-referrer"
            onError={() => setFailedSrc(generated.src)}
            className={`${
              compact ? 'max-h-40' : 'max-h-64 sm:max-h-72'
            } w-full max-w-md rounded-lg object-cover`}
          />
        </div>
        <figcaption className="border-t border-slate-100 px-4 py-2 text-center text-xs text-slate-500">
          {generated.caption}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-4">
      <BespokeSvgIllustration
        visual={visual}
        className={compact ? 'w-40 h-28 mx-auto' : 'w-56 h-40 mx-auto'}
      />
      <figcaption className="mt-2.5 text-xs text-slate-500">
        {SVG_CAPTIONS[visual] || generated?.caption || 'Ilustrasi soal'}
      </figcaption>
    </figure>
  );
}

export function OptionThumbnail({ visual }: { visual: VisualKey }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const generated = GENERATED_IMAGES[visual];

  if (generated && failedSrc !== generated.src) {
    return (
      <img
        src={generated.src}
        alt={generated.alt}
        referrerPolicy="no-referrer"
        onError={() => setFailedSrc(generated.src)}
        className="h-28 w-full rounded-lg object-cover border border-slate-200"
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <BespokeSvgIllustration visual={visual} className="h-28 w-full object-contain" />
    </div>
  );
}
