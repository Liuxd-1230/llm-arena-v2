import { useState } from 'react';
import { useArenaStore } from '../../stores/arena';
import { useUIStore } from '../../stores/ui';
import type { Entry, ScoreResult } from '@shared/types';
import { DIAMOND_RUBRICS } from '../../data/rubrics';

interface ApiProfile {
  name: string;
  endpoint: string;
  apiKey: string;
  model: string;
}

function loadProfiles(): ApiProfile[] {
  try {
    const saved = localStorage.getItem('llm_arena_api_profiles');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function buildJudgePrompt(entry: Entry): string {
  const rubric = DIAMOND_RUBRICS[entry.questionName];

  if (!rubric) {
    // Generic prompt for non-diamond questions
    return `你是一个专业的AI评测专家。请对以下AI模型的回答进行评分。

## 评测维度
${entry.dim}

## 题目
${entry.questionName}

## 模型回答
${entry.answer}

## 评分要求
请从以下维度评分（总分100分）：
1. 内容准确性（30分）
2. 完整性（25分）
3. 逻辑清晰度（20分）
4. 表达质量（15分）
5. 创意/深度（10分）

请返回JSON格式：
{
  "total_score": <0-100>,
  "accuracy": <0-30>,
  "completeness": <0-25>,
  "logic": <0-20>,
  "expression": <0-15>,
  "creativity": <0-10>,
  "comment": "<简短评语>"
}`;
  }

  // Diamond question with specific rubric
  const criteriaDesc = rubric.criteria.map((c, i) => {
    const checkpoints = c.checkpoints.map((cp) => `  - ${cp}`).join('\n');
    return `${i + 1}. ${c.name}（${c.maxScore}分）
   ${c.description}
   评分检查点：
${checkpoints}`;
  }).join('\n\n');

  return `你是一个专业的AI评测专家。请严格按照以下评分标准对回答进行评分。

## 题目
${entry.questionName}

## 模型回答
${entry.answer}

## 评分标准（总分 ${rubric.totalMax} 分）

${criteriaDesc}

## 评分规则
1. 逐项检查每个检查点，检查点通过则给该项满分，否则酌情扣分
2. 每个维度的得分不得超过该维度的满分
3. 总分 = 各维度得分之和，不得超过 ${rubric.totalMax}
4. 不要因为答案"看起来不错"就给高分，必须逐项核对检查点
5. 如果答案缺少要求的内容，该项得 0 分

## 输出格式
请先逐项分析每个维度的得分理由，然后输出JSON：

分析过程：
[逐项分析]

最终评分：
{
  ${rubric.criteria.map((c) => `"${c.name}": <0-${c.maxScore}>`).join(',\n  ')},
  "total_score": <0-${rubric.totalMax}>,
  "comment": "<一句话总结>"
}`;
}

export function JudgePanel() {
  const { entries, updateScore } = useArenaStore();
  const showToast = useUIStore((s) => s.showToast);
  const profiles = loadProfiles();

  const [selectedProfile, setSelectedProfile] = useState<string>('');
  const [selectedEntries, setSelectedEntries] = useState<Set<number>>(new Set());
  const [judging, setJudging] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  // Entries without scores
  const unscoredEntries = entries.filter((e) => !e.score);
  const allSelected = unscoredEntries.length > 0 && unscoredEntries.every((e) => selectedEntries.has(e.id));

  const toggleEntry = (id: number) => {
    setSelectedEntries((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (allSelected) {
      setSelectedEntries(new Set());
    } else {
      setSelectedEntries(new Set(unscoredEntries.map((e) => e.id)));
    }
  };

  const startJudge = async () => {
    if (!selectedProfile) {
      showToast('请选择 Judge 模型', 'error');
      return;
    }
    if (selectedEntries.size === 0) {
      showToast('请选择要评分的条目', 'error');
      return;
    }

    const profile = profiles.find((p) => p.name === selectedProfile);
    if (!profile) {
      showToast('API 配置不存在', 'error');
      return;
    }

    setJudging(true);
    setProgress({ current: 0, total: selectedEntries.size });

    const entriesToJudge = entries.filter((e) => selectedEntries.has(e.id));
    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < entriesToJudge.length; i++) {
      const entry = entriesToJudge[i];
      setProgress({ current: i + 1, total: entriesToJudge.length });

      try {
        const response = await fetch('/api/llm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            endpoint: profile.endpoint,
            api_key: profile.apiKey,
            model: profile.model,
            messages: [
              { role: 'system', content: '你是一个专业的AI评测专家，擅长对AI模型的回答进行客观评分。' },
              { role: 'user', content: buildJudgePrompt(entry) },
            ],
            temperature: 0.1,
          }),
        });

        const data = await response.json();

        if (data.error) {
          console.error(`Judge error for ${entry.blindId}:`, data.error);
          failCount++;
          continue;
        }

        const content = data.choices?.[0]?.message?.content;
        if (!content) {
          failCount++;
          continue;
        }

        // Parse JSON from response
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
          failCount++;
          continue;
        }

        const result = JSON.parse(jsonMatch[0]);

        // Build breakdown: for diamond rubrics, use rubric criteria names as keys;
        // for generic prompts, use the standard keys
        const rubric = DIAMOND_RUBRICS[entry.questionName];
        let breakdown: Record<string, boolean | number>;
        if (rubric) {
          breakdown = {};
          for (const c of rubric.criteria) {
            breakdown[c.name] = result[c.name] ?? 0;
          }
        } else {
          breakdown = {
            accuracy: result.accuracy,
            completeness: result.completeness,
            logic: result.logic,
            expression: result.expression,
            creativity: result.creativity,
          };
        }

        const maxScore = rubric ? rubric.totalMax : 100;
        const score: ScoreResult = {
          total_score: Math.min(maxScore, Math.max(0, result.total_score || 0)),
          max_score: maxScore,
          breakdown,
          comment: result.comment || '',
          auto: false,
        };

        updateScore(entry.id, score);
        successCount++;
      } catch (error) {
        console.error(`Judge error for ${entry.blindId}:`, error);
        failCount++;
      }
    }

    setJudging(false);
    setSelectedEntries(new Set());
    showToast(`评分完成：${successCount} 成功，${failCount} 失败`);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">AI Judge 评分</h1>

      {/* Profile selector */}
      <div className="mb-6 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">选择 Judge 模型</h2>
          <span className="text-sm text-gray-500">
            {profiles.length > 0 ? `${profiles.length} 个配置可用` : '请先在 API 配置页面添加'}
          </span>
        </div>

        {profiles.length > 0 ? (
          <select
            value={selectedProfile}
            onChange={(e) => setSelectedProfile(e.target.value)}
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
          >
            <option value="">选择模型...</option>
            {profiles.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name} ({p.model})
              </option>
            ))}
          </select>
        ) : (
          <p className="text-gray-500 text-sm">请先在"API 配置"页面添加模型配置</p>
        )}
      </div>

      {/* Entry selector */}
      <div className="mb-6 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">选择待评条目</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              {selectedEntries.size} / {unscoredEntries.length} 已选择
            </span>
            <button
              onClick={toggleAll}
              className="text-sm px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded transition-colors"
            >
              {allSelected ? '全不选' : '全选'}
            </button>
          </div>
        </div>

        {unscoredEntries.length === 0 ? (
          <p className="text-gray-500 text-sm">所有条目已有评分</p>
        ) : (
          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {unscoredEntries.map((entry) => (
              <label
                key={entry.id}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedEntries.has(entry.id)
                    ? 'bg-blue-500/10 border border-blue-500/30'
                    : 'bg-gray-800/50 border border-transparent hover:bg-gray-800'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedEntries.has(entry.id)}
                  onChange={() => toggleEntry(entry.id)}
                  className="w-4 h-4 rounded border-gray-600 text-blue-500 focus:ring-blue-500"
                />
                <span className="font-mono text-sm text-gray-400">{entry.blindId}</span>
                <span className="text-sm text-gray-300">{entry.questionName}</span>
                <span className="text-xs text-gray-500 ml-auto">{entry.model}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Action */}
      <div className="flex items-center gap-4">
        <button
          onClick={startJudge}
          disabled={judging || !selectedProfile || selectedEntries.size === 0}
          className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
            judging || !selectedProfile || selectedEntries.size === 0
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {judging ? (
            <>
              <i className="ri-loader-4-line animate-spin" />
              评分中 {progress.current}/{progress.total}
            </>
          ) : (
            <>
              <i className="ri-robot-2-line" />
              开始 AI 评分
            </>
          )}
        </button>

        {judging && (
          <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${(progress.current / progress.total) * 100}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
