import { useParams } from 'react-router-dom';
import { DIMS, DIFFS, QS } from '../../data/questions';
import { QuestionCard } from './QuestionCard';

export function DimensionPage() {
  const { dimId } = useParams<{ dimId: string }>();
  const dim = DIMS.find((d) => d.id === dimId);

  if (!dim) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-400">维度不存在</h2>
      </div>
    );
  }

  const questions = QS.filter((q) => q.dim === dimId);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: dim.color + '20' }}>
          <i className={`${dim.icon} text-2xl`} style={{ color: dim.color }} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">{dim.name}</h1>
          <p className="text-gray-400">{dim.desc}</p>
        </div>
      </div>

      {/* Questions by difficulty */}
      {DIFFS.map((diff) => {
        const diffQuestions = questions.filter((q) => q.diff === diff.id);
        if (diffQuestions.length === 0) return null;

        return (
          <div key={diff.id} className="mb-8">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span>{diff.emoji}</span>
              <span>{diff.name}</span>
              <span className="text-sm text-gray-500 font-normal">最高 {diff.max} 分</span>
            </h2>
            <div className="space-y-3">
              {diffQuestions.map((q) => (
                <QuestionCard key={q.name} question={q} diff={diff} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
