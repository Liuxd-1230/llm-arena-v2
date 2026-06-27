import { useArenaStore } from '../../stores/arena';
import { useUIStore } from '../../stores/ui';

export function ImportExport() {
  const { exportData, importData } = useArenaStore();
  const showToast = useUIStore((s) => s.showToast);

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `llm-arena-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('已导出备份文件');
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const data = JSON.parse(text);

      if (!data.entries || !Array.isArray(data.entries)) {
        showToast('无效的备份文件格式', 'error');
        return;
      }

      importData(data);
      showToast(`已导入 ${data.entries.length} 条记录`);
    } catch {
      showToast('导入失败：无法解析 JSON 文件', 'error');
    }

    e.target.value = '';
  };

  return (
    <div className="flex gap-3">
      <button
        onClick={handleExport}
        className="px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
      >
        <i className="ri-download-2-line" />
        导出备份
      </button>

      <label className="px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2 cursor-pointer">
        <i className="ri-upload-2-line" />
        导入数据
        <input
          type="file"
          accept=".json"
          onChange={handleImport}
          className="hidden"
        />
      </label>
    </div>
  );
}
