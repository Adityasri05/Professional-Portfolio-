export default function MarqueeStrip() {
  const items = [
    'GENAI & LLM SYSTEMS',
    'RAG PIPELINES',
    'LANGGRAPH MULTI-AGENT',
    'VECTORDB RETRIEVAL',
    'GEMINI 2.5 FLASH LITE',
    'AI HIRING INTELLIGENCE',
    'FASTAPI ASYNC BACKENDS',
    'NEXT.JS 16 APPS',
    '60+ LEETCODE PROBLEMS',
    'GDG ON CAMPUS LEAD',
    'SYSTEM DESIGN & ARCHITECTURE'
  ];

  return (
    <div className="w-full bg-[#111111] text-[#F5F3EE] py-3.5 border-y-2 border-[#1A1A1A] overflow-hidden select-none">
      <div className="marquee-track">
        {/* Render twice for continuous loop */}
        {[...items, ...items].map((text, i) => (
          <div key={i} className="flex items-center gap-6 shrink-0 px-4">
            <span className="text-xs sm:text-sm font-mono font-bold tracking-widest uppercase">
              {text}
            </span>
            <span className="text-[#C7FF3D] font-mono text-base font-black" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
