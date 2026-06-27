import { useArenaStore } from '../../stores/arena';
import { useUIStore } from '../../stores/ui';

export function EntriesPage() {
  const { entries, deleteEntry, revealed } = useArenaStore();
  const showToast = useUIStore((s) => s.showToast);

  if (entries.length === 0) {
    return (
      <div className="text-center py-20">
        <i className="ri-list-check text-4xl text-gray-600 mb-4" />
        <h2 className="text-xl font-bold text-gray-400">暂无条目</h2>
        <p className="text-gray-500 mt-2">请先在维度页面添加评测条目</p>
      </div>
    );
  }

  const handleDelete = (id: number, blindId: string) => {
    if (confirm(`确认删除 ${blindId}？`)) {
      deleteEntry(id);
      showToast('已删除条目');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">条目管理</h1>
        <span className="text-gray-500">共 {entries.length} 条</span>
      </div>

      <div className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="border border-gray-800 rounded-lg p-4 hover:border-gray-700 transition-colors"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm px-2 py-1 bg-gray-800 rounded">
                  {entry.blindId}
                </span>
                {revealed && (
                  <span className="font-medium">{entry.model}</span>
                )}
                <span className="text-sm text-gray-500">{entry.questionName}</span>
              </div>

              <div className="flex items-center gap-3">
                {entry.score && (
                  <span className={`font-bold ${
                    entry.score.total_score >= 80 ? 'text-green-400' :
                    entry.score.total_score >= 60 ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {entry.score.total_score}分
                  </span>
                )}
                <button
                  onClick={() => handleDelete(entry.id, entry.blindId)}
                  className="text-gray-500 hover:text-red-400 transition-colors"
                >
                  <i className="ri-delete-bin-line" />
                </button>
              </div>
            </div>

            <div className="text-sm text-gray-400 line-clamp-2">
              {entry.answer.slice(0, 200)}...
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
