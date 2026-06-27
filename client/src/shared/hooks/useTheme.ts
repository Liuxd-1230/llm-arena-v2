import { useEffect } from 'react';
import { useUIStore } from '../../stores/ui';

export function useTheme() {
  const { theme, setTheme } = useUIStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('llm_arena_theme', theme);
  }, [theme]);

  // Load theme from localStorage on init
  useEffect(() => {
    const saved = localStorage.getItem('llm_arena_theme') as 'dark' | 'light' | null;
    if (saved) {
      setTheme(saved);
    }
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return { theme, toggleTheme };
}
