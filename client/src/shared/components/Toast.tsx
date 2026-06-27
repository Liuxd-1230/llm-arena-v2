import { useEffect } from 'react';
import { useUIStore } from '../../stores/ui';

export function Toast() {
  const { toastMessage, toastType, hideToast } = useUIStore();

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(hideToast, 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage, hideToast]);

  if (!toastMessage) return null;

  const bgColor = {
    success: 'bg-green-600',
    error: 'bg-red-600',
    info: 'bg-blue-600',
  }[toastType];

  const icon = {
    success: 'ri-check-line',
    error: 'ri-error-warning-line',
    info: 'ri-information-line',
  }[toastType];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-lg text-white shadow-lg animate-in slide-in-from-bottom-2 fade-in duration-300"
         style={{ backgroundColor: toastType === 'success' ? '#16a34a' : toastType === 'error' ? '#dc2626' : '#2563eb' }}>
      <i className={icon} />
      <span>{toastMessage}</span>
      <button onClick={hideToast} className="ml-2 opacity-70 hover:opacity-100">
        <i className="ri-close-line" />
      </button>
    </div>
  );
}
