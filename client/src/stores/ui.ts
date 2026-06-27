import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

interface UIState {
  sidebarOpen: boolean;
  theme: 'dark' | 'light';
  toastMessage: string | null;
  toastType: 'success' | 'error' | 'info';
}

interface UIActions {
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  hideToast: () => void;
}

export const useUIStore = create<UIState & UIActions>()(
  immer((set) => ({
    sidebarOpen: false,
    theme: 'dark',
    toastMessage: null,
    toastType: 'success',

    toggleSidebar: () =>
      set((state) => {
        state.sidebarOpen = !state.sidebarOpen;
      }),

    setSidebarOpen: (open) =>
      set((state) => {
        state.sidebarOpen = open;
      }),

    setTheme: (theme) =>
      set((state) => {
        state.theme = theme;
      }),

    showToast: (message, type = 'success') =>
      set((state) => {
        state.toastMessage = message;
        state.toastType = type;
      }),

    hideToast: () =>
      set((state) => {
        state.toastMessage = null;
      }),
  }))
);
