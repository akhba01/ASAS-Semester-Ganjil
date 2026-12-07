import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export interface CategoryProgressItem {
  topic: string;
  isCorrect: boolean;
}

interface CategoryChartRow {
  category: string;
  correct: number;
  total: number;
  percentage: number;
  summaryLabel: string;
}

interface CategoryProgressChartProps {
  items: CategoryProgressItem[];
  subjectLabel: string;
  highContrast?: boolean;
}

function buildCategoryData(items: CategoryProgressItem[]): CategoryChartRow[] {
  const buckets = new Map<string, { correct: number; total: number }>();

  for (const item of items) {
    const key = item.topic.trim() || 'Umum';
    const current = buckets.get(key) ?? { correct: 0, total: 0 };
    current.total += 1;
    if (item.isCorrect) current.correct += 1;
    buckets.set(key, current);
  }

  return Array.from(buckets.entries()).map(([category, stats]) => {
    const percentage =
      stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    return {
      category,
      correct: stats.correct,
      total: stats.total,
      percentage,
      summaryLabel: `${percentage}% (${stats.correct}/${stats.total})`,
    };
  });
}

function getBarFill(percentage: number, highContrast: boolean): string {
  if (highContrast) return '#000000';
  if (percentage >= 75) return '#0f766e';
  if (percentage >= 50) return '#d97706';
  return '#dc2626';
}

export function CategoryProgressChart({
  items,
  subjectLabel,
  highContrast = false,
}: CategoryProgressChartProps) {
  const data = buildCategoryData(items);
  if (data.length === 0) return null;

  const chartHeight = Math.max(240, data.length * 40 + 24);

  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 print-break-inside-avoid">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">
            Grafik Jawaban Benar per Kategori ({subjectLabel})
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Persentase ketepatan jawabanmu di setiap topik soal untuk mengetahui
            materi yang sudah dikuasai dan yang perlu diulang.
          </p>
        </div>

        {!highContrast && (
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-teal-700" aria-hidden="true" />
              &ge; 75% Dikuasai
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-amber-600" aria-hidden="true" />
              50–74% Latihan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-red-600" aria-hidden="true" />
              &lt; 50% Bimbingan
            </span>
          </div>
        )}
      </div>

      <div
        className="mt-5 w-full"
        style={{ height: chartHeight }}
        role="img"
        aria-label={`Grafik batang persentase jawaban benar per kategori soal ${subjectLabel}`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 6, right: 78, left: 6, bottom: 6 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={false}
              stroke={highContrast ? '#94a3b8' : '#e2e8f0'}
            />
            <XAxis
              type="number"
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickFormatter={(val) => `${val}%`}
              tick={{
                fill: highContrast ? '#000000' : '#475569',
                fontSize: 12,
              }}
              axisLine={{ stroke: highContrast ? '#000000' : '#cbd5e1' }}
              tickLine={{ stroke: highContrast ? '#000000' : '#cbd5e1' }}
            />
            <YAxis
              type="category"
              dataKey="category"
              width={158}
              tick={{
                fill: highContrast ? '#000000' : '#0f172a',
                fontSize: 12,
                fontWeight: 600,
              }}
              axisLine={{ stroke: highContrast ? '#000000' : '#cbd5e1' }}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: highContrast ? '#fef08a' : '#f8fafc' }}
              content={({ active, payload }) => {
                if (!active || !payload || payload.length === 0) return null;
                const row = payload[0].payload as CategoryChartRow;
                return (
                  <div
                    className={`rounded-xl border px-3.5 py-2.5 text-xs shadow-md ${
                      highContrast
                        ? 'border-black bg-white text-black'
                        : 'border-slate-200 bg-white text-slate-800'
                    }`}
                  >
                    <p className="font-bold text-slate-900">{row.category}</p>
                    <p className="mt-1 tabular-nums">
                      Benar: <strong>{row.correct}</strong> dari{' '}
                      <strong>{row.total}</strong> soal ({row.percentage}%)
                    </p>
                  </div>
                );
              }}
            />
            <Bar
              dataKey="percentage"
              barSize={22}
              radius={[0, 6, 6, 0]}
              background={{
                fill: highContrast ? '#fef08a' : '#f1f5f9',
                radius: 6,
              }}
            >
              <LabelList
                dataKey="summaryLabel"
                position="right"
                style={{
                  fill: highContrast ? '#000000' : '#0f172a',
                  fontSize: 11.5,
                  fontWeight: 700,
                }}
              />
              {data.map((entry) => (
                <Cell
                  key={entry.category}
                  fill={getBarFill(entry.percentage, highContrast)}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
