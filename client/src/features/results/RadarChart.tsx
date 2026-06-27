import {
  Radar,
  RadarChart as RechartRadar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import { useArenaStore } from '../../stores/arena';
import { DIMS } from '../../data/questions';

const COLORS = ['#3b82f6', '#22c55e', '#a855f7', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4', '#84cc16'];

export function RadarChart() {
  const entries = useArenaStore((s) => s.entries);
  const revealed = useArenaStore((s) => s.revealed);

  const models = [...new Set(entries.map((e) => e.model))];

  if (models.length === 0) {
    return (
      <div className="text-center py-20">
        <i className="ri-pie-chart-line text-4xl text-gray-600 mb-4" />
        <h2 className="text-xl font-bold text-gray-400">暂无数据</h2>
        <p className="text-gray-500 mt-2">请先添加评测条目</p>
      </div>
    );
  }

  const data = DIMS.map((dim) => {
    const point: Record<string, string | number> = { dimension: dim.name, fullMark: 100 };
    models.forEach((model) => {
      const dimEntries = entries.filter(
        (e) => e.model === model && e.dim === dim.id && e.score
      );
      point[model] = dimEntries.length > 0
        ? Math.round(
            dimEntries.reduce((sum, e) => sum + (e.score?.total_score || 0), 0) / dimEntries.length
          )
        : 0;
    });
    return point;
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">雷达图</h1>

      <div className="bg-gray-900/50 rounded-xl border border-gray-800 p-6">
        <div className="w-full h-[500px]">
          <ResponsiveContainer>
            <RechartRadar data={data}>
              <PolarGrid stroke="#374151" />
              <PolarAngleAxis
                dataKey="dimension"
                tick={{ fill: '#9ca3af', fontSize: 12 }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={{ fill: '#6b7280', fontSize: 10 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#f3f4f6',
                }}
              />
              {models.map((model, i) => (
                <Radar
                  key={model}
                  name={revealed ? model : `#${String(i + 1).padStart(3, '0')}`}
                  dataKey={model}
                  stroke={COLORS[i % COLORS.length]}
                  fill={COLORS[i % COLORS.length]}
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
              ))}
              <Legend
                wrapperStyle={{ color: '#9ca3af' }}
              />
            </RechartRadar>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
