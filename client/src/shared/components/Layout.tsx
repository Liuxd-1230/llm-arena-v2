import { Sidebar } from './Sidebar';
import { Toast } from './Toast';
import { useUIStore } from '../../stores/ui';
import { useTheme } from '../hooks/useTheme';

interface Props {
  children: React.ReactNode;
  headerRight?: React.ReactNode;
}

export function Layout({ children, headerRight }: Props) {
  const { sidebarOpen, toggleSidebar } = useUIStore();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Sidebar />

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Mobile header */}
        <header className="sticky top-0 z-20 flex items-center gap-4 px-4 py-3 bg-gray-900/80 backdrop-blur border-b border-gray-800 lg:hidden">
          <button
            onClick={toggleSidebar}
            className="text-gray-400 hover:text-white"
          >
            <i className="ri-menu-line text-xl" />
          </button>
          <span className="font-bold">LLM Arena</span>
          <div className="ml-auto">
            <button
              onClick={toggleTheme}
              className="text-gray-400 hover:text-white transition-colors"
              title={theme === 'dark' ? '切换到亮色模式' : '切换到暗色模式'}
            >
              <i className={theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line'} />
            </button>
          </div>
        </header>

        {/* Header controls bar */}
        {headerRight && (
          <div className="flex items-center justify-end gap-3 px-6 py-3 bg-gray-900 border-b border-gray-800">
            {headerRight}
          </div>
        )}

        {/* Page content */}
        <main className="p-6">
          {children}
        </main>
      </div>

      <Toast />
    </div>
  );
}
