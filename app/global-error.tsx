'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F5F3EE] text-[#111111] font-sans flex flex-col items-center justify-center px-4 py-16">
        <div className="max-w-md w-full text-center space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-red-600 border border-red-600 px-3 py-1 inline-block">
            CRITICAL // SYSTEM ERROR
          </span>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
            SYSTEM LEVEL EXCEPTION
          </h1>
          <p className="text-sm text-[#6B6B65] font-mono leading-relaxed">
            {error?.message || 'The root layout encountered an unexpected failure.'}
          </p>
          <div className="pt-4">
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => reset()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-[#F5F3EE] font-mono text-xs font-bold uppercase tracking-wider border-2 border-[#1A1A1A] hover:bg-[#C7FF3D] hover:text-[#111111] transition-colors"
            >
              Reset Application
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
