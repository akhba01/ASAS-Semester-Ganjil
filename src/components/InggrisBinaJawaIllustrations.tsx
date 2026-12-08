import type { ReactNode } from 'react';
import type { VisualKey } from '../data/questions';

function NumberBadgeCard({
  num,
  label,
  bg,
  accent,
  dotsColor,
}: {
  num: number;
  label: string;
  bg: string;
  accent: string;
  dotsColor: string;
}) {
  return (
    <svg viewBox="0 0 240 160" className="w-56 h-40 mx-auto" role="img" aria-label={label}>
      <rect x="0" y="0" width="240" height="160" rx="12" fill={bg} />
      <rect x="28" y="20" width="184" height="120" rx="14" fill="#FFFFFF" stroke={accent} strokeWidth="3" />
      <text x="82" y="102" textAnchor="middle" fontSize="64" fontWeight="bold" fill={accent}>
        {num}
      </text>
      <line x1="128" y1="34" x2="128" y2="126" stroke="#E2E8F0" strokeWidth="2" />
      {Array.from({ length: num }, (_, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const cx = 154 + col * 28;
        const cy = 40 + row * 20;
        return <circle key={i} cx={cx} cy={cy} r="7" fill={dotsColor} />;
      })}
    </svg>
  );
}

export function renderInggrisBinaJawaSvg(
  visual: VisualKey,
  className: string
): ReactNode | null {
  switch (visual) {
    // English Numbers
    case 'en_num_1':
      return <NumberBadgeCard num={1} label="Number 1" bg="#F0FDFA" accent="#0F766E" dotsColor="#14B8A6" />;
    case 'en_num_2':
      return <NumberBadgeCard num={2} label="Number 2" bg="#EFF6FF" accent="#0284C7" dotsColor="#38BDF8" />;
    case 'en_num_3':
      return <NumberBadgeCard num={3} label="Number 3" bg="#FEF3C7" accent="#D97706" dotsColor="#F59E0B" />;
    case 'en_num_4':
      return <NumberBadgeCard num={4} label="Number 4" bg="#F0FDF4" accent="#15803D" dotsColor="#22C55E" />;
    case 'en_num_5':
      return <NumberBadgeCard num={5} label="Number 5" bg="#FEF2F2" accent="#DC2626" dotsColor="#EF4444" />;
    case 'en_num_6':
      return <NumberBadgeCard num={6} label="Number 6" bg="#F0FDFA" accent="#0F766E" dotsColor="#14B8A6" />;
    case 'en_num_7':
      return <NumberBadgeCard num={7} label="Number 7" bg="#EFF6FF" accent="#0284C7" dotsColor="#38BDF8" />;
    case 'en_num_8':
      return <NumberBadgeCard num={8} label="Number 8" bg="#FFFBEB" accent="#B45309" dotsColor="#F59E0B" />;
    case 'en_num_9':
      return <NumberBadgeCard num={9} label="Number 9" bg="#F0FDF4" accent="#15803D" dotsColor="#22C55E" />;
    case 'en_num_10':
      return <NumberBadgeCard num={10} label="Number 10" bg="#FEF2F2" accent="#DC2626" dotsColor="#EF4444" />;

    // English Animals
    case 'en_cat':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Cat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <polygon points="84,56 92,26 110,48" fill="#F97316" />
          <polygon points="156,56 148,26 130,48" fill="#F97316" />
          <circle cx="120" cy="76" r="34" fill="#FB923C" stroke="#9A3412" strokeWidth="3" />
          <circle cx="107" cy="70" r="4.5" fill="#1E293B" />
          <circle cx="133" cy="70" r="4.5" fill="#1E293B" />
          <polygon points="116,80 124,80 120,86" fill="#EC4899" />
          <path d="M112 90 Q120 96 128 90" stroke="#1E293B" strokeWidth="2.5" fill="none" />
          <path d="M74 74 H94 M74 84 H94 M146 74 H166 M146 84 H166" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'en_monkey':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Monkey">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <circle cx="80" cy="72" r="14" fill="#92400E" />
          <circle cx="160" cy="72" r="14" fill="#92400E" />
          <circle cx="120" cy="76" r="34" fill="#78350F" />
          <ellipse cx="120" cy="84" rx="24" ry="20" fill="#FDE68A" />
          <circle cx="110" cy="68" r="4" fill="#1E293B" />
          <circle cx="130" cy="68" r="4" fill="#1E293B" />
          <path d="M108 90 Q120 98 132 90" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'en_rabbit':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Rabbit">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <ellipse cx="102" cy="40" rx="10" ry="28" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <ellipse cx="138" cy="40" rx="10" ry="28" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <ellipse cx="102" cy="42" rx="5" ry="18" fill="#F9A8D4" />
          <ellipse cx="138" cy="42" rx="5" ry="18" fill="#F9A8D4" />
          <circle cx="120" cy="86" r="32" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <circle cx="108" cy="82" r="4" fill="#1E293B" />
          <circle cx="132" cy="82" r="4" fill="#1E293B" />
          <circle cx="120" cy="90" r="4" fill="#EC4899" />
          <path d="M112 98 Q120 104 128 98" stroke="#64748B" strokeWidth="2.5" fill="none" />
        </svg>
      );

    case 'en_panda':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Panda">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <circle cx="88" cy="46" r="14" fill="#1E293B" />
          <circle cx="152" cy="46" r="14" fill="#1E293B" />
          <circle cx="120" cy="80" r="38" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
          <ellipse cx="104" cy="76" rx="10" ry="13" fill="#1E293B" transform="rotate(-15 104 76)" />
          <ellipse cx="136" cy="76" rx="10" ry="13" fill="#1E293B" transform="rotate(15 136 76)" />
          <circle cx="104" cy="75" r="3.5" fill="#FFFFFF" />
          <circle cx="136" cy="75" r="3.5" fill="#FFFFFF" />
          <ellipse cx="120" cy="92" rx="7" ry="4" fill="#1E293B" />
        </svg>
      );

    case 'en_elephant':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of an Elephant">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <ellipse cx="82" cy="74" rx="24" ry="30" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <ellipse cx="158" cy="74" rx="24" ry="30" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <circle cx="120" cy="74" r="32" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
          <path d="M120 84 Q120 124 146 120" stroke="#94A3B8" strokeWidth="14" fill="none" strokeLinecap="round" />
          <circle cx="106" cy="68" r="4" fill="#1E293B" />
          <circle cx="134" cy="68" r="4" fill="#1E293B" />
        </svg>
      );

    case 'en_cow':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Cow">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <path d="M90 42 Q82 26 98 34 M150 42 Q158 26 142 34" stroke="#92400E" strokeWidth="6" strokeLinecap="round" />
          <circle cx="120" cy="76" r="34" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
          <circle cx="100" cy="58" r="10" fill="#1E293B" />
          <circle cx="106" cy="72" r="4" fill="#1E293B" />
          <circle cx="134" cy="72" r="4" fill="#1E293B" />
          <ellipse cx="120" cy="96" rx="22" ry="14" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2" />
          <circle cx="112" cy="95" r="2.5" fill="#9D174D" />
          <circle cx="128" cy="95" r="2.5" fill="#9D174D" />
        </svg>
      );

    // English Fruits & Vegetables
    case 'en_banana':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Banana">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <path d="M68 104 C98 118, 152 96, 174 44 C180 62, 166 116, 114 128 C84 134, 62 120, 68 104 Z" fill="#FACC15" stroke="#B45309" strokeWidth="3" strokeLinejoin="round" />
          <rect x="170" y="38" width="8" height="10" rx="2" fill="#78350F" />
        </svg>
      );

    case 'en_grape':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of Grapes">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FAF5FF" />
          <path d="M120 26 V42" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="134" cy="30" rx="14" ry="8" fill="#22C55E" />
          {[
            [102, 54], [120, 54], [138, 54],
            [94, 72], [112, 72], [130, 72], [148, 72],
            [102, 90], [120, 90], [138, 90],
            [111, 108], [129, 108],
            [120, 126],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="11" fill="#9333EA" stroke="#581C87" strokeWidth="2" />
          ))}
        </svg>
      );

    case 'en_mango':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Mango">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFF7ED" />
          <path d="M120 32 C156 32, 166 78, 148 112 C132 136, 86 126, 82 94 C78 60, 96 32, 120 32 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
          <ellipse cx="134" cy="30" rx="16" ry="8" fill="#16A34A" />
        </svg>
      );

    case 'en_melon':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Melon">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <circle cx="120" cy="84" r="44" fill="#BEF264" stroke="#4D7C0F" strokeWidth="3" />
          <path d="M120 40 V26 M92 54 Q120 84 92 114 M148 54 Q120 84 148 114" stroke="#65A30D" strokeWidth="3" fill="none" />
        </svg>
      );

    case 'en_strawberry':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Strawberry">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <path d="M84 54 C84 40, 156 40, 156 54 C156 96, 134 128, 120 132 C106 128, 84 96, 84 54 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <polygon points="94,46 120,34 146,46 132,56 108,56" fill="#16A34A" />
          {[[106, 72], [134, 72], [120, 86], [108, 102], [132, 102]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.5" fill="#FEF08A" />
          ))}
        </svg>
      );

    case 'en_tomato':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Tomato">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <ellipse cx="120" cy="88" rx="46" ry="40" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
          <path d="M100 48 L120 34 L140 48 L124 54 L116 54 Z" fill="#16A34A" />
        </svg>
      );

    case 'en_corn':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of Corn">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEFCE8" />
          <ellipse cx="120" cy="76" rx="24" ry="48" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
          <path d="M98 62 H142 M96 80 H144 M98 98 H142" stroke="#D97706" strokeWidth="2.5" />
          <path d="M92 86 Q90 132 120 134 Q150 132 148 86 Q128 118 120 120 Q112 118 92 86 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
        </svg>
      );

    case 'en_carrot':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Carrot">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFF7ED" />
          <path d="M120 38 L108 18 M120 38 L120 14 M120 38 L132 18" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <path d="M94 42 H146 L120 138 Z" fill="#F97316" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
          <line x1="104" y1="68" x2="122" y2="68" stroke="#C2410C" strokeWidth="3" strokeLinecap="round" />
          <line x1="114" y1="92" x2="132" y2="92" stroke="#C2410C" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    // English Objects
    case 'en_book':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Book">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="68" y="30" width="104" height="100" rx="8" fill="#0284C7" stroke="#075985" strokeWidth="3" />
          <rect x="80" y="30" width="92" height="92" rx="4" fill="#38BDF8" />
          <rect x="94" y="48" width="60" height="24" rx="4" fill="#FFFFFF" />
        </svg>
      );

    case 'en_chair':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Chair">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="86" y="28" width="68" height="52" rx="6" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <rect x="80" y="80" width="80" height="14" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <line x1="88" y1="94" x2="88" y2="134" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
          <line x1="152" y1="94" x2="152" y2="134" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'en_blender':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Blender">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="92" y="96" width="56" height="36" rx="8" fill="#0F766E" />
          <path d="M88 38 H152 L144 96 H96 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <path d="M92 66 H148 L144 96 H96 Z" fill="#F97316" />
          <rect x="98" y="28" width="44" height="10" rx="4" fill="#1E293B" />
        </svg>
      );

    case 'en_knife':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Knife">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <path d="M46 86 H148 C148 64, 108 58, 46 86 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
          <rect x="148" y="72" width="48" height="18" rx="6" fill="#78350F" />
        </svg>
      );

    case 'en_fan':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Illustration of a Fan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="92" y="128" width="56" height="14" rx="6" fill="#0284C7" />
          <rect x="114" y="96" width="12" height="32" fill="#64748B" />
          <circle cx="120" cy="64" r="40" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          <ellipse cx="120" cy="44" rx="10" ry="18" fill="#38BDF8" />
          <ellipse cx="102" cy="74" rx="18" ry="10" fill="#38BDF8" transform="rotate(-25 102 74)" />
          <ellipse cx="138" cy="74" rx="18" ry="10" fill="#38BDF8" transform="rotate(25 138 74)" />
          <circle cx="120" cy="64" r="8" fill="#0F766E" />
        </svg>
      );

    // Bina Diri Visuals
    case 'bd_mandi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Mandi Membersihkan Badan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#ECFEFF" />
          <path d="M64 26 H120" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <path d="M110 26 L132 38 H108 Z" fill="#0284C7" />
          {[112, 120, 128].map((x) => (
            <line key={x} x1={x} y1="44" x2={x} y2="74" stroke="#38BDF8" strokeWidth="3" strokeDasharray="5 4" />
          ))}
          <circle cx="120" cy="92" r="16" fill="#FDE68A" />
          <path d="M72 114 H168 L156 140 H84 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <circle cx="92" cy="108" r="10" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <circle cx="148" cy="108" r="10" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
        </svg>
      );

    case 'bd_gergaji':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Gergaji Pertukangan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <polygon points="44,72 154,60 154,94 44,86" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <rect x="154" y="56" width="38" height="44" rx="8" fill="#D97706" stroke="#78350F" strokeWidth="3" />
          <rect x="164" y="68" width="16" height="20" rx="4" fill="#FEF2F2" />
        </svg>
      );

    case 'bd_setrika':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Setrika Pakaian">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M56 108 H178 L164 68 H94 Z" fill="#0284C7" stroke="#075985" strokeWidth="3" strokeLinejoin="round" />
          <path d="M98 68 V48 H156 V68" stroke="#1E293B" strokeWidth="8" fill="none" strokeLinecap="round" />
          <rect x="52" y="108" width="130" height="10" rx="4" fill="#CBD5E1" />
        </svg>
      );

    case 'bd_rapikan_kasur':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Merapikan Tempat Tidur">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          <rect x="42" y="74" width="156" height="48" rx="6" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
          <rect x="52" y="58" width="40" height="18" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <rect x="94" y="74" width="104" height="48" rx="4" fill="#14B8A6" />
        </svg>
      );

    case 'bd_deterjen':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Deterjen Cuci Baju">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="78" y="34" width="84" height="102" rx="10" fill="#0284C7" stroke="#075985" strokeWidth="3" />
          <rect x="92" y="58" width="56" height="44" rx="6" fill="#FFFFFF" />
          <circle cx="120" cy="80" r="14" fill="#38BDF8" />
          <circle cx="164" cy="42" r="8" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="178" cy="58" r="6" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
        </svg>
      );

    case 'bd_gula':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Gula Pemanis">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <path d="M68 78 H172 C172 118, 146 130, 120 130 C94 130, 68 118, 68 78 Z" fill="#0F766E" />
          <path d="M78 78 L108 50 L142 54 L162 78 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        </svg>
      );

    case 'bd_matikan_listrik':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Mematikan TV dan Listrik">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <rect x="52" y="34" width="136" height="84" rx="8" fill="#1E293B" />
          <rect x="62" y="44" width="116" height="64" rx="4" fill="#475569" />
          <circle cx="120" cy="76" r="16" fill="#0F172A" stroke="#EF4444" strokeWidth="3" />
          <line x1="120" y1="64" x2="120" y2="78" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
          <rect x="108" y="118" width="24" height="14" fill="#334155" />
        </svg>
      );

    case 'bd_kemeja_resmi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Kemeja Acara Resmi">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M74 36 L102 26 L120 42 L138 26 L166 36 L186 78 L162 88 L156 64 V134 H84 V64 L78 88 L54 78 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="114,42 126,42 128,104 120,116 112,104" fill="#0F766E" />
        </svg>
      );

    case 'bd_jaket':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Jaket Hangat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M72 34 L100 24 H140 L168 34 L190 92 L166 100 L158 66 V134 H82 V66 L74 100 L50 92 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
          <line x1="120" y1="36" x2="120" y2="134" stroke="#FEF08A" strokeWidth="4" />
        </svg>
      );

    case 'bd_siapkan_minum':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Menyiapkan Minuman untuk Tamu">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="44" y="114" width="152" height="12" rx="6" fill="#B45309" />
          {/* Pitcher */}
          <rect x="68" y="48" width="44" height="66" rx="8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <path d="M112 60 C128 60, 128 96, 112 96" stroke="#0284C7" strokeWidth="5" fill="none" />
          {/* Glass */}
          <path d="M138 72 H174 L168 114 H144 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M141 88 H171 L168 114 H144 Z" fill="#F59E0B" />
        </svg>
      );

    case 'bd_rapikan_mainan':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Merapikan Mainan ke Kotak">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="64" y="72" width="112" height="62" rx="8" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
          <circle cx="96" cy="56" r="16" fill="#EF4444" />
          <rect x="122" y="44" width="28" height="28" rx="4" fill="#0284C7" />
        </svg>
      );

    case 'bd_cuci_baju':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Mencuci Baju Sendiri">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M56 76 H184 L168 128 H72 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" />
          <circle cx="96" cy="64" r="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <circle cx="122" cy="58" r="18" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <circle cx="146" cy="66" r="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
        </svg>
      );

    case 'bd_potong_kuku':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Memotong Kuku">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {/* Hand finger */}
          <rect x="64" y="68" width="68" height="36" rx="18" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
          <rect x="108" y="74" width="20" height="24" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          {/* Nail clipper */}
          <rect x="128" y="54" width="64" height="14" rx="4" fill="#64748B" />
          <rect x="128" y="72" width="54" height="10" rx="4" fill="#94A3B8" />
        </svg>
      );

    case 'bd_sisir':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Sisir Rambut">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <rect x="44" y="54" width="152" height="18" rx="8" fill="#0F766E" />
          {[56, 68, 80, 92, 104, 116, 128, 140, 152, 164, 176].map((x) => (
            <line key={x} x1={x} y1="72" x2={x} y2="108" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" />
          ))}
        </svg>
      );

    case 'bd_kaos_kaki':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Kaos Kaki">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M84 32 H120 V90 L158 106 C168 110, 164 130, 148 130 L84 114 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="84" y="42" width="36" height="10" fill="#0284C7" />
        </svg>
      );

    case 'bd_keranjang_kotor':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Keranjang Pakaian Kotor">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <path d="M68 58 H172 L158 132 H82 Z" fill="#D97706" stroke="#78350F" strokeWidth="3" strokeLinejoin="round" />
          <path d="M88 58 Q106 34 128 58" fill="#94A3B8" />
          <path d="M120 58 Q140 38 158 58" fill="#EF4444" />
        </svg>
      );

    case 'bd_piring_sendok':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Piring dan Sendok Makan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <circle cx="110" cy="80" r="46" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3.5" />
          <circle cx="110" cy="80" r="30" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          {/* Spoon */}
          <ellipse cx="184" cy="54" rx="10" ry="16" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <rect x="180" y="70" width="8" height="54" rx="4" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
        </svg>
      );

    // Bahasa Jawa Visuals
    case 'jw_angka_4':
      return <NumberBadgeCard num={4} label="Wilangan Papat (4)" bg="#FFFBEB" accent="#B45309" dotsColor="#F59E0B" />;
    case 'jw_angka_8':
      return <NumberBadgeCard num={8} label="Wilangan Wolu (8)" bg="#F0FDFA" accent="#0F766E" dotsColor="#14B8A6" />;

    case 'jw_tas_sekolah':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Tas Sekolah">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M100 38 C100 22, 140 22, 140 38" stroke="#1E293B" strokeWidth="6" fill="none" />
          <rect x="74" y="38" width="92" height="96" rx="18" fill="#0284C7" stroke="#075985" strokeWidth="3" />
          <rect x="88" y="84" width="64" height="36" rx="8" fill="#38BDF8" stroke="#075985" strokeWidth="2" />
        </svg>
      );

    case 'jw_bebek':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Bebek">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEFCE8" />
          <ellipse cx="112" cy="96" rx="44" ry="26" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
          <circle cx="144" cy="56" r="18" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
          <rect x="134" y="66" width="18" height="22" fill="#FACC15" />
          <ellipse cx="168" cy="58" rx="14" ry="6" fill="#F97316" />
          <circle cx="148" cy="52" r="3" fill="#1E293B" />
        </svg>
      );

    case 'jw_bekel':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Dolanan Tradisional Bekel">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <circle cx="94" cy="76" r="28" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <circle cx="152" cy="96" r="10" fill="#F59E0B" />
          <circle cx="176" cy="84" r="10" fill="#0284C7" />
          <circle cx="166" cy="116" r="10" fill="#16A34A" />
        </svg>
      );

    case 'jw_gundul_pacul':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Lagu Daerah Jawa Gundul Gundul Pacul">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <circle cx="88" cy="56" r="12" fill="#0F766E" />
          <rect x="96" y="24" width="6" height="34" fill="#0F766E" />
          <path d="M96 24 L120 30 V40 L96 34 Z" fill="#0F766E" />
          <circle cx="156" cy="76" r="12" fill="#D97706" />
          <rect x="164" y="42" width="6" height="34" fill="#D97706" />
          <rect x="52" y="108" width="136" height="28" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <text x="120" y="126" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0F766E">
            Lagu Daerah Jawa
          </text>
        </svg>
      );

    case 'jw_wajan':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Wajan Penggorengan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFF7ED" />
          <path d="M58 78 H172 C172 114, 146 124, 115 124 C84 124, 58 114, 58 78 Z" fill="#334155" stroke="#0F172A" strokeWidth="3" />
          <rect x="172" y="78" width="38" height="10" rx="5" fill="#78350F" />
          <rect x="94" y="64" width="38" height="14" rx="3" fill="#F59E0B" />
        </svg>
      );

    case 'jw_topi':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Topi Pelindung Kepala">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <path d="M64 98 C64 46, 168 46, 168 98 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
          <path d="M126 98 H200 C196 112, 162 114, 126 108 Z" fill="#991B1B" />
        </svg>
      );

    case 'jw_warna_abang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Warna Abang (Merah)">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFFFF" />
          <rect x="44" y="24" width="152" height="112" rx="14" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
        </svg>
      );

    default:
      return null;
  }
}

export const INGRIS_BINA_JAWA_SVG_CAPTIONS: Partial<Record<VisualKey, string>> = {
  en_num_1: 'Number 1 (One)',
  en_num_2: 'Number 2 (Two)',
  en_num_3: 'Number 3 (Three)',
  en_num_4: 'Number 4 (Four)',
  en_num_5: 'Number 5 (Five)',
  en_num_6: 'Number 6 (Six)',
  en_num_7: 'Number 7 (Seven)',
  en_num_8: 'Number 8 (Eight)',
  en_num_9: 'Number 9 (Nine)',
  en_num_10: 'Number 10 (Ten)',
  en_cat: 'Cat (Kucing)',
  en_monkey: 'Monkey (Monyet)',
  en_rabbit: 'Rabbit (Kelinci)',
  en_panda: 'Panda',
  en_elephant: 'Elephant (Gajah)',
  en_cow: 'Cow (Sapi)',
  en_banana: 'Banana (Pisang)',
  en_grape: 'Grape (Anggur)',
  en_mango: 'Mango (Mangga)',
  en_melon: 'Melon',
  en_strawberry: 'Strawberry (Stroberi)',
  en_tomato: 'Tomato (Tomat)',
  en_corn: 'Corn (Jagung)',
  en_carrot: 'Carrot (Wortel)',
  en_book: 'Book (Buku)',
  en_chair: 'Chair (Kursi)',
  en_blender: 'Blender',
  en_knife: 'Knife (Pisau)',
  en_fan: 'Fan (Kipas Angin)',
  bd_mandi: 'Mandi membersihkan diri dengan air',
  bd_gergaji: 'Gergaji adalah alat tukang, bukan peralatan mandi',
  bd_setrika: 'Setrika digunakan untuk merapikan pakaian',
  bd_rapikan_kasur: 'Merapikan tempat tidur setelah bangun tidur',
  bd_deterjen: 'Deterjen digunakan untuk mencuci pakaian kotor',
  bd_gula: 'Gula membuat makanan dan minuman terasa manis',
  bd_matikan_listrik: 'Mematikan peralatan elektronik sebelum keluar rumah',
  bd_kemeja_resmi: 'Memakai baju kemeja rapi saat menghadiri acara resmi',
  bd_jaket: 'Memakai jaket untuk menghangatkan tubuh saat cuaca dingin',
  bd_siapkan_minum: 'Menyiapkan minuman untuk menyambut tamu',
  bd_rapikan_mainan: 'Merapikan kembali mainan setelah bermain',
  bd_cuci_baju: 'Belajar mandiri mencuci baju sendiri',
  bd_potong_kuku: 'Memotong kuku yang panjang agar bersih dan sehat',
  bd_sisir: 'Sisir digunakan untuk merapikan rambut',
  bd_kaos_kaki: 'Memakai kaos kaki sebelum memakai sepatu',
  bd_keranjang_kotor: 'Meletakkan pakaian kotor ke keranjang pakaian kotor',
  bd_piring_sendok: 'Piring dan sendok digunakan untuk makan',
  jw_angka_4: 'Angka 4 ing basa Jawa yaiku Papat',
  jw_angka_8: 'Angka 8 ing basa Jawa yaiku Wolu',
  jw_tas_sekolah: 'Tas sekolah kanggo wadah buku-buku',
  jw_bebek: 'Bebek iku swarane wek wek wek',
  jw_bekel: 'Bekel iku dolanan tradisional Jawa',
  jw_gundul_pacul: 'Gundul-gundul pacul iku lagu daerah Jawa',
  jw_wajan: 'Wajan kanggo nggoreng tempe lan panganan',
  jw_topi: 'Topi kanggo nutupi sirah ben ora kepanasen',
  jw_warna_abang: 'Werna abang (merah)',
};
