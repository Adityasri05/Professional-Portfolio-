'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Terminal,
  Cpu,
  Server,
  Database,
  User,
  Layout,
  GitBranch,
  BarChart3,
  Mic,
  Languages,
  Volume2,
  Shield,
  Workflow,
  Radio,
  FileCheck,
  Play,
  Pause,
  RotateCcw,
  Activity,
  Zap,
  CheckCircle2,
  Code2,
  Sliders,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface ArchitectureWorkflowStep {
  step: string;
  label: string;
  sublabel: string;
  icon?: string;
}

interface SystemArchitectureVisualizationProps {
  workflow: ArchitectureWorkflowStep[];
}

export default function SystemArchitectureVisualization({
  workflow,
}: SystemArchitectureVisualizationProps) {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'telemetry' | 'payload'>('telemetry');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play simulation interval
  useEffect(() => {
    if (isPlaying) {
      const intervalMs = Math.round(1800 / speedMultiplier);
      timerRef.current = setInterval(() => {
        setActiveStepIndex((prev) => (prev + 1) % workflow.length);
      }, intervalMs);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, speedMultiplier, workflow.length]);

  const handleStepClick = (index: number) => {
    setActiveStepIndex(index);
    setIsPlaying(false);
  };

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActiveStepIndex(0);
  };

  const activeStep = workflow[activeStepIndex] || workflow[0];

  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'User':
        return <User className="w-4 h-4" />;
      case 'Layout':
        return <Layout className="w-4 h-4" />;
      case 'Server':
        return <Server className="w-4 h-4" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4" />;
      case 'GitBranch':
        return <GitBranch className="w-4 h-4" />;
      case 'Database':
        return <Database className="w-4 h-4" />;
      case 'BarChart3':
        return <BarChart3 className="w-4 h-4" />;
      case 'Mic':
        return <Mic className="w-4 h-4" />;
      case 'Languages':
        return <Languages className="w-4 h-4" />;
      case 'Volume2':
        return <Volume2 className="w-4 h-4" />;
      case 'Shield':
        return <Shield className="w-4 h-4" />;
      case 'Radio':
        return <Radio className="w-4 h-4" />;
      case 'FileCheck':
        return <FileCheck className="w-4 h-4" />;
      case 'Workflow':
        return <Workflow className="w-4 h-4" />;
      default:
        return <Terminal className="w-4 h-4" />;
    }
  };

  // Generate contextual technical details based on step info
  const getStepTelemetry = (item: ArchitectureWorkflowStep, index: number) => {
    const latencies = ['18ms', '42ms', '85ms', '240ms', '120ms', '15ms', '65ms', '30ms'];
    const protocols = [
      'HTTPS / Multi-part Stream',
      'Reactive WebSocket / SSE',
      'AsyncIO Event Loop / REST',
      'Google GenAI SDK (Gemini 2.5)',
      'Deterministic State Machine',
      'SQLAlchemy 2.0 Async Session',
      'Multi-Agent Consensus Layer',
      'Event Dispatcher / CDN',
    ];
    const retryPolicies = [
      'Exponential Backoff 3x',
      'Reconnection Guard with Heartbeat',
      'Circuit Breaker Threshold 5%',
      'Rate Limit Token Bucket',
      'Strict Type Guardrails',
      'ACID Transaction Isolation',
      'Consensus Majority Quorum',
      'Idempotent Delivery Key',
    ];

    return {
      latency: latencies[index % latencies.length],
      protocol: protocols[index % protocols.length],
      retryPolicy: retryPolicies[index % retryPolicies.length],
      status: index === activeStepIndex ? (isPlaying ? 'STREAMING' : 'SELECTED') : index < activeStepIndex ? 'VERIFIED' : 'PENDING',
    };
  };

  const getStepPayload = (item: ArchitectureWorkflowStep, index: number) => {
    return JSON.stringify(
      {
        pipeline_stage: `STAGE_${item.step}`,
        node_identifier: item.label.toLowerCase().replace(/[^a-z0-9]/g, '_'),
        subsystem: item.sublabel,
        metrics: {
          latency_sla: getStepTelemetry(item, index).latency,
          validation_protocol: 'Pydantic_v2_Strict',
          state: index <= activeStepIndex ? 'PASSED' : 'ENQUEUED',
        },
        payload_checksum: `0x${((index + 1) * 314159).toString(16).slice(0, 8)}`,
      },
      null,
      2
    );
  };

  return (
    <div className="bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] p-6 sm:p-8 lg:p-10 shadow-[8px_8px_0px_0px_#C7FF3D] mb-16 relative overflow-hidden">
      {/* Background architectural grid lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-grid-lime-lines" />

      {/* Top Header with Interactive Simulation Controls */}
      <div
        className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-[#2A2A2A] gap-4 mb-6 relative z-10"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C7FF3D] animate-ping opacity-75" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#C7FF3D] font-bold">
              04 // Interactive Architecture
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white flex items-center gap-3">
            <span>End-to-End Pipeline &amp; Data Flow</span>
          </h2>
          <p className="text-xs font-mono text-[#888888] mt-1">
            Click any step to inspect execution telemetry, or simulate real-time packet transit.
          </p>
        </div>

        {/* Interactive Simulation Control Toolbar */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 bg-[#181818] p-2 border border-[#2E2E2E]">
          <button
            type="button"
            suppressHydrationWarning
            onClick={handleTogglePlay}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
              isPlaying
                ? 'bg-[#C7FF3D] text-[#111111] border-[#C7FF3D] shadow-[2px_2px_0px_0px_#FFFFFF]'
                : 'bg-[#222222] text-white border-[#3A3A3A] hover:border-[#C7FF3D]'
            }`}
            title={isPlaying ? 'Pause pipeline simulation' : 'Start interactive flow simulation'}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-[#111111]" />
                <span>PAUSE FLOW</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-[#C7FF3D]" />
                <span>SIMULATE FLOW</span>
              </>
            )}
          </button>

          <button
            type="button"
            suppressHydrationWarning
            onClick={handleReset}
            className="p-1.5 bg-[#222222] text-[#888888] hover:text-white border border-[#3A3A3A] hover:border-[#666666] transition-colors"
            title="Reset simulation to step 1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <div className="h-4 w-px bg-[#333333]" />

          {/* Speed Toggle */}
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setSpeedMultiplier((prev) => (prev === 1 ? 2 : 1))}
            className="px-2 py-1 text-[11px] font-mono text-[#AAAAAA] hover:text-[#C7FF3D] transition-colors border border-transparent hover:border-[#333333]"
            title="Change animation pace"
          >
            {speedMultiplier}x SPEED
          </button>
        </div>
      </div>

      {/* Global Pipeline Progress Bar */}
      <div className="mb-6 bg-[#181818] border border-[#2A2A2A] p-2 relative z-10">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#888888] mb-1.5 px-1">
          <div className="flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-[#C7FF3D]" />
            <span className="text-white font-bold">PIPELINE EXECUTION STATE</span>
            <span className="text-[#C7FF3D]">[{activeStep.step}/{workflow.length.toString().padStart(2, '0')}]</span>
          </div>
          <span className="text-[#AAAAAA]">
            {isPlaying ? 'TRANSIT SIMULATION IN PROGRESS...' : 'INSPECTING NODE METRICS'}
          </span>
        </div>
        <div className="w-full bg-[#242424] h-2 relative overflow-hidden">
          <div
            suppressHydrationWarning
            className="h-full bg-[#C7FF3D] shadow-[0_0_12px_#C7FF3D] transition-all duration-300"
            style={{ width: `${Math.round(((activeStepIndex + 1) / workflow.length) * 100)}%` }}
          />
        </div>
      </div>

      {/* Architecture Steps Grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 relative z-10"
      >
        {workflow.map((item, index) => {
          const isActive = index === activeStepIndex;
          const isPassed = index < activeStepIndex;
          const telemetry = getStepTelemetry(item, index);

          return (
            <div
              key={item.step}
              onClick={() => handleStepClick(index)}
              className={`p-5 cursor-pointer transition-all duration-200 hover:-translate-y-1.5 flex flex-col justify-between group relative select-none ${
                isActive
                  ? 'bg-[#1D1D1D] border-2 border-[#C7FF3D] shadow-[0_0_24px_rgba(199,255,61,0.22)]'
                  : isPassed
                  ? 'bg-[#181818] border border-[#383838] opacity-90'
                  : 'bg-[#161616] border border-[#2A2A2A] hover:border-[#666666]'
              }`}
            >
              {/* Corner Active Beacon */}
              {isActive && (
                <div className="absolute -top-1.5 -right-1.5 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C7FF3D] opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C7FF3D]" />
                </div>
              )}

              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#262626] mb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-mono font-bold tracking-wider ${
                        isActive ? 'text-[#C7FF3D]' : 'text-[#888888]'
                      }`}
                    >
                      STEP {item.step}
                    </span>
                    {isActive && (
                      <span className="px-1.5 py-0.2 text-[9px] font-mono font-bold bg-[#C7FF3D] text-[#111111]">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <span
                    className={`p-1 transition-colors ${
                      isActive
                        ? 'text-[#111111] bg-[#C7FF3D]'
                        : 'text-[#888888] group-hover:text-white bg-[#222222]'
                    }`}
                  >
                    {getIcon(item.icon)}
                  </span>
                </div>

                <h3
                  className={`text-base font-bold uppercase transition-colors leading-tight ${
                    isActive ? 'text-[#C7FF3D]' : 'text-white group-hover:text-[#C7FF3D]'
                  }`}
                >
                  {item.label}
                </h3>
                <p className="text-xs font-mono text-[#AAAAAA] mt-1.5 leading-relaxed">
                  {item.sublabel}
                </p>
              </div>

              {/* Step Sequence Footer */}
              <div className="mt-5 pt-3 border-t border-[#242424] flex items-center justify-between text-[10px] font-mono">
                <span className={isActive ? 'text-[#C7FF3D] font-bold' : 'text-[#666666]'}>
                  {telemetry.status}
                </span>
                <span
                  className={`transition-colors ${
                    isActive ? 'text-[#C7FF3D] font-bold' : 'text-[#444444] group-hover:text-white'
                  }`}
                >
                  {index < workflow.length - 1 ? '→' : '✓'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ========================================================
          DEEP TELEMETRY & DATA PAYLOAD INSPECTOR CONSOLE
         ======================================================== */}
      <div
        className="bg-[#141414] border border-[#2E2E2E] p-5 sm:p-6 relative z-10"
      >
        {/* Console Header Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#262626] gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#C7FF3D]" />
            <span className="text-xs font-mono uppercase font-bold text-white">
              Node Inspector // STEP {activeStep.step}: {activeStep.label}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setActiveTab('telemetry')}
              className={`px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider transition-colors border ${
                activeTab === 'telemetry'
                  ? 'bg-[#C7FF3D] text-[#111111] border-[#C7FF3D]'
                  : 'bg-[#1A1A1A] text-[#888888] border-[#333333] hover:text-white'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Sliders className="w-3 h-3" />
                <span>Node Telemetry</span>
              </span>
            </button>

            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setActiveTab('payload')}
              className={`px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider transition-colors border ${
                activeTab === 'payload'
                  ? 'bg-[#C7FF3D] text-[#111111] border-[#C7FF3D]'
                  : 'bg-[#1A1A1A] text-[#888888] border-[#333333] hover:text-white'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Code2 className="w-3 h-3" />
                <span>Payload Schema</span>
              </span>
            </button>
          </div>
        </div>

        {/* Tab Body */}
        {activeTab === 'telemetry' ? (
          <div
            key="telemetry"
            className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in duration-200"
          >
              <div className="p-3.5 bg-[#1A1A1A] border border-[#2B2B2B]">
                <span className="text-[10px] font-mono uppercase text-[#888888] block mb-1">
                  Network Protocol
                </span>
                <span className="text-xs font-mono font-bold text-[#C7FF3D] block">
                  {getStepTelemetry(activeStep, activeStepIndex).protocol}
                </span>
                <p className="text-[11px] font-mono text-[#888888] mt-1">
                  Decoupled asynchronous boundary
                </p>
              </div>

              <div className="p-3.5 bg-[#1A1A1A] border border-[#2B2B2B]">
                <span className="text-[10px] font-mono uppercase text-[#888888] block mb-1">
                  Latency Budget &amp; SLA
                </span>
                <span className="text-xs font-mono font-bold text-white block">
                  {getStepTelemetry(activeStep, activeStepIndex).latency} P95 Budget
                </span>
                <p className="text-[11px] font-mono text-[#888888] mt-1">
                  Non-blocking event execution
                </p>
              </div>

              <div className="p-3.5 bg-[#1A1A1A] border border-[#2B2B2B]">
                <span className="text-[10px] font-mono uppercase text-[#888888] block mb-1">
                  Fault Tolerance &amp; Guardrails
                </span>
                <span className="text-xs font-mono font-bold text-white block">
                  {getStepTelemetry(activeStep, activeStepIndex).retryPolicy}
                </span>
                <p className="text-[11px] font-mono text-[#888888] mt-1">
                  Automatic failover &amp; log trace
                </p>
              </div>
            </div>
          ) : (
            <div
              key="payload"
              className="p-3 bg-[#0D0D0D] border border-[#262626] overflow-x-auto animate-in fade-in duration-200"
            >
              <pre className="text-xs font-mono text-[#C7FF3D] leading-relaxed">
                <code>{getStepPayload(activeStep, activeStepIndex)}</code>
              </pre>
            </div>
          )}

        {/* Console Execution Log Line */}
        <div className="mt-4 pt-3 border-t border-[#222222] flex items-center justify-between text-[11px] font-mono text-[#777777]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#C7FF3D] rounded-full animate-pulse" />
            <span>TRACE: [NODE_{activeStep.step}] Handshake verified. Data payload formatted &amp; validated.</span>
          </div>
          <span className="hidden sm:inline text-[#555555]">
            ISO-8601 // LIVE_TELEMETRY
          </span>
        </div>
      </div>
    </div>
  );
}
