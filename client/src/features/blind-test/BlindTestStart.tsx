import { useState } from 'react';
import { useArenaStore } from '../../stores/arena';
import { useUIStore } from '../../stores/ui';
import { BlindOverlay } from './BlindOverlay';
import { ThumbGrid } from './ThumbGrid';
import { DIMS, DIFFS } from '../../data/questions';

export function BlindTestStart() {
  const entries = useArenaStore((s) => s.entries);
  const { setBlindQueue, blindQueue } = useArenaStore();
  const showToast = useUIStore((s) => s.showToast);

  const [selectedDim, setSelectedDim] = useState<string>('all');
  const [selectedDiff, setSelectedDiff] = useState<string>('all');
  const [mode, setMode] = useState<'text' | 'thumb'>('text');

  // Filter entries
  const filteredEntries = entries.filter((e) => {
    if (selectedDim !== 'all' && e.dim !== selectedDim) return false;
    if (selectedDiff !== 'all' && e.diff !== selectedDiff) return false;
    return true;
  });

  // Unscored entries
  const unscoredEntries = filteredEntries.filter((e) => !e.score);
  const allEntries = filteredEntries;

  const startBlind = (scored: 'all' | 'unscored') => {
    const targetEntries = scored === 'unscored' ? unscoredEntries : allEntries;

    if (targetEntries.length === 0) {
      showToast('没有可评的条目', 'error');
      return;
    }

    // Shuffle entries
    const shuffled = [...targetEntries].sort(() => Math.random() - 0.5);
    setBlindQueue(shuffled);

    // Determine mode based on dimension
    const isCode = selectedDim === 'code_frontend';
    setMode(isCode ? 'thumb' : 'text');
  };

  // If blind queue is active, show the appropriate overlay
  if (blindQueue.length > 0) {
    const isCode = blindQueue[0]?.dim === 'code_frontend';
    return isCode ? <ThumbGrid /> : <BlindOverlay />;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">盲测</h1>

      {/* Filters */}
      <div className="mb-6 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
        <h2 className="text-lg font-semibold mb-4">筛选条件</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">评估维度</label>
            <select
              value={selectedDim}
              onChange={(e) => setSelectedDim(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">全部维度</option>
              {DIMS.map((dim) => (
                <option key={dim.id} value={dim.id}>{dim.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">难度等级</label>
            <select
              value={selectedDiff}
              onChange={(e) => setSelectedDiff(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">全部难度</option>
              {DIFFS.map((diff) => (
                <option key={diff.id} value={diff.id}>{diff.emoji} {diff.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-800">
          <div className="text-3xl font-bold text-blue-500">{allEntries.length}</div>
          <div className="text-sm text-gray-400">总条目数</div>
        </div>
        <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-800">
          <div className="text-3xl font-bold text-yellow-500">{unscoredEntries.length}</div>
          <div className="text-sm text-gray-400">待评分</div>
        </div>
        <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-800">
          <div className="text-3xl font-bold text-green-500">{allEntries.length - unscoredEntries.length}</div>
          <div className="text-sm text-gray-400">已评分</div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => startBlind('unscored')}
          disabled={unscoredEntries.length === 0}
          className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
            unscoredEntries.length === 0
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          <i className="ri-eye-line" />
          盲测待评分 ({unscoredEntries.length})
        </button>

        <button
          onClick={() => startBlind('all')}
          disabled={allEntries.length === 0}
          className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
            allEntries.length === 0
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-gray-700 hover:bg-gray-600 text-white'
          }`}
        >
          <i className="ri-refresh-line" />
          重新盲测全部 ({allEntries.length})
        </button>
      </div>

      {/* Info */}
      <div className="mt-8 p-4 bg-gray-900/30 rounded-xl border border-gray-800/50">
        <h3 className="font-semibold mb-2 flex items-center gap-2">
          <i className="ri-information-line text-blue-500" />
          盲测说明
        </h3>
        <ul className="text-sm text-gray-400 space-y-1">
          <li>• 盲测时模型名称会被隐藏，显示为 #001、#002 等匿名 ID</li>
          <li>• 前端代码维度使用缩略图模式，其他维度使用文本模式</li>
          <li>• 评分完成后可在"对比表格"和"雷达图"中查看结果</li>
          <li>• 使用"揭盲"功能可以查看模型真实名称</li>
        </ul>
      </div>
    </div>
  );
}
