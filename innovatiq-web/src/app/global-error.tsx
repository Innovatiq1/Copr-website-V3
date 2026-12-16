'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global error:', error);
    const isChunkError =
      error?.name === 'ChunkLoadError' || /Loading chunk|Failed to load chunk|dynamically imported module/i.test(error?.message || '');
    if (isChunkError) {
      try {
        if (!sessionStorage.getItem('chunk-reloaded')) {
          sessionStorage.setItem('chunk-reloaded', '1');
          window.location.reload();
        }
      } catch { /* storage unavailable */ }
    }
  }, [error]);

  return (
    <html lang="en">
      <body style={{ fontFamily: 'sans-serif', textAlign: 'center', padding: '120px 24px' }}>
        <h1 style={{ fontSize: 28, marginBottom: 12 }}>Something went wrong</h1>
        <p style={{ color: '#555', marginBottom: 24 }}>Please reload the page or go back to the home page.</p>
        <button onClick={() => reset()} style={{ background: '#BE123C', color: '#fff', padding: '12px 24px', border: 0, borderRadius: 8, marginRight: 12, cursor: 'pointer' }}>
          Try again
        </button>
        <a href="/" style={{ color: '#111', padding: '12px 24px', border: '1px solid #ccc', borderRadius: 8, textDecoration: 'none' }}>
          Home page
        </a>
      </body>
    </html>
  );
}
