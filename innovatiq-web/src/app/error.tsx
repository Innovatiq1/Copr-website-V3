'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Page error:', error);
    // After a new deploy, an open tab can request old JS files that no longer exist.
    // One automatic reload fixes that; the flag prevents a reload loop.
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
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-24">
      <h1 className="text-3xl font-bold text-gray-900 mb-3">Something went wrong</h1>
      <p className="text-gray-600 mb-8 max-w-md">
        We could not load this page. Please try again, or go back to the home page.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="px-6 py-3 rounded-lg text-white font-semibold"
          style={{ background: '#BE123C' }}
        >
          Try again
        </button>
        <a href="/" className="px-6 py-3 rounded-lg font-semibold border border-gray-300 text-gray-800">
          Go to home page
        </a>
      </div>
    </div>
  );
}
