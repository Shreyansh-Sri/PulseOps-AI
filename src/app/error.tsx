"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary triggered:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] text-[var(--text)] p-4">
      <div className="max-w-md w-full text-center glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-gradient">Oops! Something went wrong.</h1>
        <p className="text-sm text-[#c2d6b8] mb-6 leading-relaxed">
          {error?.message || 'An unexpected runtime error occurred.'}
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => reset()}
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all cursor-pointer"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#65a30d] hover:bg-[#4d7c0f] text-white transition-all"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
