import { useState } from 'react';
import { useArenaStore } from '../../stores/arena';
import { useUIStore } from '../../stores/ui';
import { IframePreview } from '../../shared/components/IframePreview';
import type { Entry } from '@shared/types';

export function ThumbGrid() {
  const { blindQueue, resetBlind, updateScore } = useArenaStore();
  const showToast = useUIStore((s) => s.showToast);
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null);
  const [previewEntry, setPreviewEntry] = useState<Entry | null>(null);
  const [score, setScore] = useState('');
  const [note, setNote] = useState('');

  if (blindQueue.length === 0) return null;

  const handleScore = (entry: Entry) => {
    const numScore = parseInt(score);
    if (isNaN(numScore) || numScore < 0 || numScore > 100) {
      showToast('请输入有效分数 (0-100)', 'error');
      return;
    }

    updateScore(entry.id, {
      total_score: numScore,
      max_score: 100,
      breakdown: {},
      comment: note || undefined,
    });

    setScore('');
    setNote('');
    setSelectedEntry(null);
    showToast(`已评分 ${entry.blindId}: ${numScore}分`);
  };

  const allScored = blindQueue.every((e) => e.score);

  return (
    <div className="fixed inset-0 z-50 bg-gray-950 flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <div className="flex items-center gap-4">
          <button
            onClick={resetBlind}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <i className="ri-close-line" />
            退出
          </button>
          <span className="font-semibold">缩略图盲测</span>
          <span className="text-sm text-gray-500">{blindQueue.filter(e => e.score).length} / {blindQueue.length} 已评分</span>
        </div>
        {allScored && (
          <button
            onClick={resetBlind}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
          >
            完成盲测
          </button>
        )}
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {blindQueue.map((entry) => (
            <div
              key={entry.id}
              onClick={() => setPreviewEntry(entry)}
              className={`relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                entry.score
                  ? 'border-green-500/50'
                  : 'border-gray-800 hover:border-gray-600'
              } ${selectedEntry?.id === entry.id ? 'ring-2 ring-blue-500' : ''}`}
            >
              {/* Thumbnail */}
              <div className="aspect-video bg-gray-900 flex items-center justify-center">
                <IframePreview
                  code={entry.answer}
                  className="w-full h-full"
                />
              </div>

              {/* Info */}
              <div className="p-3 flex items-center justify-between">
                <span className="font-mono text-sm">{entry.blindId}</span>
                {entry.score && (
                  <span className="text-green-400 font-bold">{entry.score.total_score}分</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Score panel */}
      {selectedEntry && (
        <div className="border-t border-gray-800 p-4">
          <div className="max-w-3xl mx-auto flex items-center gap-4">
            <span className="font-mono text-sm px-3 py-1 bg-gray-800 rounded-full">
              {selectedEntry.blindId}
            </span>

            <input
              type="number"
              min={0}
              max={100}
              value={score}
              onChange={(e) => setScore(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleScore(selectedEntry)}
              placeholder="分数"
              className="w-24 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-center text-white focus:outline-none focus:border-blue-500"
              autoFocus
            />
            <span className="text-gray-500 text-sm">/ 100</span>

            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleScore(selectedEntry)}
              placeholder="备注（可选）"
              className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            />

            <button
              onClick={() => handleScore(selectedEntry)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              评分
            </button>
          </div>
        </div>
      )}

      {/* Fullscreen preview modal */}
      {previewEntry && (
        <div className="fixed inset-0 z-[60] bg-gray-950 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPreviewEntry(null)}
                className="text-gray-400 hover:text-white"
              >
                <i className="ri-close-line text-xl" />
              </button>
              <span className="font-mono text-sm">{previewEntry.blindId}</span>
            </div>
            <button
              onClick={() => {
                const win = window.open('', '_blank');
                if (win) {
                  win.document.write(previewEntry.answer);
                  win.document.close();
                }
              }}
              className="text-sm px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded"
            >
              <i className="ri-external-link-line mr-1" />
              新窗口打开
            </button>
          </div>
          <div className="flex-1">
            <IframePreview
              code={previewEntry.answer}
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </div>
  );
}
