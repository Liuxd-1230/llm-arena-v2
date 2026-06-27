import { describe, it, expect, beforeEach } from 'vitest';
import { useUIStore } from './ui';

describe('UIStore', () => {
  beforeEach(() => {
    useUIStore.setState({
      sidebarOpen: false,
      theme: 'dark',
      toastMessage: null,
      toastType: 'success',
    });
  });

  describe('toggleSidebar', () => {
    it('should toggle sidebar state', () => {
      const { toggleSidebar } = useUIStore.getState();

      expect(useUIStore.getState().sidebarOpen).toBe(false);
      toggleSidebar();
      expect(useUIStore.getState().sidebarOpen).toBe(true);
      toggleSidebar();
      expect(useUIStore.getState().sidebarOpen).toBe(false);
    });
  });

  describe('setTheme', () => {
    it('should set theme', () => {
      const { setTheme } = useUIStore.getState();

      setTheme('light');
      expect(useUIStore.getState().theme).toBe('light');

      setTheme('dark');
      expect(useUIStore.getState().theme).toBe('dark');
    });
  });

  describe('showToast', () => {
    it('should show toast with message', () => {
      const { showToast } = useUIStore.getState();

      showToast('Test message');
      expect(useUIStore.getState().toastMessage).toBe('Test message');
      expect(useUIStore.getState().toastType).toBe('success');
    });

    it('should show toast with custom type', () => {
      const { showToast } = useUIStore.getState();

      showToast('Error!', 'error');
      expect(useUIStore.getState().toastMessage).toBe('Error!');
      expect(useUIStore.getState().toastType).toBe('error');
    });
  });

  describe('hideToast', () => {
    it('should hide toast', () => {
      const { showToast, hideToast } = useUIStore.getState();

      showToast('Test');
      hideToast();

      expect(useUIStore.getState().toastMessage).toBeNull();
    });
  });
});
