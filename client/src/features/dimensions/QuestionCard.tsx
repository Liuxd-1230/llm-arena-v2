import { useState } from 'react';
import type { Question, Difficulty } from '@shared/types';
import { CollectPanel } from './CollectPanel';
import { useArenaStore } from '../../stores/arena';
import { buildFullPrompt } from '../../shared/utils/longContext';

interface Props {
  question: Question;
  diff: Difficulty;
}

export function QuestionCard({ question, diff }: Props) {
  const [expanded, setExpanded] = useState(false);
  const entries = useArenaStore((s) => s.entries);
  const entryCount = entries.filter(
    (e) => e.dim === question.dim && e.diff === question.diff && e.questionName === question.name
  ).length;

  return (
    <div className="border border-gray-800 rounded-lg overflow-hidden hover:border-gray-700 transition-colors">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 text-left hover:bg-gray-900/50 transition-colors flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <i className={expanded ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'} />
          <span className="font-medium">{question.name}</span>
          {question.isCode && (
            <span className="text-xs px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded">代码</span>
          )}
          {question.dim === 'long_context' && (
            <span className="text-xs px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded">长文本</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {entryCount > 0 && (
            <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full">
              {entryCount} 条记录
            </span>
          )}
          <span className="text-gray-500 text-sm">最高 {diff.max} 分</span>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-gray-800 p-4">
          {/* Prompt */}
          <div className="mb-4">
            <div className="text-xs text-gray-500 mb-2">PROMPT</div>
            <p className="text-gray-300 text-sm whitespace-pre-wrap bg-gray-900/50 p-4 rounded-lg">
              {question.prompt}
            </p>
          </div>

          {/* Copy button */}
          <button
            onClick={() => {
              const fullPrompt = buildFullPrompt(question.prompt, question.name);
              navigator.clipboard.writeText(fullPrompt);
            }}
            className="mb-4 px-3 py-1.5 text-sm border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
          >
            <i className="ri-file-copy-line" />
            {question.dim === 'long_context' ? '复制完整 Prompt（含文档）' : '复制 Prompt'}
          </button>

          {/* Collect panel */}
          <CollectPanel question={question} />
        </div>
      )}
    </div>
  );
}
