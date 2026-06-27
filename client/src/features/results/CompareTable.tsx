import { useState, useMemo } from 'react';
import { useArenaStore } from '../../stores/arena';
import { DIMS } from '../../data/questions';

type SortKey = 'model' | 'total' | string;

export function CompareTable() {
  const entries = useArenaStore((s) => s.entries);
  const revealed = useArenaStore((s) => s.revealed);
  const [sortKey, setSortKey] = useState<SortKey>('total');
  const [sortAsc, setSortAsc] = useState(false);
  const [filterDim, setFilterDim] = useState<string>('all');

  // Group by model
  const models = useMemo(() => [...new Set(entries.map((e) => e.model))], [entries]);

  // Calculate scores per model
  const modelScores = useMemo(() => {
    return models.map((model, idx) => {
      const modelEntries = entries.filter((e) => e.model === model);
      const dimScores: Record<string, number | null> = {};

      DIMS.forEach((dim) => {
        const dimEntries = modelEntries.filter((e) => e.dim === dim.id && e.score);
        dimScores[dim.id] = dimEntries.length > 0
          ? Math.round(
              dimEntries.reduce((sum, e) => sum + (e.score?.total_score || 0), 0) / dimEntries.length
            )
          : null;
      });

      const validScores = Object.values(dimScores).filter((s) => s !== null) as number[];
      const totalScore = validScores.length > 0
        ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length)
        : null;

      return {
        model,
        idx,
        dimScores,
        totalScore,
        entryCount: modelEntries.length,
      };
    });
  }, [models, entries]);

  // Sort
  const sortedModels = useMemo(() => {
    return [...modelScores].sort((a, b) => {
      let aVal: number | null;
      let bVal: number | null;

      if (sortKey === 'model') {
        return sortAsc ? a.model.localeCompare(b.model) : b.model.localeCompare(a.model);
      } else if (sortKey === 'total') {
        aVal = a.totalScore;
        bVal = b.totalScore;
      } else {
        aVal = a.dimScores[sortKey];
        bVal = b.dimScores[sortKey];
      }

      if (aVal === null && bVal === null) return 0;
      if (aVal === null) return 1;
      if (bVal === null) return -1;
      return sortAsc ? aVal - bVal : bVal - aVal;
    });
  }, [modelScores, sortKey, sortAsc]);

  // Filter dimensions
  const visibleDims = filterDim === 'all' ? DIMS : DIMS.filter((d) => d.id === filterDim);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(false);
    }
  };

  const SortIcon = ({ column }: { column: SortKey }) => {
    if (sortKey !== column) return <i className="ri-arrow-up-down-line text-gray-600 ml-1" />;
    return sortAsc ? <i className="ri-arrow-up-line ml-1" /> : <i className="ri-arrow-down-line ml-1" />;
  };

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

      {/* Filter */}
      <div className="mb-6 flex items-center gap-4">
        <span className="text-sm text-gray-400">筛选维度：</span>
        <select
          value={filterDim}
          onChange={(e) => setFilterDim(e.target.value)}
          className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
        >
          <option value="all">全部维度</option>
          {DIMS.map((dim) => (
            <option key={dim.id} value={dim.id}>{dim.name}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-800">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-900">
              <th
                className="p-3 text-left text-gray-400 font-medium sticky left-0 bg-gray-900 cursor-pointer hover:text-white transition-colors"
                onClick={() => handleSort('model')}
              >
                <span className="flex items-center">
                  模型
                  <SortIcon column="model" />
                </span>
              </th>
              {visibleDims.map((dim) => (
                <th
                  key={dim.id}
                  className="p-3 text-center text-gray-400 font-medium min-w-[100px] cursor-pointer hover:text-white transition-colors"
                  onClick={() => handleSort(dim.id)}
                >
                  <div className="flex flex-col items-center gap-1">
                    <i className={dim.icon} style={{ color: dim.color }} />
                    <span className="text-xs">{dim.name}</span>
                    <SortIcon column={dim.id} />
                  </div>
                </th>
              ))}
              <th
                className="p-3 text-center text-gray-400 font-medium cursor-pointer hover:text-white transition-colors"
                onClick={() => handleSort('total')}
              >
                <span className="flex items-center justify-center">
                  总分
                  <SortIcon column="total" />
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedModels.map((item) => (
              <tr key={item.model} className="border-t border-gray-800 hover:bg-gray-900/50 transition-colors">
                <td className="p-3 font-medium sticky left-0 bg-gray-950">
                  {revealed ? item.model : `#${String(item.idx + 1).padStart(3, '0')}`}
                </td>
                {visibleDims.map((dim) => {
                  const score = item.dimScores[dim.id];
                  return (
                    <td key={dim.id} className="p-3 text-center">
                      {score !== null ? (
                        <span className={score >= 80 ? 'text-green-400' : score >= 60 ? 'text-yellow-400' : 'text-red-400'}>
                          {score}
                        </span>
                      ) : (
                        <span className="text-gray-600">-</span>
                      )}
                    </td>
                  );
                })}
                <td className="p-3 text-center font-bold">
                  {item.totalScore !== null ? (
                    <span className={item.totalScore >= 80 ? 'text-green-400' : item.totalScore >= 60 ? 'text-yellow-400' : 'text-red-400'}>
                      {item.totalScore}
                    </span>
                  ) : (
                    <span className="text-gray-600">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
