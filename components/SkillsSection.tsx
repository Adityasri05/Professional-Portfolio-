'use client';

import { useState, useMemo } from 'react';
import { skillCategories, SkillCategory } from '@/data/skills';
import { Sparkles, Search, Filter, Cpu, CheckCircle2, Layers } from 'lucide-react';

export default function SkillsSection() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [searchFilter, setSearchFilter] = useState<string>('');

  const quickPills = ['GenAI', 'RAG', 'LangGraph', 'VectorDB', 'Gemini 2.5', 'FastAPI', 'Next.js', 'Python', 'Java'];

  const filteredCategories = useMemo(() => {
    return skillCategories
      .map((cat) => {
        // Filter by category tab
        if (selectedCategoryId !== 'all' && cat.id !== selectedCategoryId) {
          return null;
        }

        // Filter by search string
        if (!searchFilter.trim()) {
          return cat;
        }

        const query = searchFilter.toLowerCase();
        const categoryMatch = cat.category.toLowerCase().includes(query) || cat.subtitle.toLowerCase().includes(query);
        
        const matchedSkills = cat.skills.filter((s) => {
          return (
            s.name.toLowerCase().includes(query) ||
            s.context.toLowerCase().includes(query) ||
            (s.level && s.level.toLowerCase().includes(query)) ||
            (s.tools && s.tools.some((t) => t.toLowerCase().includes(query)))
          );
        });

        if (categoryMatch || matchedSkills.length > 0) {
          return {
            ...cat,
            skills: matchedSkills.length > 0 ? matchedSkills : cat.skills,
          };
        }

        return null;
      })
      .filter(Boolean) as SkillCategory[];
  }, [selectedCategoryId, searchFilter]);

  return (
    <section id="skills" className="py-20 lg:py-28 border-b border-[#1A1A1A] bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-b border-[#1A1A1A] pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 bg-[#C7FF3D] border border-[#1A1A1A]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65]">
                05 // Technical Proficiency &amp; Tooling
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#111111]">
              Skills &amp; Technologies
            </h2>
          </div>
          <p className="text-sm font-mono text-[#6B6B65] max-w-sm">
            Categorized technical stack supported directly by production architectures, Google GenAI SDK integrations, and algorithmic practice.
          </p>
        </div>

        {/* Interactive Filter Toolbar */}
        <div className="bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] p-4 sm:p-5 shadow-[6px_6px_0px_0px_#1A1A1A] mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Switcher Tabs */}
            <div className="flex items-center gap-1.5 flex-wrap" suppressHydrationWarning>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => {
                  setSelectedCategoryId('all');
                  setSearchFilter('');
                }}
                className={`px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
                  selectedCategoryId === 'all' && !searchFilter
                    ? 'bg-[#C7FF3D] text-[#111111] border-[#C7FF3D] shadow-[2px_2px_0px_0px_#FFFFFF]'
                    : 'bg-[#1E1E1E] text-[#AAAAAA] border-[#333333] hover:border-white'
                }`}
              >
                All ({skillCategories.length})
              </button>

              {skillCategories.map((cat) => {
                const isActive = selectedCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    suppressHydrationWarning
                    onClick={() => {
                      setSelectedCategoryId(cat.id);
                      setSearchFilter('');
                    }}
                    className={`px-2.5 py-1.5 text-xs font-mono font-bold uppercase tracking-tight transition-all border flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#C7FF3D] text-[#111111] border-[#C7FF3D] shadow-[2px_2px_0px_0px_#FFFFFF]'
                        : cat.featured
                        ? 'bg-[#181818] text-[#C7FF3D] border-[#C7FF3D]/50 hover:border-[#C7FF3D]'
                        : 'bg-[#181818] text-[#CCCCCC] border-[#333333] hover:border-white'
                    }`}
                  >
                    {cat.featured && <Sparkles className="w-3 h-3 text-[#C7FF3D]" />}
                    <span>{cat.category.split('&')[0].trim()}</span>
                  </button>
                );
              })}
            </div>

            {/* Quick Keyword Pills & Search */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-mono text-[#888888] uppercase hidden sm:inline">
                QUICK FILTER:
              </span>
              {['GenAI', 'RAG', 'LangGraph', 'VectorDB'].map((pill) => {
                const isActive = searchFilter.toLowerCase() === pill.toLowerCase();
                return (
                  <button
                    key={pill}
                    type="button"
                    suppressHydrationWarning
                    onClick={() => {
                      setSearchFilter(isActive ? '' : pill);
                      setSelectedCategoryId('all');
                    }}
                    className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase transition-all border ${
                      isActive
                        ? 'bg-[#C7FF3D] text-[#111111] border-[#C7FF3D]'
                        : 'bg-[#222222] text-[#C7FF3D] border-[#3A3A3A] hover:border-[#C7FF3D]'
                    }`}
                  >
                    {pill}
                  </button>
                );
              })}

              {searchFilter && (
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setSearchFilter('')}
                  className="px-2 py-0.5 text-[10px] font-mono text-red-400 border border-red-500/30 hover:border-red-400"
                >
                  Clear ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredCategories.map((cat, idx) => (
            <div
              key={cat.id}
              className={`p-6 sm:p-7 bg-white border-2 border-[#1A1A1A] flex flex-col justify-between relative transition-all duration-200 hover:-translate-y-1 ${
                cat.featured
                  ? 'shadow-[8px_8px_0px_0px_#C7FF3D] border-[#1A1A1A] ring-1 ring-[#1A1A1A]'
                  : 'shadow-[4px_4px_0px_0px_#1A1A1A] hover:shadow-[8px_8px_0px_0px_#1A1A1A]'
              }`}
            >
                {/* Highlight ribbon for AI/ML category */}
                {cat.featured && (
                  <div className="absolute top-0 right-0 bg-[#111111] text-[#C7FF3D] px-2.5 py-1 text-[9px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 border-b border-l border-[#1A1A1A]">
                    <Sparkles className="w-3 h-3 text-[#C7FF3D]" />
                    <span>CORE DISCIPLINE</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-[#1A1A1A]/10 mt-1">
                    <span className="text-xs font-mono font-bold text-[#6B6B65]">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#111111] font-bold">
                      {cat.category}
                    </span>
                  </div>

                  <p className="text-xs text-[#6B6B65] mt-2 font-mono">
                    {cat.subtitle}
                  </p>

                  {/* Skill Items List */}
                  <div className="mt-5 space-y-4">
                    {cat.skills.map((skill) => {
                      const isAiSpecialty = /genai|rag|langgraph|vectordb|gemini|prompt|adaptive/i.test(skill.name);
                      return (
                        <div key={skill.name} className="group">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-bold text-[#111111] group-hover:text-black flex items-center gap-1.5">
                              {isAiSpecialty && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#111111] shrink-0" />
                              )}
                              <span>{skill.name}</span>
                            </span>
                            {skill.level && (
                              <span
                                className={`text-[10px] font-mono px-1.5 py-0.5 border ${
                                  cat.featured || isAiSpecialty
                                    ? 'bg-[#111111] text-[#C7FF3D] border-[#111111] font-semibold'
                                    : 'bg-[#F5F3EE] text-[#555555] border-[#1A1A1A]/15 font-medium'
                                }`}
                              >
                                {skill.level}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#555550] mt-1 leading-snug">
                            {skill.context}
                          </p>

                          {/* Tooling and Implementation Tags */}
                          {skill.tools && skill.tools.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {skill.tools.map((tool) => {
                                const isHighlight = /genai|rag|langgraph|vectordb|gemini/i.test(tool);
                                return (
                                  <span
                                    key={tool}
                                    className={`px-1.5 py-0.5 text-[9px] font-mono font-medium border ${
                                      isHighlight
                                        ? 'bg-[#111111] text-[#C7FF3D] border-[#111111] font-bold'
                                        : cat.featured
                                        ? 'bg-[#F5F3EE] text-[#111111] border-[#1A1A1A]/30 font-semibold'
                                        : 'bg-[#FAF9F5] text-[#666666] border-[#1A1A1A]/10'
                                    }`}
                                  >
                                    {tool}
                                  </span>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between text-[10px] font-mono uppercase text-[#888888]">
                  <span>
                    {cat.featured ? 'DEPLOYED IN PRODUCTION' : 'VERIFIED IN CODEBASE'}
                  </span>
                  {cat.featured && (
                    <span className="text-[#111111] font-bold">
                      HIREVIUM ARCHITECTURE
                    </span>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
