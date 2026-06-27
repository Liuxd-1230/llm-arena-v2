import { useState, useRef, useEffect } from 'react';

interface Props {
  code: string;
  className?: string;
  sandbox?: string;
}

export function IframePreview({ code, className = '', sandbox = 'allow-same-origin allow-scripts' }: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!iframeRef.current) return;

    setLoading(true);
    setError(null);

    try {
      const doc = iframeRef.current.contentDocument;
      if (!doc) return;

      doc.open();
      doc.write(code);
      doc.close();

      // Wait for content to load
      iframeRef.current.onload = () => setLoading(false);
    } catch (e: any) {
      setError(e.message);
      setLoading(false);
    }
  }, [code]);

  return (
    <div className={`relative ${className}`}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <i className="ri-loader-4-line animate-spin text-2xl text-gray-500" />
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="text-center text-red-400">
            <i className="ri-error-warning-line text-2xl mb-2" />
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}
      <iframe
        ref={iframeRef}
        className="w-full h-full border-0"
        sandbox={sandbox}
        title="Code Preview"
      />
    </div>
  );
}
