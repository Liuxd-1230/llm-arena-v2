import { useState } from 'react';
import { useArenaStore } from '../../stores/arena';
import { useUIStore } from '../../stores/ui';
import { IframePreview } from '../../shared/components/IframePreview';

export function BlindOverlay() {
  const { blindQueue, blindIdx, nextBlind, resetBlind, updateScore } = useArenaStore();
  const showToast = useUIStore((s) => s.showToast);
  const [score, setScore] = useState('');
  const [note, setNote] = useState('');

  if (blindQueue.length === 0) return null;

  const current = blindQueue[blindIdx];
  const progress = `${blindIdx + 1} / ${blindQueue.length}`;
  const progressPercent = ((blindIdx + 1) / blindQueue.length) * 100;

  const handleSubmit = () => {
    const numScore = parseInt(score);
    if (isNaN(numScore) || numScore < 0 || numScore > 100) {
      showToast('请输入有效分数 (0-100)', 'error');
      return;
    }

    updateScore(current.id, {
      total_score: numScore,
      max_score: 100,
      breakdown: {},
      comment: note || undefined,
    });

    setScore('');
    setNote('');

    if (blindIdx < blindQueue.length - 1) {
      nextBlind();
      showToast(`已评分 ${current.blindId}: ${numScore}分`);
    } else {
      showToast('盲测完成！');
      resetBlind();
    }
  };

  const handleSkip = () => {
    setScore('');
    setNote('');
    if (blindIdx < blindQueue.length - 1) {
      nextBlind();
    } else {
      showToast('盲测完成！');
      resetBlind();
    }
  };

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
            退出盲测
          </button>
          <span className="text-sm text-gray-500">{progress}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm px-3 py-1 bg-gray-800 rounded-full">
            {current.blindId}
          </span>
          <span className="text-xs text-gray-500">{current.questionName}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-gray-900">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-8">
        {current.dim === 'code_frontend' ? (
          <div className="max-w-4xl mx-auto h-[600px]">
            <IframePreview
              code={current.answer}
              className="w-full h-full rounded-lg overflow-hidden border border-gray-800"
            />
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <pre className="whitespace-pre-wrap font-sans text-gray-200 leading-relaxed">
              {current.answer}
            </pre>
          </div>
        )}
      </div>

      {/* Score bar */}
      <div className="border-t border-gray-800 p-4">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={0}
              max={100}
              value={score}
              onChange={(e) => setScore(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="分数"
              className="w-24 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-center text-white focus:outline-none focus:border-blue-500"
              autoFocus
            />
            <span className="text-gray-500 text-sm">/ 100</span>
          </div>

          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="备注（可选）"
            className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
          />

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
          >
            <i className="ri-check-line" />
            提交并下一个
          </button>

          <button
            onClick={handleSkip}
            className="px-4 py-2 border border-gray-700 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors"
          >
            跳过
          </button>
        </div>
      </div>
    </div>
  );
}
