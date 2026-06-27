import { useArenaStore } from '../../stores/arena';

interface Props {
  open: boolean;
  onClose: () => void;
}

export function RevealModal({ open, onClose }: Props) {
  const { entries, reveal } = useArenaStore();

  if (!open) return null;

  // Build blind ID -> model mapping
  const blindToModel = entries.reduce((acc, e) => {
    acc[e.blindId] = e.model;
    return acc;
  }, {} as Record<string, string>);

  const handleReveal = () => {
    reveal();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-gray-900 rounded-xl p-6 max-w-md w-full mx-4 border border-gray-800">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <i className="ri-eye-line text-blue-500" />
          揭盲确认
        </h3>

        <p className="text-gray-400 mb-4">
          揭盲后将显示所有模型的真实名称。此操作不可撤销。
        </p>

        <div className="font-mono text-sm space-y-1 mb-6 max-h-60 overflow-auto bg-gray-950 p-3 rounded-lg">
          {Object.entries(blindToModel).map(([blindId, model]) => (
            <div key={blindId} className="text-gray-300">
              <span className="text-gray-500">{blindId}</span>
              <span className="mx-2">→</span>
              <span>{model}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleReveal}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-2"
          >
            <i className="ri-eye-line" />
            确认揭盲
          </button>
        </div>
      </div>
    </div>
  );
}
