import { LifecycleStage } from '@/data/projects';

interface StageBadgeProps {
  stage: LifecycleStage;
  className?: string;
  variant?: 'light' | 'dark';
}

export default function StageBadge({
  stage,
  className = '',
  variant = 'light',
}: StageBadgeProps) {
  const stageConfig: Record<
    LifecycleStage,
    { label: string; dotColor: string; bgLight: string; textLight: string; bgDark: string }
  > = {
    Concept: {
      label: 'Concept',
      dotColor: 'bg-amber-400',
      bgLight: 'bg-amber-50 text-amber-900 border-amber-300',
      textLight: 'text-amber-700',
      bgDark: 'bg-amber-950/60 text-amber-300 border-amber-700/60',
    },
    MVP: {
      label: 'MVP Stage',
      dotColor: 'bg-indigo-400',
      bgLight: 'bg-indigo-50 text-indigo-900 border-indigo-300',
      textLight: 'text-indigo-700',
      bgDark: 'bg-indigo-950/60 text-indigo-300 border-indigo-700/60',
    },
    Beta: {
      label: 'Beta',
      dotColor: 'bg-purple-400',
      bgLight: 'bg-purple-50 text-purple-900 border-purple-300',
      textLight: 'text-purple-700',
      bgDark: 'bg-purple-950/60 text-purple-300 border-purple-700/60',
    },
    Production: {
      label: 'Production',
      dotColor: 'bg-[#C7FF3D]',
      bgLight: 'bg-[#111111] text-[#C7FF3D] border-[#111111]',
      textLight: 'text-[#111111]',
      bgDark: 'bg-[#1C2611] text-[#C7FF3D] border-[#3B5418]',
    },
  };

  const config = stageConfig[stage] || stageConfig.MVP;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wider border transition-colors ${
        variant === 'dark' ? config.bgDark : config.bgLight
      } ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dotColor} shrink-0`} />
      <span>{config.label}</span>
    </span>
  );
}
