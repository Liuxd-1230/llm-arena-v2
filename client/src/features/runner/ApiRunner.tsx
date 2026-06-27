import { useState } from 'react';
import { useArenaStore } from '../../stores/arena';
import { useUIStore } from '../../stores/ui';
import { DIMS, DIFFS, QS } from '../../data/questions';
import { buildFullPrompt } from '../../shared/utils/longContext';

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

export function ApiRunner() {
  const { addEntry } = useArenaStore();
  const showToast = useUIStore((s) => s.showToast);
  const profiles = loadProfiles();

  const [selectedProfile, setSelectedProfile] = useState<string>('');
  const [selectedDim, setSelectedDim] = useState<string>('all');
  const [selectedDiff, setSelectedDiff] = useState<string>('all');
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0, currentQuestion: '' });
  const [results, setResults] = useState<Array<{ question: string; status: 'success' | 'error'; message?: string }>>([]);

  // Filter questions
  const filteredQuestions = QS.filter((q) => {
    if (selectedDim !== 'all' && q.dim !== selectedDim) return false;
    if (selectedDiff !== 'all' && q.diff !== selectedDiff) return false;
    return true;
  });

  const startRun = async () => {
    if (!selectedProfile) {
      showToast('请选择模型配置', 'error');
      return;
    }
    if (filteredQuestions.length === 0) {
      showToast('没有匹配的题目', 'error');
      return;
    }

    const profile = profiles.find((p) => p.name === selectedProfile);
    if (!profile) {
      showToast('API 配置不存在', 'error');
      return;
    }

    setRunning(true);
    setResults([]);
    setProgress({ current: 0, total: filteredQuestions.length, currentQuestion: '' });

    const newResults: Array<{ question: string; status: 'success' | 'error'; message?: string }> = [];

    for (let i = 0; i < filteredQuestions.length; i++) {
      const question = filteredQuestions[i];
      setProgress({
        current: i + 1,
        total: filteredQuestions.length,
        currentQuestion: question.name,
      });

      try {
        const promptToSend = buildFullPrompt(question.prompt, question.name);
        const response = await fetch('/api/llm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            endpoint: profile.endpoint,
            api_key: profile.apiKey,
            model: profile.model,
            messages: [
              { role: 'user', content: promptToSend },
            ],
            temperature: 0.7,
          }),
        });

        const data = await response.json();

        if (data.error) {
          newResults.push({
            question: question.name,
            status: 'error',
            message: data.error,
          });
          continue;
        }

        const content = data.choices?.[0]?.message?.content;
        if (!content) {
          newResults.push({
            question: question.name,
            status: 'error',
            message: 'No content in response',
          });
          continue;
        }

        // Add entry
        addEntry({
          dim: question.dim,
          diff: question.diff,
          questionName: question.name,
          model: profile.name,
          answer: content,
          timestamp: new Date().toISOString(),
        });

        newResults.push({
          question: question.name,
          status: 'success',
        });
      } catch (error: any) {
        newResults.push({
          question: question.name,
          status: 'error',
          message: error.message,
        });
      }

      setResults([...newResults]);
    }

    setRunning(false);
    const successCount = newResults.filter((r) => r.status === 'success').length;
    const failCount = newResults.filter((r) => r.status === 'error').length;
    showToast(`答题完成：${successCount} 成功，${failCount} 失败`);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">API 答题</h1>

      {/* Profile selector */}
      <div className="mb-6 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
        <h2 className="text-lg font-semibold mb-4">选择模型</h2>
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

      {/* Question filter */}
      <div className="mb-6 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
        <h2 className="text-lg font-semibold mb-4">选择题目</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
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
        <p className="text-sm text-gray-400">
          共 {filteredQuestions.length} 道题目
        </p>
      </div>

      {/* Action */}
      <div className="mb-6">
        <button
          onClick={startRun}
          disabled={running || !selectedProfile || filteredQuestions.length === 0}
          className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
            running || !selectedProfile || filteredQuestions.length === 0
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {running ? (
            <>
              <i className="ri-loader-4-line animate-spin" />
              答题中 {progress.current}/{progress.total}
            </>
          ) : (
            <>
              <i className="ri-play-line" />
              开始答题
            </>
          )}
        </button>
      </div>

      {/* Progress */}
      {running && (
        <div className="mb-6 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">当前题目</span>
            <span className="text-sm font-mono">{progress.current}/{progress.total}</span>
          </div>
          <div className="text-white font-medium mb-3">{progress.currentQuestion}</div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${(progress.current / progress.total) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-800">
          <h2 className="text-lg font-semibold mb-4">答题结果</h2>
          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {results.map((result, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 p-3 rounded-lg ${
                  result.status === 'success'
                    ? 'bg-green-500/10 border border-green-500/30'
                    : 'bg-red-500/10 border border-red-500/30'
                }`}
              >
                <i
                  className={result.status === 'success' ? 'ri-check-line text-green-500' : 'ri-error-warning-line text-red-500'}
                />
                <span className="text-sm">{result.question}</span>
                {result.message && (
                  <span className="text-xs text-gray-500 ml-auto">{result.message}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info */}
      <div className="mt-8 p-4 bg-gray-900/30 rounded-xl border border-gray-800/50">
        <h3 className="font-semibold mb-2 flex items-center gap-2">
          <i className="ri-information-line text-blue-500" />
          说明
        </h3>
        <ul className="text-sm text-gray-400 space-y-1">
          <li>- 选择模型配置和题目范围后，系统会自动发送 prompt 给 LLM API</li>
          <li>- 回答会自动添加到待测列表，使用配置名称作为模型名</li>
          <li>- 可以在"盲测"页面对收集的回答进行评分</li>
          <li>- 建议先在"API 配置"页面测试 API 连通性</li>
        </ul>
      </div>
    </div>
  );
}
