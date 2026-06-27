import { Link, useLocation } from 'react-router-dom';
import { useUIStore } from '../../stores/ui';
import { DIMS } from '../../data/questions';

export function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-gray-900 border-r border-gray-800 transform transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <Link to="/" className="flex items-center gap-2">
            <i className="ri-flask-line text-xl text-blue-500" />
            <span className="text-lg font-bold text-white">LLM Arena</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>

        <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-64px)]">
          <Link
            to="/"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname === '/'
                ? 'bg-gray-800 text-white'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
            }`}
          >
            <i className="ri-home-line" />
            <span>首页</span>
          </Link>

          <div className="pt-3 pb-1 px-3 text-xs font-semibold text-gray-500 uppercase">
            评估维度
          </div>

          {DIMS.map((dim) => (
            <Link
              key={dim.id}
              to={`/dim/${dim.id}`}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                location.pathname === `/dim/${dim.id}`
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
              }`}
            >
              <i className={dim.icon} style={{ color: dim.color }} />
              <span className="text-sm">{dim.name}</span>
            </Link>
          ))}

          <div className="pt-3 pb-1 px-3 text-xs font-semibold text-gray-500 uppercase">
            结果
          </div>

          <Link
            to="/compare"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname === '/compare'
                ? 'bg-gray-800 text-white'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
            }`}
          >
            <i className="ri-bar-chart-grouped-line" />
            <span>对比表格</span>
          </Link>

          <Link
            to="/radar"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname === '/radar'
                ? 'bg-gray-800 text-white'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
            }`}
          >
            <i className="ri-pie-chart-line" />
            <span>雷达图</span>
          </Link>

          <Link
            to="/entries"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname === '/entries'
                ? 'bg-gray-800 text-white'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
            }`}
          >
            <i className="ri-list-check" />
            <span>条目管理</span>
          </Link>

          <Link
            to="/judge"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname === '/judge'
                ? 'bg-gray-800 text-white'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
            }`}
          >
            <i className="ri-robot-2-line" />
            <span>AI Judge</span>
          </Link>

          <Link
            to="/runner"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname === '/runner'
                ? 'bg-gray-800 text-white'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
            }`}
          >
            <i className="ri-play-circle-line" />
            <span>API 答题</span>
          </Link>

          <Link
            to="/blind"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname === '/blind'
                ? 'bg-gray-800 text-white'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
            }`}
          >
            <i className="ri-eye-line" />
            <span>盲测</span>
          </Link>

          <Link
            to="/api-config"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname === '/api-config'
                ? 'bg-gray-800 text-white'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
            }`}
          >
            <i className="ri-settings-3-line" />
            <span>API 配置</span>
          </Link>
        </nav>
      </aside>
    </>
  );
}
