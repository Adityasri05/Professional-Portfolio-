import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#111111] flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[#6B6B65] border border-[#1A1A1A] px-3 py-1 inline-block">
          404 // NOT FOUND
        </span>
        <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">
          PAGE NOT FOUND
        </h1>
        <p className="text-sm text-[#6B6B65] font-mono leading-relaxed">
          The requested system route or case study does not exist or has been relocated.
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-[#F5F3EE] hover:bg-[#C7FF3D] hover:text-[#111111] font-mono text-xs font-bold uppercase tracking-wider transition-colors border-2 border-[#1A1A1A]"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Overview
          </Link>
        </div>
      </div>
    </div>
  );
}
