import { useState } from 'react';
import type { Question } from '@shared/types';
import { useArenaStore } from '../../stores/arena';
import { useUIStore } from '../../stores/ui';

interface Props {
  question: Question;
}

export function CollectPanel({ question }: Props) {
  const [model, setModel] = useState('');
  const [answer, setAnswer] = useState('');
  const addEntry = useArenaStore((s) => s.addEntry);
  const showToast = useUIStore((s) => s.showToast);

  const handleSubmit = () => {
    if (!model.trim()) {
      showToast('请输入模型名称', 'error');
      return;
    }
    if (!answer.trim()) {
      showToast('请粘贴模型回答', 'error');
      return;
    }

    addEntry({
      dim: question.dim,
      diff: question.diff,
      questionName: question.name,
      model: model.trim(),
      answer: answer.trim(),
      timestamp: new Date().toISOString(),
    });

    setModel('');
    setAnswer('');
    showToast(`已添加 ${model.trim()} 的回答`);
  };

  return (
    <div className="space-y-3">
      <div className="text-xs text-gray-500 mb-2">收集回答</div>

      <input
        type="text"
        value={model}
        onChange={(e) => setModel(e.target.value)}
        placeholder="模型名称（如 GPT-4o, Claude 3.5）"
        className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      />

      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="粘贴模型回答..."
        rows={6}
        className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-y font-mono text-sm"
      />

      <button
        onClick={handleSubmit}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
      >
        <i className="ri-add-line" />
        添加到待测列表
      </button>
    </div>
  );
}
