import { useArenaStore } from '../../stores/arena';
import { DIMS } from '../../data/questions';

export function CompareTable() {
  const entries = useArenaStore((s) => s.entries);
  const revealed = useArenaStore((s) => s.revealed);

  // Group by model
  const models = [...new Set(entries.map((e) => e.model))];

  if (models.length === 0) {
    return (
      <div className="text-center py-20">
        <i className="ri-table-line text-4xl text-gray-600 mb-4" />
        <h2 className="text-xl font-bold text-gray-400">暂无数据</h2>
        <p className="text-gray-500 mt-2">请先添加评测条目</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">对比表格</h1>

      <div className="overflow-x-auto rounded-lg border border-gray-800">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-900">
              <th className="p-3 text-left text-gray-400 font-medium sticky left-0 bg-gray-900">模型</th>
              {DIMS.map((dim) => (
                <th key={dim.id} className="p-3 text-center text-gray-400 font-medium min-w-[100px]">
                  <div className="flex flex-col items-center gap-1">
                    <i className={dim.icon} style={{ color: dim.color }} />
                    <span className="text-xs">{dim.name}</span>
                  </div>
                </th>
              ))}
              <th className="p-3 text-center text-gray-400 font-medium">总分</th>
            </tr>
          </thead>
          <tbody>
            {models.map((model, idx) => {
              const modelEntries = entries.filter((e) => e.model === model);
              const dimScores = DIMS.map((dim) => {
                const dimEntries = modelEntries.filter(
                  (e) => e.dim === dim.id && e.score
                );
                if (dimEntries.length === 0) return null;
                return Math.round(
                  dimEntries.reduce((sum, e) => sum + (e.score?.total_score || 0), 0) / dimEntries.length
                );
              });

              const totalScore = dimScores.filter((s) => s !== null);
              const avgTotal = totalScore.length > 0
                ? Math.round(totalScore.reduce((a, b) => a! + b!, 0)! / totalScore.length)
                : null;

              return (
                <tr key={model} className="border-t border-gray-800 hover:bg-gray-900/50 transition-colors">
                  <td className="p-3 font-medium sticky left-0 bg-gray-950">
                    {revealed ? model : `#${String(idx + 1).padStart(3, '0')}`}
                  </td>
                  {dimScores.map((score, i) => (
                    <td key={DIMS[i].id} className="p-3 text-center">
                      {score !== null ? (
                        <span className={score >= 80 ? 'text-green-400' : score >= 60 ? 'text-yellow-400' : 'text-red-400'}>
                          {score}
                        </span>
                      ) : (
                        <span className="text-gray-600">-</span>
                      )}
                    </td>
                  ))}
                  <td className="p-3 text-center font-bold">
                    {avgTotal !== null ? (
                      <span className={avgTotal >= 80 ? 'text-green-400' : avgTotal >= 60 ? 'text-yellow-400' : 'text-red-400'}>
                        {avgTotal}
                      </span>
                    ) : (
                      <span className="text-gray-600">-</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
