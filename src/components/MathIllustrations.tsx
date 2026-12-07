import type { ReactNode } from 'react';
import type { VisualKey } from '../data/questions';

function AnalogClockSvg({
  hour,
  minute = 0,
  className,
  label,
}: {
  hour: number;
  minute?: number;
  className: string;
  label: string;
}) {
  const hourAngle = ((hour % 12) + minute / 60) * 30 - 90;
  const minAngle = minute * 6 - 90;
  const hx = 120 + Math.cos((hourAngle * Math.PI) / 180) * 28;
  const hy = 80 + Math.sin((hourAngle * Math.PI) / 180) * 28;
  const mx = 120 + Math.cos((minAngle * Math.PI) / 180) * 42;
  const my = 80 + Math.sin((minAngle * Math.PI) / 180) * 42;

  return (
    <svg viewBox="0 0 240 160" className={className} role="img" aria-label={label}>
      <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
      <circle cx="120" cy="80" r="62" fill="#0F766E" />
      <circle cx="120" cy="80" r="55" fill="#FFFFFF" />
      {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
        const ang = (idx * 30 - 90) * (Math.PI / 180);
        const tx = 120 + Math.cos(ang) * 43;
        const ty = 80 + Math.sin(ang) * 43 + 4;
        return (
          <text
            key={num}
            x={tx}
            y={ty}
            textAnchor="middle"
            fontSize="11"
            fontWeight="bold"
            fill="#0F172A"
          >
            {num}
          </text>
        );
      })}
      {/* Minute hand (long) */}
      <line x1="120" y1="80" x2={mx} y2={my} stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
      {/* Hour hand (short) */}
      <line x1="120" y1="80" x2={hx} y2={hy} stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
      <circle cx="120" cy="80" r="4.5" fill="#0F172A" />
    </svg>
  );
}

function BanknoteSvg({
  x,
  y,
  w,
  h,
  bg,
  border,
  label,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  bg: string;
  border: string;
  label: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={bg} stroke={border} strokeWidth="2.5" />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx="4" fill="#FFFFFF" fillOpacity="0.25" />
      <text
        x={x + w / 2}
        y={y + h / 2 + 5}
        textAnchor="middle"
        fontSize="14"
        fontWeight="bold"
        fill="#FFFFFF"
      >
        {label}
      </text>
    </g>
  );
}

function CoinSvg({
  cx,
  cy,
  r,
  bg,
  border,
  textColor,
  label,
}: {
  cx: number;
  cy: number;
  r: number;
  bg: string;
  border: string;
  textColor: string;
  label: string;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={bg} stroke={border} strokeWidth="3" />
      <circle cx={cx} cy={cy} r={r - 5} fill="none" stroke={border} strokeWidth="1" strokeDasharray="3 2" />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="bold" fill={textColor}>
        {label}
      </text>
    </g>
  );
}

function PencilIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="10" width="12" height="34" rx="1" fill="#FACC15" stroke="#92400E" strokeWidth="1.5" />
      <rect x="0" y="4" width="12" height="6" rx="2" fill="#F472B6" stroke="#92400E" strokeWidth="1.5" />
      <polygon points="0,44 12,44 6,54" fill="#FDE68A" stroke="#92400E" strokeWidth="1.5" />
      <polygon points="4,50 8,50 6,54" fill="#1E293B" />
    </g>
  );
}

function CrossOut({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x + w} y2={y + h} stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
      <line x1={x + w} y1={y} x2={x} y2={y + h} stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

export function renderMathSvg(visual: VisualKey, className: string): ReactNode | null {
  switch (visual) {
    case 'mtk_8_pensil':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gambar 8 pensil">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEFCE8" />
          {[36, 84, 132, 180].map((x) => (
            <g key={x}>
              <PencilIcon x={x} y={14} />
              <PencilIcon x={x} y={86} />
            </g>
          ))}
        </svg>
      );

    case 'mtk_6_motor':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gambar 6 mainan motor">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          {[34, 102, 170].map((x) =>
            [38, 102].map((y) => (
              <g key={`${x}-${y}`} transform={`translate(${x}, ${y})`}>
                <circle cx="8" cy="24" r="8" fill="#1E293B" />
                <circle cx="32" cy="24" r="8" fill="#1E293B" />
                <path d="M8 24 L16 10 H28 L34 24" stroke="#DC2626" strokeWidth="4" fill="none" strokeLinecap="round" />
                <rect x="14" y="6" width="12" height="5" rx="2" fill="#0F766E" />
                <line x1="27" y1="4" x2="32" y2="12" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
              </g>
            ))
          )}
        </svg>
      );

    case 'mtk_4_ember':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gambar 4 ember">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          {[22, 74, 126, 178].map((x) => (
            <g key={x} transform={`translate(${x}, 48)`}>
              <path d="M6 12 Q20 -4 34 12" fill="none" stroke="#475569" strokeWidth="2.5" />
              <polygon points="4,14 36,14 31,58 9,58" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
              <rect x="2" y="10" width="36" height="6" rx="2" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.5" />
            </g>
          ))}
        </svg>
      );

    case 'mtk_5_batu':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gambar 5 batu">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          {[
            { cx: 56, cy: 56 },
            { cx: 120, cy: 56 },
            { cx: 184, cy: 56 },
            { cx: 88, cy: 112 },
            { cx: 152, cy: 112 },
          ].map((b, i) => (
            <ellipse
              key={i}
              cx={b.cx}
              cy={b.cy}
              rx="22"
              ry="16"
              fill="#94A3B8"
              stroke="#475569"
              strokeWidth="2.5"
            />
          ))}
        </svg>
      );

    case 'mtk_6_bunga':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Gambar 6 bunga">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          {[50, 120, 190].map((cx) =>
            [46, 114].map((cy) => (
              <g key={`${cx}-${cy}`} transform={`translate(${cx}, ${cy})`}>
                <circle cx="0" cy="-12" r="8" fill="#F43F5E" />
                <circle cx="12" cy="-3" r="8" fill="#F43F5E" />
                <circle cx="8" cy="11" r="8" fill="#F43F5E" />
                <circle cx="-8" cy="11" r="8" fill="#F43F5E" />
                <circle cx="-12" cy="-3" r="8" fill="#F43F5E" />
                <circle cx="0" cy="0" r="7" fill="#FACC15" />
              </g>
            ))
          )}
        </svg>
      );

    case 'mtk_tambah_2_1':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Penjumlahan 2 apel ditambah 1 apel">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {[40, 82].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="84" r="16" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
              <path d={`M${cx} 68 Q${cx + 6} 58 ${cx + 12} 64`} stroke="#16A34A" strokeWidth="3" fill="none" />
            </g>
          ))}
          <text x="122" y="94" textAnchor="middle" fontSize="34" fontWeight="bold" fill="#0F766E">
            +
          </text>
          <circle cx="164" cy="84" r="16" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <path d="M164 68 Q170 58 176 64" stroke="#16A34A" strokeWidth="3" fill="none" />
          <text x="206" y="94" textAnchor="middle" fontSize="28" fontWeight="bold" fill="#0F172A">
            = ?
          </text>
        </svg>
      );

    case 'mtk_tambah_3_2':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Penjumlahan 3 bintang ditambah 2 bintang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          {[36, 76, 56].map((cx, i) => {
            const cy = i < 2 ? 56 : 98;
            return (
              <polygon
                key={i}
                points={`${cx},${cy - 14} ${cx + 4},${cy - 4} ${cx + 14},${cy - 4} ${cx + 6},${cy + 3} ${cx + 9},${cy + 13} ${cx},${cy + 7} ${cx - 9},${cy + 13} ${cx - 6},${cy + 3} ${cx - 14},${cy - 4} ${cx - 4},${cy - 4}`}
                fill="#FACC15"
                stroke="#B45309"
                strokeWidth="1.5"
              />
            );
          })}
          <text x="114" y="88" textAnchor="middle" fontSize="32" fontWeight="bold" fill="#0F766E">
            +
          </text>
          {[150, 184].map((cx) => (
            <polygon
              key={cx}
              points={`${cx},62 ${cx + 4},72 ${cx + 14},72 ${cx + 6},79 ${cx + 9},89 ${cx},83 ${cx - 9},89 ${cx - 6},79 ${cx - 14},72 ${cx - 4},72`}
              fill="#FACC15"
              stroke="#B45309"
              strokeWidth="1.5"
            />
          ))}
          <text x="218" y="86" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#0F172A">
            = ?
          </text>
        </svg>
      );

    case 'mtk_uang_3000':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Uang Rp 2.000 dan Rp 1.000">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <BanknoteSvg x={24} y={24} w={192} h={50} bg="#64748B" border="#334155" label="Rp 2.000" />
          <BanknoteSvg x={24} y={86} w={192} h={50} bg="#84CC16" border="#3F6212" label="Rp 1.000" />
        </svg>
      );

    case 'mtk_uang_4000':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Dua lembar uang Rp 2.000">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <BanknoteSvg x={24} y={24} w={192} h={50} bg="#64748B" border="#334155" label="Rp 2.000" />
          <BanknoteSvg x={24} y={86} w={192} h={50} bg="#64748B" border="#334155" label="Rp 2.000" />
        </svg>
      );

    case 'mtk_uang_6000':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Uang Rp 5.000 dan Rp 1.000">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <BanknoteSvg x={24} y={24} w={192} h={50} bg="#D97706" border="#92400E" label="Rp 5.000" />
          <BanknoteSvg x={24} y={86} w={192} h={50} bg="#84CC16" border="#3F6212" label="Rp 1.000" />
        </svg>
      );

    case 'mtk_uang_7000':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Uang Rp 5.000 dan Rp 2.000">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <BanknoteSvg x={24} y={24} w={192} h={50} bg="#D97706" border="#92400E" label="Rp 5.000" />
          <BanknoteSvg x={24} y={86} w={192} h={50} bg="#64748B" border="#334155" label="Rp 2.000" />
        </svg>
      );

    case 'mtk_uang_1400':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Koin Rp 1.000, Rp 200, dan Rp 200">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <CoinSvg cx={56} cy={80} r={32} bg="#E2E8F0" border="#475569" textColor="#0F172A" label="Rp 1.000" />
          <CoinSvg cx={128} cy={80} r={26} bg="#E2E8F0" border="#475569" textColor="#0F172A" label="Rp 200" />
          <CoinSvg cx={190} cy={80} r={26} bg="#E2E8F0" border="#475569" textColor="#0F172A" label="Rp 200" />
        </svg>
      );

    case 'mtk_uang_2500':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Uang Rp 2.000 dan koin Rp 500">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          <BanknoteSvg x={16} y={54} w={132} h={52} bg="#64748B" border="#334155" label="Rp 2.000" />
          <CoinSvg cx={190} cy={80} r={30} bg="#FDE047" border="#A16207" textColor="#713F12" label="Rp 500" />
        </svg>
      );

    case 'mtk_timbangan_berat':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Timbangan Berat">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          <ellipse cx="120" cy="38" rx="48" ry="10" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
          <rect x="114" y="46" width="12" height="18" fill="#475569" />
          <rect x="76" y="62" width="88" height="72" rx="10" fill="#0F766E" stroke="#115E59" strokeWidth="2.5" />
          <circle cx="120" cy="98" r="24" fill="#FFFFFF" stroke="#115E59" strokeWidth="2" />
          <line x1="120" y1="98" x2="132" y2="82" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <circle cx="120" cy="98" r="3" fill="#0F172A" />
        </svg>
      );

    case 'mtk_timbangan_orang':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Timbangan Badan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="58" y="24" width="124" height="112" rx="16" fill="#0284C7" stroke="#0369A1" strokeWidth="3" />
          <rect x="92" y="34" width="56" height="22" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <text x="120" y="49" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0F172A">
            32 kg
          </text>
          {/* Left & right footprints */}
          <ellipse cx="94" cy="96" rx="12" ry="22" fill="#BAE6FD" />
          <ellipse cx="146" cy="96" rx="12" ry="22" fill="#BAE6FD" />
        </svg>
      );

    case 'mtk_berat_telur_1kg':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Timbangan telur menunjukkan 1 kg">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <ellipse cx="120" cy="48" rx="48" ry="12" fill="#D97706" />
          {[96, 112, 128, 144].map((x) => (
            <ellipse key={x} cx={x} cy="40" rx="9" ry="12" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
          ))}
          <rect x="114" y="58" width="12" height="12" fill="#475569" />
          <rect x="76" y="70" width="88" height="68" rx="10" fill="#0F766E" stroke="#115E59" strokeWidth="2.5" />
          <circle cx="120" cy="104" r="24" fill="#FFFFFF" />
          <text x="120" y="109" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#DC2626">
            1 kg
          </text>
        </svg>
      );

    case 'mtk_penggaris':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Penggaris">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEFCE8" />
          <rect x="20" y="56" width="200" height="48" rx="4" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
          {Array.from({ length: 13 }, (_, i) => {
            const x = 32 + i * 14.5;
            return (
              <g key={i}>
                <line x1={x} y1="56" x2={x} y2={i % 2 === 0 ? 74 : 68} stroke="#0F172A" strokeWidth="2" />
                {i % 2 === 0 && (
                  <text x={x} y="90" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0F172A">
                    {i}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      );

    case 'mtk_termometer':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Ilustrasi Termometer">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          <rect x="108" y="20" width="24" height="92" rx="12" fill="#FFFFFF" stroke="#475569" strokeWidth="3" />
          <circle cx="120" cy="120" r="20" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <rect x="115" y="48" width="10" height="68" fill="#EF4444" />
          {[36, 52, 68, 84, 100].map((y) => (
            <line key={y} x1="132" y1={y} x2="144" y2={y} stroke="#475569" strokeWidth="2" />
          ))}
        </svg>
      );

    case 'mtk_panjang_12cm':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Pensil diukur sepanjang 12 cm">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F8FAFC" />
          {/* Pencil from x=24 (0 cm) to x=168 (12 cm) */}
          <rect x="24" y="42" width="128" height="16" fill="#0284C7" stroke="#0F172A" strokeWidth="1.5" />
          <polygon points="152,42 152,58 168,50" fill="#FDE68A" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="24" y1="62" x2="24" y2="76" stroke="#DC2626" strokeWidth="2" strokeDasharray="3 2" />
          <line x1="168" y1="54" x2="168" y2="76" stroke="#DC2626" strokeWidth="2" strokeDasharray="3 2" />
          {/* Ruler 0 to 15 cm (12px per cm) */}
          <rect x="16" y="76" width="208" height="46" rx="4" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
          {[0, 3, 6, 9, 12, 15].map((cm) => {
            const x = 24 + cm * 12;
            return (
              <g key={cm}>
                <line x1={x} y1="76" x2={x} y2="94" stroke="#0F172A" strokeWidth="2.5" />
                <text x={x} y="110" textAnchor="middle" fontSize="11" fontWeight="bold" fill={cm === 12 ? '#DC2626' : '#0F172A'}>
                  {cm}
                </text>
              </g>
            );
          })}
        </svg>
      );

    case 'mtk_kecepatan_80':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Speedometer menunjukkan 80 km/jam">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#0F172A" />
          <circle cx="120" cy="88" r="62" fill="#1E293B" stroke="#94A3B8" strokeWidth="3" />
          <text x="64" y="102" fontSize="12" fontWeight="bold" fill="#FFFFFF">40</text>
          <text x="114" y="46" fontSize="13" fontWeight="bold" fill="#FACC15">80</text>
          <text x="162" y="102" fontSize="12" fontWeight="bold" fill="#FFFFFF">120</text>
          <line x1="120" y1="88" x2="120" y2="50" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
          <circle cx="120" cy="88" r="6" fill="#FFFFFF" />
          <rect x="82" y="106" width="76" height="20" rx="4" fill="#FFFFFF" />
          <text x="120" y="120" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0F172A">
            80 km/jam
          </text>
        </svg>
      );

    case 'mtk_lama_belajar_2jam':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Belajar dari pukul 19.00 hingga 21.00">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="18" y="42" width="78" height="46" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <text x="57" y="71" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#0F766E">19.00</text>
          <path d="M104 65 H132" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <polygon points="128,58 140,65 128,72" fill="#D97706" />
          <rect x="144" y="42" width="78" height="46" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <text x="183" y="71" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#0F766E">21.00</text>
          <rect x="52" y="106" width="136" height="30" rx="8" fill="#0F766E" />
          <text x="120" y="126" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#FFFFFF">
            Lama Belajar = ? jam
          </text>
        </svg>
      );

    case 'mtk_jam_dinding':
      return <AnalogClockSvg hour={9} minute={0} className={className} label="Ilustrasi Jam Dinding" />;
    case 'mtk_jam_1':
      return <AnalogClockSvg hour={1} minute={0} className={className} label="Jam menunjukkan pukul 1" />;
    case 'mtk_jam_2':
      return <AnalogClockSvg hour={2} minute={0} className={className} label="Jam menunjukkan pukul 2" />;
    case 'mtk_jam_3':
      return <AnalogClockSvg hour={3} minute={0} className={className} label="Jam menunjukkan pukul 3" />;
    case 'mtk_jam_5':
      return <AnalogClockSvg hour={5} minute={0} className={className} label="Jam menunjukkan pukul 5" />;
    case 'mtk_jam_0600':
      return <AnalogClockSvg hour={6} minute={0} className={className} label="Jam menunjukkan pukul 06.00" />;
    case 'mtk_jam_7':
      return <AnalogClockSvg hour={7} minute={0} className={className} label="Jam menunjukkan pukul 7" />;
    case 'mtk_jam_0730':
      return <AnalogClockSvg hour={7} minute={30} className={className} label="Jam menunjukkan pukul 07.30" />;
    case 'mtk_jam_8':
      return <AnalogClockSvg hour={8} minute={0} className={className} label="Jam menunjukkan pukul 8" />;
    case 'mtk_jam_9':
      return <AnalogClockSvg hour={9} minute={0} className={className} label="Jam menunjukkan pukul 9" />;

    case 'mtk_bangun_persegi_panjang':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Bangun datar persegi panjang">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F0FDFA" />
          <rect x="30" y="30" width="140" height="70" fill="#0F766E" stroke="#115E59" strokeWidth="3" />
        </svg>
      );

    case 'mtk_bangun_segitiga':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Bangun datar segitiga">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FFFBEB" />
          <polygon points="100,20 40,108 160,108" fill="#D97706" stroke="#92400E" strokeWidth="3" />
        </svg>
      );

    case 'mtk_bangun_lingkaran':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Bangun datar lingkaran">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#EFF6FF" />
          <circle cx="100" cy="65" r="44" fill="#0284C7" stroke="#0369A1" strokeWidth="3" />
        </svg>
      );

    case 'mtk_uang_2000_card':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Uang Rp 2.000">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#F8FAFC" />
          <BanknoteSvg x={16} y={26} w={168} h={78} bg="#64748B" border="#334155" label="Rp 2.000" />
        </svg>
      );

    case 'mtk_uang_5000_card':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Uang Rp 5.000">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FFFBEB" />
          <BanknoteSvg x={16} y={26} w={168} h={78} bg="#D97706" border="#92400E" label="Rp 5.000" />
        </svg>
      );

    case 'mtk_uang_10000_card':
      return (
        <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Uang Rp 10.000">
          <rect x="0" y="0" width="200" height="130" rx="10" fill="#FAF5FF" />
          <BanknoteSvg x={16} y={26} w={168} h={78} bg="#7E22CE" border="#581C87" label="Rp 10.000" />
        </svg>
      );

    case 'mtk_kurang_5_3':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Pengurangan 5 balon dikurangi 3">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          {[36, 78, 120, 162, 204].map((cx, idx) => (
            <g key={cx}>
              <ellipse cx={cx} cy="62" rx="14" ry="18" fill={idx >= 2 ? '#FCA5A5' : '#0284C7'} stroke="#0F172A" strokeWidth="1.5" />
              <line x1={cx} y1="80" x2={cx} y2="108" stroke="#475569" strokeWidth="2" />
              {idx >= 2 && <CrossOut x={cx - 14} y={44} w={28} h={36} />}
            </g>
          ))}
          <text x="120" y="140" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#0F172A">
            5 − 3 = ?
          </text>
        </svg>
      );

    case 'mtk_kurang_4_1':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Pengurangan 4 bola dikurangi 1">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDF4" />
          {[42, 94, 146, 198].map((cx, idx) => (
            <g key={cx}>
              <circle cx={cx} cy="68" r="18" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
              <polygon points={`${cx},58 ${cx + 8},64 ${cx + 5},74 ${cx - 5},74 ${cx - 8},64`} fill="#1E293B" />
              {idx === 3 && <CrossOut x={cx - 18} y={50} w={36} h={36} />}
            </g>
          ))}
          <text x="120" y="132" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#0F172A">
            4 − 1 = ?
          </text>
        </svg>
      );

    case 'mtk_banding_kue_apel':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Perbandingan 4 kue dan 6 apel">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          <rect x="12" y="14" width="102" height="132" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="126" y="14" width="102" height="132" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <text x="63" y="34" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0F766E">Kue (4)</text>
          {[44, 82].map((x) =>
            [62, 108].map((y) => (
              <g key={`${x}-${y}`}>
                <polygon points={`${x - 10},${y} ${x + 10},${y} ${x + 7},${y + 14} ${x - 7},${y + 14}`} fill="#D97706" />
                <ellipse cx={x} cy={y} rx="12" ry="7" fill="#F472B6" />
              </g>
            ))
          )}
          <text x="177" y="34" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#DC2626">Apel (6)</text>
          {[148, 177, 206].map((x) =>
            [64, 110].map((y) => (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} r="10" fill="#EF4444" />
                <line x1={x} y1={y - 10} x2={x + 3} y2={y - 15} stroke="#16A34A" strokeWidth="2.5" />
              </g>
            ))
          )}
        </svg>
      );

    case 'mtk_banding_pensil_penghapus':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Perbandingan 5 pensil dan 3 penghapus">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          <rect x="12" y="14" width="102" height="132" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="126" y="14" width="102" height="132" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <text x="63" y="34" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0F766E">Pensil (5)</text>
          {[22, 40, 58, 76, 94].map((x) => (
            <PencilIcon key={x} x={x} y={54} />
          ))}
          <text x="177" y="34" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0284C7">Penghapus (3)</text>
          {[62, 92, 122].map((y) => (
            <rect key={y} x="152" y={y} width="50" height="18" rx="4" fill="#F472B6" stroke="#9D174D" strokeWidth="1.5" />
          ))}
        </svg>
      );

    case 'mtk_urutan_bilangan_5':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Urutan bilangan 3, 4, titik-titik, 6, 7">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#F0FDFA" />
          {[
            { x: 16, text: '3', blank: false },
            { x: 58, text: '4', blank: false },
            { x: 100, text: '...', blank: true },
            { x: 142, text: '6', blank: false },
            { x: 184, text: '7', blank: false },
          ].map((box) => (
            <g key={box.x}>
              <rect
                x={box.x}
                y="54"
                width="36"
                height="48"
                rx="8"
                fill={box.blank ? '#FEF08A' : '#FFFFFF'}
                stroke={box.blank ? '#DC2626' : '#0F766E'}
                strokeWidth="3"
              />
              <text
                x={box.x + 18}
                y="86"
                textAnchor="middle"
                fontSize="20"
                fontWeight="bold"
                fill={box.blank ? '#DC2626' : '#0F172A'}
              >
                {box.text}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'mtk_isian_kurang_5_2':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="5 apel dikurangi 2 apel">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FEF2F2" />
          {[36, 78, 120, 162, 204].map((cx, idx) => (
            <g key={cx}>
              <circle cx={cx} cy="68" r="15" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
              <path d={`M${cx} 53 Q${cx + 5} 44 ${cx + 10} 49`} stroke="#16A34A" strokeWidth="2.5" fill="none" />
              {idx >= 3 && <CrossOut x={cx - 14} y={52} w={28} h={32} />}
            </g>
          ))}
          <text x="120" y="130" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#0F172A">
            5 − 2 = ....
          </text>
        </svg>
      );

    case 'mtk_isian_kurang_6_2':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="6 bintang dikurangi 2 bintang">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#EFF6FF" />
          {[32, 68, 104, 140, 176, 212].map((cx, idx) => (
            <g key={cx}>
              <polygon
                points={`${cx},50 ${cx + 4},60 ${cx + 14},60 ${cx + 6},67 ${cx + 9},77 ${cx},71 ${cx - 9},77 ${cx - 6},67 ${cx - 14},60 ${cx - 4},60`}
                fill="#FACC15"
                stroke="#B45309"
                strokeWidth="1.5"
              />
              {idx >= 4 && <CrossOut x={cx - 12} y={48} w={24} h={30} />}
            </g>
          ))}
          <text x="120" y="128" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#0F172A">
            6 − 2 = ....
          </text>
        </svg>
      );

    case 'mtk_isian_kurang_4_2':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="4 jeruk dikurangi 2 jeruk">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FFFBEB" />
          {[45, 95, 145, 195].map((cx, idx) => (
            <g key={cx}>
              <circle cx={cx} cy="68" r="16" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
              <circle cx={cx} cy="52" r="3" fill="#16A34A" />
              {idx >= 2 && <CrossOut x={cx - 14} y={52} w={28} h={32} />}
            </g>
          ))}
          <text x="120" y="130" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#0F172A">
            4 − 2 = ....
          </text>
        </svg>
      );

    case 'mtk_isian_kurang_7_3':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="7 permen dikurangi 3 permen">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#FAF5FF" />
          {[28, 59, 90, 121, 152, 183, 214].map((cx, idx) => (
            <g key={cx}>
              <polygon points={`${cx - 12},60 ${cx - 5},68 ${cx - 12},76`} fill="#EC4899" />
              <polygon points={`${cx + 12},60 ${cx + 5},68 ${cx + 12},76`} fill="#EC4899" />
              <circle cx={cx} cy="68" r="9" fill="#F43F5E" />
              {idx >= 4 && <CrossOut x={cx - 10} y={54} w={20} h={28} />}
            </g>
          ))}
          <text x="120" y="130" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#0F172A">
            7 − 3 = ....
          </text>
        </svg>
      );

    case 'mtk_isian_tambah_4_3':
      return (
        <svg viewBox="0 0 240 160" className={className} role="img" aria-label="4 ikan ditambah 3 ikan">
          <rect x="0" y="0" width="240" height="160" rx="12" fill="#E0F2FE" />
          {[
            { cx: 40, cy: 52, color: '#F97316' },
            { cx: 82, cy: 52, color: '#F97316' },
            { cx: 40, cy: 90, color: '#F97316' },
            { cx: 82, cy: 90, color: '#F97316' },
            { cx: 158, cy: 52, color: '#0284C7' },
            { cx: 200, cy: 52, color: '#0284C7' },
            { cx: 179, cy: 90, color: '#0284C7' },
          ].map((f, idx) => (
            <g key={idx}>
              <ellipse cx={f.cx} cy={f.cy} rx="12" ry="8" fill={f.color} />
              <polygon points={`${f.cx - 12},${f.cy} ${f.cx - 20},${f.cy - 6} ${f.cx - 20},${f.cy + 6}`} fill={f.color} />
            </g>
          ))}
          <text x="120" y="78" textAnchor="middle" fontSize="28" fontWeight="bold" fill="#0F766E">
            +
          </text>
          <text x="120" y="136" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#0F172A">
            4 + 3 = ....
          </text>
        </svg>
      );

    default:
      return null;
  }
}

export const MATH_SVG_CAPTIONS: Partial<Record<VisualKey, string>> = {
  mtk_8_pensil: 'Hitung banyaknya gambar pensil di atas',
  mtk_6_motor: 'Hitung banyaknya gambar mainan motor di atas',
  mtk_4_ember: 'Hitung banyaknya gambar ember di atas',
  mtk_5_batu: 'Hitung banyaknya gambar batu di atas',
  mtk_6_bunga: 'Hitung banyaknya gambar bunga di atas',
  mtk_tambah_2_1: 'Hitung hasil penjumlahan gambar apel',
  mtk_tambah_3_2: 'Hitung hasil penjumlahan gambar bintang',
  mtk_uang_3000: 'Hitung jumlah nilai pecahan uang kertas',
  mtk_uang_4000: 'Hitung jumlah nilai pecahan uang kertas',
  mtk_uang_6000: 'Hitung jumlah nilai pecahan uang kertas',
  mtk_uang_7000: 'Hitung jumlah nilai pecahan uang kertas',
  mtk_uang_1400: 'Hitung jumlah nilai uang logam',
  mtk_uang_2500: 'Hitung jumlah nilai uang kertas dan uang logam',
  mtk_timbangan_berat: 'Timbangan — alat untuk mengukur berat benda',
  mtk_timbangan_orang: 'Timbangan badan — alat untuk menimbang berat orang',
  mtk_berat_telur_1kg: 'Perhatikan angka berat telur pada timbangan',
  mtk_penggaris: 'Penggaris — alat untuk mengukur panjang benda',
  mtk_termometer: 'Termometer — alat untuk mengukur suhu',
  mtk_panjang_12cm: 'Lihat ujung pensil pada skala penggaris (cm)',
  mtk_kecepatan_80: 'Speedometer menunjukkan angka 80 km/jam',
  mtk_lama_belajar_2jam: 'Hitung selisih waktu dari 19.00 hingga 21.00',
  mtk_jam_dinding: 'Jam dinding — alat untuk mengetahui waktu',
  mtk_jam_1: 'Jarum pendek di angka 1, jarum panjang di angka 12',
  mtk_jam_2: 'Jarum pendek di angka 2, jarum panjang di angka 12',
  mtk_jam_3: 'Jarum pendek di angka 3, jarum panjang di angka 12',
  mtk_jam_5: 'Jarum pendek di angka 5, jarum panjang di angka 12',
  mtk_jam_0600: 'Jarum pendek di angka 6, jarum panjang di angka 12',
  mtk_jam_7: 'Jarum pendek di angka 7, jarum panjang di angka 12',
  mtk_jam_0730: 'Jarum pendek antara 7 & 8, jarum panjang di angka 6',
  mtk_jam_8: 'Jarum pendek di angka 8, jarum panjang di angka 12',
  mtk_jam_9: 'Jarum pendek di angka 9, jarum panjang di angka 12',
  mtk_kurang_5_3: 'Hitung sisa balon yang tidak dicoret',
  mtk_kurang_4_1: 'Hitung sisa bola yang tidak dicoret',
  mtk_banding_kue_apel: 'Bandingkan banyak kue (4) dengan banyak apel (6)',
  mtk_banding_pensil_penghapus: 'Bandingkan banyak pensil (5) dengan banyak penghapus (3)',
  mtk_urutan_bilangan_5: 'Lengkapi urutan bilangan setelah 4 dan sebelum 6',
  mtk_isian_kurang_5_2: 'Hitung sisa apel yang tidak dicoret (5 − 2)',
  mtk_isian_kurang_6_2: 'Hitung sisa bintang yang tidak dicoret (6 − 2)',
  mtk_isian_kurang_4_2: 'Hitung sisa jeruk yang tidak dicoret (4 − 2)',
  mtk_isian_kurang_7_3: 'Hitung sisa permen yang tidak dicoret (7 − 3)',
  mtk_isian_tambah_4_3: 'Hitung jumlah seluruh ikan (4 + 3)',
};
