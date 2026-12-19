import { ArrowUpRight, Code2, Terminal, CheckCircle2, Award, Zap } from 'lucide-react';
import { profile } from '@/data/profile';

export default function LeetCodeSection() {
  const topics = [
    { name: 'Arrays & Vectors', focus: 'Two pointers, sliding window, prefix sums', solvedApprox: '22 Problems', widthClass: 'w-[85%]' },
    { name: 'Hash Tables', focus: 'Frequency maps, key-value hashing, lookup speed', solvedApprox: '14 Problems', widthClass: 'w-[80%]' },
    { name: 'Binary Search', focus: 'Search-space pruning, lower/upper bounds', solvedApprox: '10 Problems', widthClass: 'w-[75%]' },
    { name: 'Two Pointers', focus: 'Opposite-end convergence, partition schemes', solvedApprox: '8 Problems', widthClass: 'w-[70%]' },
    { name: 'Strings', focus: 'Pattern matching, palindromes, substring sliding', solvedApprox: '12 Problems', widthClass: 'w-[78%]' },
    { name: 'Dynamic Programming', focus: 'Memoization, state transitions, optimal substructure', solvedApprox: '6 Problems', widthClass: 'w-[65%]' },
  ];

  return (
    <section id="problem-solving" className="py-20 lg:py-28 border-b border-[#1A1A1A] bg-[#111111] text-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-b border-[#2A2A2A] pb-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 bg-[#C7FF3D] animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#C7FF3D] font-bold">
                05 // Algorithmic Rigor &amp; Problem Solving
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none">
              I DON&apos;T JUST BUILD.<br />
              <span className="text-[#C7FF3D]">I ALSO SOLVE.</span>
            </h2>
          </div>
          <div className="text-xs font-mono text-[#888888] flex items-center gap-2">
            <span>HANDLE: </span>
            <span className="text-[#C7FF3D] font-bold bg-[#1C1C1C] px-2 py-1 border border-[#333333]">
              {profile.leetcode.username}
            </span>
          </div>
        </div>

        {/* 3 Core Metric Editorial Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Metric 1 */}
          <div
            className="p-8 bg-[#181818] border-2 border-[#2A2A2A] hover:border-[#C7FF3D] hover:-translate-y-1.5 transition-all duration-200 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#C7FF3D]/5 rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform" />
            <div className="flex items-center justify-between mb-2">
              <span className="text-5xl sm:text-6xl font-black font-mono text-white tabular-nums block">
                60+
              </span>
              <Award className="w-7 h-7 text-[#C7FF3D] group-hover:rotate-12 transition-transform" />
            </div>
            <span className="text-sm font-bold uppercase tracking-wider text-[#C7FF3D] mt-2 block font-mono">
              PROBLEMS SOLVED
            </span>
            <p className="text-xs text-[#AAAAAA] mt-2 leading-relaxed">
              Consistently practicing core algorithmic problem solving with strict emphasis on Big-O time and space complexity.
            </p>

            {/* Visual breakdown progress bar */}
            <div className="mt-5 pt-4 border-t border-[#262626]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#888888] mb-1.5">
                <span>CONSISTENCY INDEX</span>
                <span className="text-[#C7FF3D] font-bold">ACTIVE PRACTICE</span>
              </div>
              <div className="w-full bg-[#242424] h-1.5 overflow-hidden">
                <div className="w-[85%] h-full bg-[#C7FF3D] transition-all duration-700" />
              </div>
            </div>
          </div>

          {/* Metric 2 */}
          <div
            className="p-8 bg-[#181818] border-2 border-[#2A2A2A] hover:border-[#C7FF3D] hover:-translate-y-1.5 transition-all duration-200 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#60A5FA]/5 rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform" />
            <div className="flex items-center justify-between mb-2">
              <span className="text-5xl sm:text-6xl font-black font-mono text-white block">
                JAVA
              </span>
              <Zap className="w-7 h-7 text-[#60A5FA] group-hover:rotate-12 transition-transform" />
            </div>
            <span className="text-sm font-bold uppercase tracking-wider text-[#C7FF3D] mt-2 block font-mono">
              PRIMARY DSA LANGUAGE
            </span>
            <p className="text-xs text-[#AAAAAA] mt-2 leading-relaxed">
              Leveraging Java collections, object-oriented encapsulation, and typed data structures for scalable algorithmic implementations.
            </p>

            <div className="mt-5 pt-4 border-t border-[#262626]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#888888] mb-1.5">
                <span>TYPED RIGOR</span>
                <span className="text-[#60A5FA] font-bold">JAVA 17+ OOP</span>
              </div>
              <div className="w-full bg-[#242424] h-1.5 overflow-hidden">
                <div className="w-[92%] h-full bg-[#60A5FA] transition-all duration-700" />
              </div>
            </div>
          </div>

          {/* Metric 3 */}
          <div
            className="p-8 bg-[#181818] border-2 border-[#2A2A2A] hover:border-[#C7FF3D] hover:-translate-y-1.5 transition-all duration-200 relative overflow-hidden group"
          >
            <div className="flex items-center gap-2 mb-2">
              <Terminal className="w-5 h-5 text-[#C7FF3D]" />
              <span className="text-xs font-mono text-[#888888] uppercase">CORE TOPICS</span>
            </div>
            <span className="text-2xl font-black font-mono text-white block">
              DSA FOUNDATIONS
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#C7FF3D] mt-1 block font-mono">
              ARRAYS • HASHING • BINARY SEARCH • DP
            </span>
            <p className="text-xs text-[#AAAAAA] mt-2 leading-relaxed">
              Focusing on conceptual depth, edge cases, and algorithmic optimality rather than metric inflation.
            </p>

            <div className="mt-5 pt-4 border-t border-[#262626]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#888888] mb-1.5">
                <span>TOPIC DIVERSITY</span>
                <span className="text-[#C7FF3D] font-bold">6 CORE DOMAINS</span>
              </div>
              <div className="w-full bg-[#242424] h-1.5 overflow-hidden">
                <div className="w-[80%] h-full bg-[#C7FF3D] transition-all duration-700" />
              </div>
            </div>
          </div>
        </div>

        {/* Breakdown of Topic Focus Areas */}
        <div className="bg-[#181818] border border-[#2E2E2E] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#2A2A2A] gap-4 mb-6">
            <div>
              <h3 className="text-lg font-bold uppercase tracking-tight text-white flex items-center gap-2">
                <Code2 className="w-5 h-5 text-[#C7FF3D]" />
                <span>Verified Problem-Solving Domains</span>
              </h3>
              <p className="text-xs text-[#888888] font-mono mt-1">
                Techniques actively applied across LeetCode practice and system optimization
              </p>
            </div>

            <a
              href={profile.leetcode.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider bg-[#C7FF3D] text-[#111111] hover:bg-white transition-all shadow-[2px_2px_0px_0px_#FFFFFF] self-start sm:self-auto"
            >
              <span>View LeetCode Profile</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {topics.map((t, idx) => (
              <div
                key={t.name}
                className="p-4 bg-[#121212] border border-[#262626] hover:border-[#C7FF3D] hover:-translate-y-1 transition-all duration-150 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="text-[#888888]">DOMAIN 0{idx + 1}</span>
                    <span className="text-[10px] text-[#C7FF3D] font-bold">{t.solvedApprox}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#C7FF3D] shrink-0" />
                    <span>{t.name}</span>
                  </div>
                  <p className="text-xs text-[#888888] font-mono mt-1.5 pl-6">
                    {t.focus}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1F1F1F]">
                  <div className="w-full bg-[#1A1A1A] h-1 overflow-hidden">
                    <div className={`${t.widthClass} h-full bg-[#C7FF3D] transition-all duration-700`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
