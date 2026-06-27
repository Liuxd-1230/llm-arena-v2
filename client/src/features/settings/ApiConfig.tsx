import { useState } from 'react';
import { useUIStore } from '../../stores/ui';

interface ApiProfile {
  name: string;
  endpoint: string;
  apiKey: string;
  model: string;
}

const STORAGE_KEY = 'llm_arena_api_profiles';

function loadProfiles(): ApiProfile[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveProfiles(profiles: ApiProfile[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
}

export function ApiConfig() {
  const [profiles, setProfiles] = useState<ApiProfile[]>(loadProfiles);
  const [editing, setEditing] = useState<Partial<ApiProfile>>({});
  const showToast = useUIStore((s) => s.showToast);

  const handleSave = () => {
    if (!editing.name || !editing.endpoint || !editing.apiKey || !editing.model) {
      showToast('请填写所有字段', 'error');
      return;
    }

    const newProfiles = [...profiles, editing as ApiProfile];
    saveProfiles(newProfiles);
    setProfiles(newProfiles);
    setEditing({});
    showToast('已保存 API 配置');
  };

  const handleDelete = (index: number) => {
    const newProfiles = profiles.filter((_, i) => i !== index);
    saveProfiles(newProfiles);
    setProfiles(newProfiles);
    showToast('已删除 API 配置');
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">API 配置</h1>

      {/* Add new */}
      <div className="border border-gray-800 rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">添加 API 配置</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            value={editing.name || ''}
            onChange={(e) => setEditing({ ...editing, name: e.target.value })}
            placeholder="配置名称（如 GPT-4o）"
            className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
          />
          <input
            type="text"
            value={editing.endpoint || ''}
            onChange={(e) => setEditing({ ...editing, endpoint: e.target.value })}
            placeholder="API Endpoint"
            className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
          />
          <input
            type="password"
            value={editing.apiKey || ''}
            onChange={(e) => setEditing({ ...editing, apiKey: e.target.value })}
            placeholder="API Key"
            className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
          />
          <input
            type="text"
            value={editing.model || ''}
            onChange={(e) => setEditing({ ...editing, model: e.target.value })}
            placeholder="Model（如 gpt-4o）"
            className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
          />
        </div>
        <button
          onClick={handleSave}
          className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          保存配置
        </button>
      </div>

      {/* List */}
      {profiles.length > 0 && (
        <div className="space-y-3">
          {profiles.map((profile, i) => (
            <div key={i} className="border border-gray-800 rounded-lg p-4 flex items-center justify-between">
              <div>
                <div className="font-medium">{profile.name}</div>
                <div className="text-sm text-gray-500">{profile.model} @ {profile.endpoint}</div>
              </div>
              <button
                onClick={() => handleDelete(i)}
                className="text-gray-500 hover:text-red-400 transition-colors"
              >
                <i className="ri-delete-bin-line" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
