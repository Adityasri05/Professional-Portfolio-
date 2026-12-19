import { LifecycleStage } from '@/data/projects';

interface LifecycleBadgeProps {
  stage: LifecycleStage;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  className?: string;
}

export default function LifecycleBadge({
  stage,
  size = 'sm',
  variant = 'light',
  className = '',
}: LifecycleBadgeProps) {
  const configs: Record<
    LifecycleStage,
    {
      label: string;
      dotColor: string;
      pulse: boolean;
      lightBg: string;
      lightText: string;
      lightBorder: string;
      darkBg: string;
      darkText: string;
      darkBorder: string;
      tooltip: string;
    }
  > = {
    Production: {
      label: 'Production',
      dotColor: 'bg-emerald-500',
      pulse: true,
      lightBg: 'bg-emerald-50/90',
      lightText: 'text-emerald-950',
      lightBorder: 'border-emerald-500/50 shadow-[0px_0px_6px_rgba(16,185,129,0.2)]',
      darkBg: 'bg-emerald-950/80',
      darkText: 'text-emerald-300',
      darkBorder: 'border-emerald-500/60 shadow-[0px_0px_8px_rgba(16,185,129,0.3)]',
      tooltip: 'Production: Live deployed system in continuous operation with verified users/uptime',
    },
    MVP: {
      label: 'MVP Stage',
      dotColor: 'bg-amber-500',
      pulse: false,
      lightBg: 'bg-amber-50/90',
      lightText: 'text-amber-950',
      lightBorder: 'border-amber-500/50',
      darkBg: 'bg-amber-950/80',
      darkText: 'text-amber-300',
      darkBorder: 'border-amber-500/50',
      tooltip: 'MVP: Minimum Viable Product with verified core functionality and active iteration',
    },
    Beta: {
      label: 'Beta',
      dotColor: 'bg-indigo-500',
      pulse: false,
      lightBg: 'bg-indigo-50/90',
      lightText: 'text-indigo-950',
      lightBorder: 'border-indigo-500/50',
      darkBg: 'bg-indigo-950/80',
      darkText: 'text-indigo-300',
      darkBorder: 'border-indigo-500/50',
      tooltip: 'Beta: Under active testing, refinement & user cohort validation',
    },
    Concept: {
      label: 'Concept',
      dotColor: 'bg-sky-500',
      pulse: false,
      lightBg: 'bg-sky-50/90',
      lightText: 'text-sky-950',
      lightBorder: 'border-sky-500/50',
      darkBg: 'bg-sky-950/80',
      darkText: 'text-sky-300',
      darkBorder: 'border-sky-500/50',
      tooltip: 'Concept: Architectural research, systems modeling & feasibility prototype',
    },
  };

  const c = configs[stage] || configs.MVP;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-xs',
  }[size];

  const colorClasses =
    variant === 'dark'
      ? `${c.darkBg} ${c.darkText} ${c.darkBorder}`
      : `${c.lightBg} ${c.lightText} ${c.lightBorder}`;

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono uppercase tracking-wider font-bold border transition-colors select-none ${sizeClasses} ${colorClasses} ${className}`}
      title={c.tooltip}
    >
      {c.pulse ? (
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
      ) : (
        <span className={`w-1.5 h-1.5 rounded-full ${c.dotColor} shrink-0`} />
      )}
      <span>{c.label}</span>
    </span>
  );
}
