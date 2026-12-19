'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RotateCcw, ArrowLeft } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#111111] flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6">
        <span className="font-mono text-xs uppercase tracking-widest text-red-600 border border-red-600 px-3 py-1 inline-block">
          500 // APPLICATION ERROR
        </span>
        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
          SOMETHING WENT WRONG
        </h1>
        <p className="text-sm text-[#6B6B65] font-mono leading-relaxed">
          An unexpected error occurred while rendering this view.
        </p>
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C7FF3D] text-[#111111] font-mono text-xs font-bold uppercase tracking-wider border-2 border-[#1A1A1A] hover:bg-[#111111] hover:text-[#F5F3EE] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-[#F5F3EE] font-mono text-xs font-bold uppercase tracking-wider border-2 border-[#1A1A1A] hover:bg-[#C7FF3D] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
