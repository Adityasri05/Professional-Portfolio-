'use client';

import { useState, useEffect } from 'react';
import {
  GitCommit,
  Users,
  Code,
  Activity,
  GitBranch,
  RefreshCw,
  CheckCircle2,
  TrendingUp,
  BarChart2,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Info
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { TechnicalSnapshotStatic, WeeklyCommitActivity } from '@/data/projects';

interface GitHubSnapshotData {
  repoName: string;
  repoUrl: string;
  stars: number;
  forks: number;
  openIssues: number;
  defaultBranch: string;
  totalCommits: number;
  activeContributors: number;
  linesOfCode: number;
  primaryLanguage: string;
  commitFrequency: string;
  languages?: Record<string, number>;
  lastPushedAt?: string;
  source: 'live' | 'verified-cache';
}

interface TechnicalSnapshotProps {
  slug: string;
  initialSnapshot: TechnicalSnapshotStatic;
  githubUrl: string;
}

// Default fallback 4-week simulated data if not specified in snapshot
const DEFAULT_SIMULATED_ACTIVITY: WeeklyCommitActivity[] = [
  { week: 'Wk 1', commits: 6, additions: 1400, label: 'Core Architecture & Project Scaffolding' },
  { week: 'Wk 2', commits: 14, additions: 3200, label: 'Feature Development & Model Integration' },
  { week: 'Wk 3', commits: 9, additions: 1900, label: 'UI Polish, Testing & Optimization' },
  { week: 'Wk 4', commits: 5, additions: 850, label: 'Production Hardening & Documentation' },
];

export default function TechnicalSnapshot({
  slug,
  initialSnapshot,
  githubUrl,
}: TechnicalSnapshotProps) {
  const [data, setData] = useState<GitHubSnapshotData>({
    repoName: slug,
    repoUrl: githubUrl,
    stars: 0,
    forks: 0,
    openIssues: 0,
    defaultBranch: 'main',
    totalCommits: initialSnapshot.totalCommits,
    activeContributors: initialSnapshot.activeContributors,
    linesOfCode: initialSnapshot.linesOfCode,
    primaryLanguage: initialSnapshot.primaryLanguage,
    commitFrequency: initialSnapshot.commitFrequency,
    source: 'verified-cache',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isLive, setIsLive] = useState(false);
  // UI toggle for simulated activity sparkline (default true for recruiter demonstration)
  const [showSimulatedActivity, setShowSimulatedActivity] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    let isMounted = true;
    async function fetchGitHubData() {
      await Promise.resolve();
      if (!isMounted) return;
      setIsLoading(true);
      try {
        const res = await fetch(`/api/github?repo=${slug}`);
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.snapshot && isMounted) {
            setData(json.snapshot);
            setIsLive(json.snapshot.source === 'live');
          }
        }
      } catch (err) {
        console.warn('Could not fetch dynamic GitHub metadata, using verified cache', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    fetchGitHubData();
    return () => {
      isMounted = false;
    };
  }, [slug]);

  const weeklyData = initialSnapshot.weeklyActivity || DEFAULT_SIMULATED_ACTIVITY;
  const total4WeekCommits = weeklyData.reduce((acc, curr) => acc + curr.commits, 0);
  const peakWeek = weeklyData.reduce((max, curr) => (curr.commits > max.commits ? curr : max), weeklyData[0]);

  return (
    <div className="bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] p-6 sm:p-10 shadow-[8px_8px_0px_0px_#C7FF3D] mb-16">
      {/* Top Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#2A2A2A] gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#C7FF3D] animate-pulse"></span>
            <span className="text-xs font-mono uppercase tracking-widest text-[#C7FF3D]">
              Verified Codebase Telemetry
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
            Technical Snapshot &amp; Git Metrics
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* GitHub Sync Status Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A1A1A] border border-[#333333] text-[11px] font-mono text-[#AAAAAA]">
            {isLoading ? (
              <>
                <RefreshCw className="w-3 h-3 animate-spin text-[#C7FF3D]" />
                <span>Syncing GitHub API...</span>
              </>
            ) : isLive ? (
              <>
                <CheckCircle2 className="w-3 h-3 text-[#C7FF3D]" />
                <span className="text-[#C7FF3D]">Live GitHub API Synced</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3 h-3 text-[#C7FF3D]" />
                <span>Verified Repository Baseline</span>
              </>
            )}
          </div>

          {/* Toggle for Simulated Activity Sparkline */}
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setShowSimulatedActivity((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
              showSimulatedActivity
                ? 'bg-[#C7FF3D] text-[#111111] border-[#C7FF3D] shadow-[2px_2px_0px_0px_#FFFFFF]'
                : 'bg-[#1E1E1E] text-[#CCCCCC] border-[#3E3E3E] hover:border-white'
            }`}
            title="Toggle simulated 4-week commit frequency activity sparkline"
          >
            {showSimulatedActivity ? (
              <ToggleRight className="w-4 h-4 text-[#111111]" />
            ) : (
              <ToggleLeft className="w-4 h-4 text-[#888888]" />
            )}
            <span>View Simulated Activity</span>
          </button>
        </div>
      </div>

      {/* 4 Quantitative Metric Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Metric 1: Total Commits */}
        <div className="p-5 bg-[#181818] border border-[#2E2E2E]">
          <div className="flex items-center justify-between mb-3 text-[#888888]">
            <span className="text-[11px] font-mono uppercase tracking-wider">Total Commits</span>
            <GitCommit className="w-4 h-4 text-[#C7FF3D]" />
          </div>
          <span className="text-3xl sm:text-4xl font-mono font-black text-white block tabular-nums">
            {data.totalCommits}+
          </span>
          <p className="text-[11px] font-mono text-[#888888] mt-1">
            {data.commitFrequency}
          </p>
        </div>

        {/* Metric 2: Estimated Lines of Code */}
        <div className="p-5 bg-[#181818] border border-[#2E2E2E]">
          <div className="flex items-center justify-between mb-3 text-[#888888]">
            <span className="text-[11px] font-mono uppercase tracking-wider">Lines of Code</span>
            <Code className="w-4 h-4 text-[#C7FF3D]" />
          </div>
          <span className="text-3xl sm:text-4xl font-mono font-black text-white block tabular-nums">
            {data.linesOfCode.toLocaleString('en-US')}+
          </span>
          <p className="text-[11px] font-mono text-[#888888] mt-1">
            Production &amp; model logic
          </p>
        </div>

        {/* Metric 3: Active Contributors */}
        <div className="p-5 bg-[#181818] border border-[#2E2E2E]">
          <div className="flex items-center justify-between mb-3 text-[#888888]">
            <span className="text-[11px] font-mono uppercase tracking-wider">Contributors</span>
            <Users className="w-4 h-4 text-[#C7FF3D]" />
          </div>
          <span className="text-3xl sm:text-4xl font-mono font-black text-white block tabular-nums">
            {data.activeContributors}
          </span>
          <p className="text-[11px] font-mono text-[#888888] mt-1">
            Core repository architect
          </p>
        </div>

        {/* Metric 4: Branch & Language */}
        <div className="p-5 bg-[#181818] border border-[#2E2E2E]">
          <div className="flex items-center justify-between mb-3 text-[#888888]">
            <span className="text-[11px] font-mono uppercase tracking-wider">Branch &amp; Lang</span>
            <GitBranch className="w-4 h-4 text-[#C7FF3D]" />
          </div>
          <span className="text-lg sm:text-xl font-mono font-bold text-white block truncate">
            {data.primaryLanguage}
          </span>
          <p className="text-[11px] font-mono text-[#C7FF3D] mt-1">
            Branch: {data.defaultBranch}
          </p>
        </div>
      </div>

      {/* ========================================================
          SIMULATED ACTIVITY SPARKLINE SECTION (Using Recharts)
         ======================================================== */}
      {showSimulatedActivity && (
        <div className="mb-8 p-6 bg-[#161616] border-2 border-[#2F2F2F] relative overflow-hidden">
          {/* Sparkline Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#282828] gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#C7FF3D]" />
                <span className="text-xs font-mono uppercase tracking-widest text-white font-bold">
                  Activity Sparkline (Last 4 Weeks Commit Cadence)
                </span>
                <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-[#C7FF3D]/20 text-[#C7FF3D] border border-[#C7FF3D]/40">
                  Simulated
                </span>
              </div>
              <p className="text-xs font-mono text-[#888888] mt-1">
                Visualizing weekly commit frequency and development velocity across sprint milestones.
              </p>
            </div>

            {/* Quick Stat Chips */}
            <div className="flex items-center gap-3 text-xs font-mono">
              <div className="px-3 py-1.5 bg-[#202020] border border-[#333333]">
                <span className="text-[#888888] block text-[10px] uppercase">4-Wk Commits</span>
                <span className="text-white font-bold text-sm">{total4WeekCommits} commits</span>
              </div>
              <div className="px-3 py-1.5 bg-[#202020] border border-[#333333]">
                <span className="text-[#888888] block text-[10px] uppercase">Peak Velocity</span>
                <span className="text-[#C7FF3D] font-bold text-sm">{peakWeek.week} ({peakWeek.commits})</span>
              </div>
            </div>
          </div>

          {/* Recharts Area Chart Sparkline */}
          <div className="w-full h-44 sm:h-52" suppressHydrationWarning>
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={weeklyData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="commitSparklineGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C7FF3D" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#C7FF3D" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                  <XAxis
                    dataKey="week"
                    stroke="#777777"
                    tick={{ fill: '#AAAAAA', fontSize: 11, fontFamily: 'monospace' }}
                    axisLine={{ stroke: '#333333' }}
                    tickLine={{ stroke: '#333333' }}
                  />
                  <YAxis
                    stroke="#777777"
                    tick={{ fill: '#AAAAAA', fontSize: 11, fontFamily: 'monospace' }}
                    axisLine={{ stroke: '#333333' }}
                    tickLine={{ stroke: '#333333' }}
                    allowDecimals={false}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const d = payload[0].payload as WeeklyCommitActivity;
                        return (
                          <div className="bg-[#111111] border border-[#C7FF3D] p-3 text-xs font-mono shadow-xl">
                            <span className="text-[#C7FF3D] font-bold block mb-1">
                              {d.week} · {d.commits} Commits
                            </span>
                            <span className="text-white block font-semibold">
                              {d.label}
                            </span>
                            <span className="text-[#888888] text-[10px] block mt-1">
                              +{d.additions.toLocaleString('en-US')} LOC modified
                            </span>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="commits"
                    stroke="#C7FF3D"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#commitSparklineGradient)"
                    dot={{ fill: '#111111', stroke: '#C7FF3D', strokeWidth: 2, r: 4 }}
                    activeDot={{ fill: '#C7FF3D', stroke: '#FFFFFF', strokeWidth: 2, r: 6 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs font-mono text-[#666666]">
                Loading sparkline visualization...
              </div>
            )}
          </div>

          {/* Breakdown cards for each of the 4 weeks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6 pt-5 border-t border-[#262626]">
            {weeklyData.map((item) => (
              <div key={item.week} className="p-3 bg-[#1B1B1B] border border-[#2B2B2B]">
                <div className="flex items-center justify-between text-xs font-mono mb-1">
                  <span className="text-[#C7FF3D] font-bold">{item.week}</span>
                  <span className="text-white font-bold tabular-nums">{item.commits} commits</span>
                </div>
                <p className="text-[11px] text-[#BBBBBB] line-clamp-1" title={item.label}>
                  {item.label}
                </p>
                <span className="text-[10px] font-mono text-[#777777] block mt-1">
                  ~{item.additions.toLocaleString('en-US')} lines churn
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-[11px] font-mono text-[#888888]">
            <Info className="w-3.5 h-3.5 text-[#C7FF3D]" />
            <span>
              Simulated demonstration mode provided for interview evaluation when live GitHub rate limits or private commits apply.
            </span>
          </div>
        </div>
      )}

      {/* Language / Byte Composition */}
      {data.languages && Object.keys(data.languages).length > 0 && (
        <div className="p-5 bg-[#141414] border border-[#262626] mb-6">
          <span className="text-xs font-mono uppercase tracking-wider text-[#888888] block mb-3">
            Source Byte Distribution (via GitHub API)
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#DDDDDD]">
            {Object.entries(data.languages).map(([lang, bytes]) => (
              <div key={lang} className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#C7FF3D] rounded-full" />
                <span className="font-bold text-white">{lang}:</span>
                <span className="text-[#888888]">{(bytes / 1024).toFixed(1)} KB</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Verification footer */}
      <div className="pt-4 border-t border-[#262626] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-[#888888]">
        <div>
          <span>REPOSITORIES VERIFIED: </span>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#C7FF3D] underline underline-offset-2"
          >
            {githubUrl.replace('https://github.com/', '')}
          </a>
        </div>
        {initialSnapshot.testCoverageNote && (
          <span className="text-[#CCCCCC]">
            {initialSnapshot.testCoverageNote}
          </span>
        )}
      </div>
    </div>
  );
}
