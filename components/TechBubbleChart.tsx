'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import * as d3 from 'd3';
import {
  Network,
  Sparkles,
  Cpu,
  Layers,
  Database,
  Search,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  ArrowUpRight,
  Filter,
  CheckCircle2,
  Info,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { projects } from '@/data/projects';

interface TechNode extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  type: 'tech' | 'project';
  category: 'ai-ml' | 'frontend' | 'backend' | 'database' | 'cloud' | 'project';
  radius: number;
  slug?: string;
  tagline?: string;
  projectCount?: number;
  techCount?: number;
  stage?: string;
  color: string;
  role?: string;
  x?: number;
  y?: number;
  fx?: number | null;
  fy?: number | null;
}

interface TechLink extends d3.SimulationLinkDatum<TechNode> {
  source: string | TechNode;
  target: string | TechNode;
  category: string;
}

// Category color definitions matching editorial neo-brutalist palette
const CATEGORY_COLORS = {
  'ai-ml': '#C7FF3D',     // Electric Lime
  'frontend': '#60A5FA',  // Cyan Blue
  'backend': '#F59E0B',   // Amber
  'database': '#A78BFA',  // Violet
  'cloud': '#34D399',     // Emerald
  'project': '#FFFFFF',   // Stark White for Project Nodes
};

export default function TechBubbleChart() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Filter states
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<TechNode | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [hoveredNode, setHoveredNode] = useState<TechNode | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Dimensions state
  const [dimensions, setDimensions] = useState({ width: 900, height: 600 });

  // Base raw data
  const rawData = useMemo(() => {
    const techMap = new Map<string, { category: 'ai-ml' | 'frontend' | 'backend' | 'database' | 'cloud'; projects: string[] }>();

    // Seed core technologies requested & used across projects
    const register = (tech: string, cat: 'ai-ml' | 'frontend' | 'backend' | 'database' | 'cloud', projectSlug: string) => {
      if (!techMap.has(tech)) {
        techMap.set(tech, { category: cat, projects: [] });
      }
      const entry = techMap.get(tech)!;
      if (!entry.projects.includes(projectSlug)) {
        entry.projects.push(projectSlug);
      }
    };

    // Register project-to-tech mappings
    // Hirevium
    register('Gemini (GenAI)', 'ai-ml', 'hirevium');
    register('LangGraph', 'ai-ml', 'hirevium');
    register('RAG', 'ai-ml', 'hirevium');
    register('VectorDB', 'ai-ml', 'hirevium');
    register('FastAPI', 'backend', 'hirevium');
    register('Next.js', 'frontend', 'hirevium');
    register('TypeScript', 'frontend', 'hirevium');
    register('Python', 'backend', 'hirevium');
    register('SQLAlchemy', 'database', 'hirevium');

    // Shikshamitra AI
    register('Gemini (GenAI)', 'ai-ml', 'shikshamitra-ai');
    register('LangGraph', 'ai-ml', 'shikshamitra-ai');
    register('RAG', 'ai-ml', 'shikshamitra-ai');
    register('VectorDB', 'ai-ml', 'shikshamitra-ai');
    register('FastAPI', 'backend', 'shikshamitra-ai');
    register('Python', 'backend', 'shikshamitra-ai');
    register('Next.js', 'frontend', 'shikshamitra-ai');

    // VoteWise India
    register('Gemini (GenAI)', 'ai-ml', 'votewise-india');
    register('RAG', 'ai-ml', 'votewise-india');
    register('Next.js', 'frontend', 'votewise-india');
    register('TypeScript', 'frontend', 'votewise-india');
    register('Google Maps API', 'cloud', 'votewise-india');

    // Buzzing
    register('Next.js', 'frontend', 'buzzingg');
    register('React', 'frontend', 'buzzingg');
    register('TypeScript', 'frontend', 'buzzingg');
    register('Firebase', 'backend', 'buzzingg');

    // Fin Guard
    register('Machine Learning', 'ai-ml', 'finguard');
    register('VectorDB', 'ai-ml', 'finguard');
    register('FastAPI', 'backend', 'finguard');
    register('Python', 'backend', 'finguard');
    register('SQLAlchemy', 'database', 'finguard');

    // Hack Help Bot
    register('Gemini (GenAI)', 'ai-ml', 'hack-help-bot');
    register('LangGraph', 'ai-ml', 'hack-help-bot');
    register('Next.js', 'frontend', 'hack-help-bot');
    register('TypeScript', 'frontend', 'hack-help-bot');

    // KrishiSetu
    register('FastAPI', 'backend', 'krishisetu');
    register('Python', 'backend', 'krishisetu');
    register('Next.js', 'frontend', 'krishisetu');
    register('SQLAlchemy', 'database', 'krishisetu');

    // Construct Node List
    const nodes: TechNode[] = [];
    const links: TechLink[] = [];

    // Add Technology Nodes
    techMap.forEach((meta, techName) => {
      const radius = 24 + meta.projects.length * 4.5;
      nodes.push({
        id: `tech-${techName}`,
        name: techName,
        type: 'tech',
        category: meta.category,
        radius,
        projectCount: meta.projects.length,
        color: CATEGORY_COLORS[meta.category],
      });

      // Add Links to Projects
      meta.projects.forEach((slug) => {
        links.push({
          source: `tech-${techName}`,
          target: `proj-${slug}`,
          category: meta.category,
        });
      });
    });

    // Add Project Nodes
    projects.forEach((proj) => {
      nodes.push({
        id: `proj-${proj.slug}`,
        name: proj.title,
        type: 'project',
        category: 'project',
        radius: 34,
        slug: proj.slug,
        tagline: proj.tagline,
        stage: proj.lifecycleStage,
        role: proj.role,
        color: CATEGORY_COLORS['project'],
      });
    });

    return { nodes, links, techList: Array.from(techMap.keys()).sort() };
  }, []);

  // Update dimensions on container resize
  useEffect(() => {
    if (!containerRef.current) return;
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({
          width: Math.max(320, Math.floor(rect.width)),
          height: Math.max(480, Math.min(680, Math.floor(window.innerHeight * 0.75))),
        });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Initialize and run D3 force simulation
  useEffect(() => {
    if (!svgRef.current) return;

    const { width, height } = dimensions;
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove(); // Clear previous render

    // Create deep copies of nodes and links so simulation doesn't mutate rawData
    const nodes: TechNode[] = rawData.nodes.map((d) => ({ ...d }));
    const links: TechLink[] = rawData.links.map((d) => ({ ...d }));

    // Container Group with Zoom
    const g = svg.append('g').attr('class', 'chart-content');

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 3])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

    // Setup defs (glow filters, gradients, markers)
    const defs = svg.append('defs');

    // Glow filter for neon highlights
    const filter = defs.append('filter').attr('id', 'neon-glow').attr('x', '-50%').attr('y', '-50%').attr('width', '200%').attr('height', '200%');
    filter.append('feGaussianBlur').attr('stdDeviation', '4').attr('result', 'coloredBlur');
    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // D3 Force Simulation
    const simulation = d3
      .forceSimulation<TechNode>(nodes)
      .force(
        'link',
        d3
          .forceLink<TechNode, TechLink>(links)
          .id((d) => d.id)
          .distance((d) => {
            const isTech = (d.source as TechNode).type === 'tech';
            return isTech ? 110 : 90;
          })
          .strength(0.45)
      )
      .force('charge', d3.forceManyBody().strength(-280))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force(
        'collide',
        d3
          .forceCollide<TechNode>()
          .radius((d) => d.radius + 12)
          .iterations(3)
      )
      .force('x', d3.forceX(width / 2).strength(0.06))
      .force('y', d3.forceY(height / 2).strength(0.06));

    // Render Links
    const link = g
      .append('g')
      .attr('class', 'links')
      .selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('stroke', '#2E2E2E')
      .attr('stroke-width', 1.5)
      .attr('stroke-opacity', 0.6)
      .attr('stroke-dasharray', '4 2');

    // Render Nodes Group
    const node = g
      .append('g')
      .attr('class', 'nodes')
      .selectAll('g')
      .data(nodes)
      .enter()
      .append('g')
      .attr('class', (d) => `node node-${d.type}`)
      .attr('cursor', 'pointer')
      .call(
        d3
          .drag<SVGGElement, TechNode>()
          .on('start', (event, d) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on('drag', (event, d) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on('end', (event, d) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      );

    // Node outer decorative rings for projects & highlighted tech
    node
      .append('circle')
      .attr('class', 'outer-ring')
      .attr('r', (d) => d.radius + (d.type === 'project' ? 5 : 3))
      .attr('fill', 'none')
      .attr('stroke', (d) => (d.type === 'project' ? '#C7FF3D' : d.color))
      .attr('stroke-width', (d) => (d.type === 'project' ? 1.5 : 1))
      .attr('stroke-dasharray', (d) => (d.type === 'project' ? '3 3' : 'none'))
      .attr('opacity', (d) => (d.type === 'project' ? 0.7 : 0.3));

    // Main Circle Bodies
    node
      .append('circle')
      .attr('class', 'main-circle')
      .attr('r', (d) => d.radius)
      .attr('fill', (d) => (d.type === 'project' ? '#181818' : '#111111'))
      .attr('stroke', (d) => d.color)
      .attr('stroke-width', (d) => (d.type === 'project' ? 2 : 2.5));

    // Node Labels
    node
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', (d) => (d.type === 'project' ? '-0.2em' : '0.3em'))
      .attr('fill', '#FFFFFF')
      .attr('font-family', 'ui-monospace, monospace')
      .attr('font-size', (d) => (d.type === 'project' ? '10px' : d.radius > 32 ? '11px' : '9.5px'))
      .attr('font-weight', 'bold')
      .attr('letter-spacing', '0.04em')
      .attr('pointer-events', 'none')
      .text((d) => (d.type === 'project' ? d.name.toUpperCase() : d.name));

    // Secondary sublabel for project nodes
    node
      .filter((d) => d.type === 'project')
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '1.1em')
      .attr('fill', '#C7FF3D')
      .attr('font-family', 'ui-monospace, monospace')
      .attr('font-size', '8px')
      .attr('font-weight', 'bold')
      .attr('pointer-events', 'none')
      .text((d) => `[${d.stage || 'PROD'}]`);

    // Counter badge on technology nodes
    node
      .filter((d) => d.type === 'tech')
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '1.4em')
      .attr('fill', (d) => d.color)
      .attr('font-family', 'ui-monospace, monospace')
      .attr('font-size', '8px')
      .attr('font-weight', 'bold')
      .attr('pointer-events', 'none')
      .text((d) => `${d.projectCount} Proj`);

    // Node Interaction Events
    node
      .on('mouseenter', (event, d) => {
        setHoveredNode(d);
      })
      .on('mouseleave', () => {
        setHoveredNode(null);
      })
      .on('click', (event, d) => {
        event.stopPropagation();
        if (d.type === 'tech') {
          setSelectedTech((prev) => (prev === d.name ? null : d.name));
          setSelectedNode(d);
        } else {
          setSelectedNode(d);
        }
      });

    // Background Click clears isolation
    svg.on('click', () => {
      setSelectedTech(null);
      setSelectedNode(null);
    });

    // Simulation Tick Updates
    simulation.on('tick', () => {
      link
        .attr('x1', (d) => (d.source as TechNode).x || 0)
        .attr('y1', (d) => (d.source as TechNode).y || 0)
        .attr('x2', (d) => (d.target as TechNode).x || 0)
        .attr('y2', (d) => (d.target as TechNode).y || 0);

      node.attr('transform', (d) => `translate(${d.x || 0},${d.y || 0})`);
    });

    // Expose reset zoom on SVG
    (svgRef.current as any).__resetZoom = () => {
      svg.transition().duration(600).call(zoom.transform, d3.zoomIdentity);
    };

    return () => {
      simulation.stop();
    };
  }, [dimensions, rawData]);

  // Reactive highlighting effect based on selectedTech or selectedNode
  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);

    const activeFilter = selectedTech;
    const targetNodeId = selectedNode ? selectedNode.id : null;

    if (!activeFilter && !targetNodeId && selectedCategory === 'ALL' && !searchQuery) {
      // Normal state: all visible
      svg.selectAll('.node').transition().duration(250).attr('opacity', 1);
      svg
        .selectAll('.links line')
        .transition()
        .duration(250)
        .attr('stroke', '#2E2E2E')
        .attr('stroke-width', 1.5)
        .attr('stroke-opacity', 0.6)
        .attr('filter', 'none');
      return;
    }

    // Determine which nodes & links are connected
    const activeTechId = activeFilter ? `tech-${activeFilter}` : targetNodeId && targetNodeId.startsWith('tech-') ? targetNodeId : null;
    const activeProjId = targetNodeId && targetNodeId.startsWith('proj-') ? targetNodeId : null;

    svg.selectAll<SVGGElement, TechNode>('.node').each(function (d) {
      const el = d3.select(this);
      let isMatch = true;

      if (searchQuery) {
        isMatch = d.name.toLowerCase().includes(searchQuery.toLowerCase());
      } else if (activeTechId) {
        // Highlight active tech and all projects connected to it
        if (d.id === activeTechId) {
          isMatch = true;
        } else if (d.type === 'project') {
          const isLinked = rawData.links.some(
            (l) => (l.source === activeTechId || (l.source as TechNode).id === activeTechId) && (l.target === d.id || (l.target as TechNode).id === d.id)
          );
          isMatch = isLinked;
        } else {
          isMatch = false;
        }
      } else if (activeProjId) {
        // Highlight active project and all tech powering it
        if (d.id === activeProjId) {
          isMatch = true;
        } else if (d.type === 'tech') {
          const isLinked = rawData.links.some(
            (l) => (l.target === activeProjId || (l.target as TechNode).id === activeProjId) && (l.source === d.id || (l.source as TechNode).id === d.id)
          );
          isMatch = isLinked;
        } else {
          isMatch = false;
        }
      } else if (selectedCategory !== 'ALL') {
        if (d.type === 'tech') {
          isMatch = d.category === selectedCategory;
        } else {
          // Keep project visible if it uses at least one tech from category
          isMatch = rawData.links.some((l) => (l.target === d.id || (l.target as TechNode).id === d.id) && l.category === selectedCategory);
        }
      }

      el.transition().duration(250).attr('opacity', isMatch ? 1 : 0.12);

      // Enhance stroke of matched node
      el.select('.main-circle')
        .transition()
        .duration(250)
        .attr('stroke-width', isMatch ? 3.5 : 2);
    });

    // Update link visibility
    svg.selectAll<SVGLineElement, TechLink>('.links line').each(function (l) {
      const lineEl = d3.select(this);
      const sourceId = typeof l.source === 'string' ? l.source : (l.source as TechNode).id;
      const targetId = typeof l.target === 'string' ? l.target : (l.target as TechNode).id;

      let linkActive = false;
      if (activeTechId) {
        linkActive = sourceId === activeTechId;
      } else if (activeProjId) {
        linkActive = targetId === activeProjId;
      } else if (selectedCategory !== 'ALL') {
        linkActive = l.category === selectedCategory;
      }

      if (linkActive) {
        lineEl
          .transition()
          .duration(250)
          .attr('stroke', '#C7FF3D')
          .attr('stroke-width', 2.8)
          .attr('stroke-opacity', 1)
          .attr('filter', 'url(#neon-glow)');
      } else {
        lineEl
          .transition()
          .duration(250)
          .attr('stroke', '#2E2E2E')
          .attr('stroke-width', 1)
          .attr('stroke-opacity', 0.12)
          .attr('filter', 'none');
      }
    });
  }, [selectedTech, selectedNode, selectedCategory, searchQuery, rawData]);

  // Reset zoom helper
  const handleResetZoom = () => {
    if (svgRef.current && (svgRef.current as any).__resetZoom) {
      (svgRef.current as any).__resetZoom();
    }
  };

  // Connected projects for the currently selected/active technology
  const connectedProjects = useMemo(() => {
    if (!selectedTech) return [];
    const techId = `tech-${selectedTech}`;
    const linkedSlugs = rawData.links
      .filter((l) => (typeof l.source === 'string' ? l.source === techId : (l.source as TechNode).id === techId))
      .map((l) => (typeof l.target === 'string' ? l.target.replace('proj-', '') : (l.target as TechNode).id.replace('proj-', '')));

    return projects.filter((p) => linkedSlugs.includes(p.slug));
  }, [selectedTech, rawData]);

  // Connected tech for the currently selected project
  const connectedTechForSelectedProject = useMemo(() => {
    if (!selectedNode || selectedNode.type !== 'project') return [];
    const projId = selectedNode.id;
    const linkedTechIds = rawData.links
      .filter((l) => (typeof l.target === 'string' ? l.target === projId : (l.target as TechNode).id === projId))
      .map((l) => (typeof l.source === 'string' ? l.source.replace('tech-', '') : (l.source as TechNode).id.replace('tech-', '')));

    return linkedTechIds;
  }, [selectedNode, rawData]);

  return (
    <section id="tech-matrix" className="py-20 lg:py-28 border-b border-[#1A1A1A] bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Editorial Meta */}
        <div className="border-b-2 border-[#1A1A1A] pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 bg-[#C7FF3D] border border-[#1A1A1A]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65]">
                04 // Architecture &amp; System Graph
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#111111]">
              Technology × Project Map
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-sm font-mono text-[#6B6B65] max-w-sm">
              Interactive D3 force simulation mapping core AI/ML models, agent frameworks, and backends to production deployments.
            </p>
          </div>
        </div>

        {/* ========================================================
            FILTER CONTROLS & TELEMETRY TOOLBAR
           ======================================================== */}
        <div className="bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] p-4 sm:p-5 shadow-[6px_6px_0px_0px_#1A1A1A] mb-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Quick Tech Highlight Pills */}
            <div className="flex items-center gap-2 flex-wrap" suppressHydrationWarning>
              <span className="text-xs font-mono font-bold text-[#888888] uppercase mr-1 flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-[#C7FF3D]" />
                <span>FILTER TECH:</span>
              </span>

              <button
                type="button"
                suppressHydrationWarning
                onClick={() => {
                  setSelectedTech(null);
                  setSelectedNode(null);
                  setSelectedCategory('ALL');
                  setSearchQuery('');
                }}
                className={`px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
                  !selectedTech && selectedCategory === 'ALL' && !searchQuery
                    ? 'bg-[#C7FF3D] text-[#111111] border-[#C7FF3D] shadow-[2px_2px_0px_0px_#FFFFFF]'
                    : 'bg-[#1E1E1E] text-[#AAAAAA] border-[#333333] hover:border-white'
                }`}
              >
                All ({rawData.nodes.filter((n) => n.type === 'tech').length})
              </button>

              {['Gemini (GenAI)', 'LangGraph', 'RAG', 'VectorDB', 'Next.js', 'FastAPI', 'Python', 'TypeScript'].map((tech) => {
                const isActive = selectedTech === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    suppressHydrationWarning
                    onClick={() => {
                      setSelectedTech((prev) => (prev === tech ? null : tech));
                      setSelectedCategory('ALL');
                      setSearchQuery('');
                    }}
                    className={`px-2.5 py-1 text-xs font-mono font-bold uppercase tracking-tight transition-all border ${
                      isActive
                        ? 'bg-[#C7FF3D] text-[#111111] border-[#C7FF3D] shadow-[2px_2px_0px_0px_#FFFFFF]'
                        : 'bg-[#181818] text-[#CCCCCC] border-[#333333] hover:border-[#C7FF3D]'
                    }`}
                  >
                    <span>{tech}</span>
                  </button>
                );
              })}
            </div>

            {/* Canvas Zoom & Search Controls */}
            <div className="flex items-center gap-2 self-end lg:self-auto">
              <button
                type="button"
                suppressHydrationWarning
                onClick={handleResetZoom}
                className="p-1.5 bg-[#1F1F1F] text-[#AAAAAA] hover:text-white border border-[#333333] hover:border-white transition-colors"
                title="Reset Zoom & Pan"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <div className="h-4 w-px bg-[#333333]" />

              <span className="text-[11px] font-mono text-[#888888]">
                DRAG BUBBLES · PINCH/SCROLL TO ZOOM
              </span>
            </div>
          </div>
        </div>

        {/* ========================================================
            D3 BUBBLE CHART CANVAS CONTAINER
           ======================================================== */}
        <div
          ref={containerRef}
          className="relative w-full h-[520px] sm:h-[600px] lg:h-[640px] bg-[#111111] border-2 border-[#1A1A1A] shadow-[8px_8px_0px_0px_#C7FF3D] overflow-hidden select-none"
        >
          {/* Subtle architectural background grid */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-grid-lime-dots" />

          {/* D3 Rendered SVG */}
          <svg
            ref={svgRef}
            suppressHydrationWarning
            className="w-full h-full block"
          />

          {/* Floating Hover Indicator Tooltip */}
          {hoveredNode && (
            <div className="absolute top-4 left-4 pointer-events-none bg-[#1A1A1A]/95 border border-[#C7FF3D] p-3 text-xs font-mono text-white shadow-xl max-w-xs z-30">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: hoveredNode.color }}
                />
                <span className="text-[10px] uppercase text-[#888888] font-bold">
                  {hoveredNode.type === 'tech' ? `TECHNOLOGY // ${hoveredNode.category.toUpperCase()}` : 'PRODUCTION SYSTEM'}
                </span>
              </div>
              <p className="font-bold text-white text-sm">
                {hoveredNode.name}
              </p>
              {hoveredNode.type === 'tech' ? (
                <p className="text-[11px] text-[#C7FF3D] mt-1">
                  Connected to {hoveredNode.projectCount} projects · Click to isolate
                </p>
              ) : (
                <p className="text-[11px] text-[#AAAAAA] mt-1">
                  {hoveredNode.tagline || 'Verified engineering case study'}
                </p>
              )}
            </div>
          )}

          {/* Bottom Right Chart Legend */}
          <div className="absolute bottom-4 right-4 bg-[#141414]/90 border border-[#2E2E2E] p-2.5 text-[10px] font-mono text-[#AAAAAA] hidden sm:flex items-center gap-4 z-20 backdrop-blur-sm">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C7FF3D]" />
              <span>AI / ML</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#60A5FA]" />
              <span>Frontend</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
              <span>Backend</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#A78BFA]" />
              <span>Database</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white border border-[#C7FF3D]" />
              <span className="text-white font-bold">Projects</span>
            </div>
          </div>
        </div>

        {/* ========================================================
            INTERACTIVE NODE INSPECTOR & CONNECTED PROJECTS PANEL
           ======================================================== */}
        {selectedTech ? (
          <div
            key={`tech-panel-${selectedTech}`}
            className="mt-6 bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] p-6 sm:p-8 shadow-[6px_6px_0px_0px_#C7FF3D] animate-in fade-in duration-200"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#2A2A2A] gap-3 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#C7FF3D]" />
                    <span className="text-xs font-mono uppercase tracking-widest text-[#C7FF3D] font-bold">
                      ACTIVE TECHNOLOGY SELECTION
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase text-white mt-1">
                    {selectedTech}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-[#888888]">
                    USED IN {connectedProjects.length} PROJECTS
                  </span>
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => {
                      setSelectedTech(null);
                      setSelectedNode(null);
                    }}
                    className="p-1.5 bg-[#222222] text-[#888888] hover:text-white border border-[#333333] transition-colors"
                    title="Close selection"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Connected Project Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {connectedProjects.map((proj) => (
                  <div
                    key={proj.slug}
                    className="p-5 bg-[#181818] border border-[#2E2E2E] hover:border-[#C7FF3D] transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono mb-2">
                        <span className="text-[#C7FF3D] font-bold">PROJ {proj.number}</span>
                        <span className="text-[10px] px-1.5 py-0.5 bg-[#222222] text-[#AAAAAA] border border-[#333333]">
                          {proj.lifecycleStage}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-white uppercase group-hover:text-[#C7FF3D] transition-colors">
                        {proj.title}
                      </h4>
                      <p className="text-xs text-[#BBBBBB] mt-1.5 line-clamp-2">
                        {proj.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#262626] flex items-center justify-between text-xs font-mono">
                      <span className="text-[11px] text-[#888888]">{proj.role}</span>
                      <Link
                        href={`/projects/${proj.slug}`}
                        className="inline-flex items-center gap-1 text-[#C7FF3D] hover:underline font-bold"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : selectedNode && selectedNode.type === 'project' ? (
            <div
              key={`proj-panel-${selectedNode.id}`}
              className="mt-6 bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] p-6 sm:p-8 shadow-[6px_6px_0px_0px_#C7FF3D] animate-in fade-in duration-200"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#2A2A2A] gap-3 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#C7FF3D]" />
                    <span className="text-xs font-mono uppercase tracking-widest text-[#C7FF3D] font-bold">
                      SELECTED SYSTEM ARCHITECTURE
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase text-white mt-1">
                    {selectedNode.name}
                  </h3>
                  <p className="text-xs font-mono text-[#AAAAAA] mt-1">
                    {selectedNode.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {selectedNode.slug && (
                    <Link
                      href={`/projects/${selectedNode.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider bg-[#C7FF3D] text-[#111111] border border-[#1A1A1A] hover:bg-white transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setSelectedNode(null)}
                    className="p-1.5 bg-[#222222] text-[#888888] hover:text-white border border-[#333333] transition-colors"
                    title="Close selection"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Technologies powering this project */}
              <div>
                <span className="text-xs font-mono uppercase text-[#888888] block mb-2 font-bold">
                  Technologies Mapped to This System ({connectedTechForSelectedProject.length})
                </span>
                <div className="flex flex-wrap gap-2">
                  {connectedTechForSelectedProject.map((tech) => (
                    <button
                      key={tech}
                      type="button"
                      suppressHydrationWarning
                      onClick={() => setSelectedTech(tech)}
                      className="px-3 py-1 bg-[#1A1A1A] border border-[#333333] hover:border-[#C7FF3D] hover:text-[#C7FF3D] text-xs font-mono text-white transition-colors"
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
      </div>
    </section>
  );
}
