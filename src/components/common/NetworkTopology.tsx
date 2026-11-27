import React, { useEffect, useRef, useState } from 'react';

// ─── Types ───────────────────────────────────────────────────────────────────
export interface TopologyNode {
  id: string;
  label?: string; // If undefined or empty, renders as an elegant empty node ring
  x: number; // 0–100 (% of canvas width)
  y: number; // 0–100 (% of canvas height)
  isCenter?: boolean;
  size?: 'sm' | 'md' | 'lg';
  tooltip?: string;
}

export interface TopologyEdge {
  from: string;
  to: string;
}

export interface NetworkTopologyProps {
  /** Uppercase section label on top left, e.g. "NETWORK ARCHITECTURE" */
  sectionLabel?: string;
  /** Main bold title, e.g. "Multi-Organization Topology" */
  title: string;
  /** Top-right badge title, e.g. "AI-Powered" */
  badge?: string;
  /** Top-right badge subtitle, e.g. "Rural Innovation" */
  badgeSubtitle?: string;
  nodes: TopologyNode[];
  edges: TopologyEdge[];
  className?: string;
  height?: number | string;
}

// ─── Node size presets ────────────────────────────────────────────────────────
const SIZE_CONFIG = {
  sm: { r: 10, fontSize: 8 },
  md: { r: 18, fontSize: 10 },
  lg: { r: 28, fontSize: 13 },
};

export const NetworkTopology: React.FC<NetworkTopologyProps> = ({
  sectionLabel = 'NETWORK ARCHITECTURE',
  title,
  badge = 'AI-Powered',
  badgeSubtitle = 'Rural Innovation',
  nodes,
  edges,
  className = '',
  height = 360,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ w: 600, h: 360 });
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Responsive SVG viewBox measurement
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const width = el.clientWidth || 600;
      const hVal = typeof height === 'number' ? height : (el.clientHeight || 360);
      setDims({ w: Math.max(300, width), h: Math.max(260, hVal) });
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [height]);

  const { w, h } = dims;
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  // Convert 0–100 percentage to coordinates
  const getX = (pct: number) => (pct / 100) * w;
  const getY = (pct: number) => (pct / 100) * h;

  return (
    <div
      className={`relative w-full bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden select-none transition-all duration-300 hover:shadow-md ${className}`}
      style={{ height }}
    >
      {/* Background Dot Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage: 'radial-gradient(circle, #cbd5e1 1.2px, transparent 1.2px)',
          backgroundSize: '24px 24px',
          backgroundPosition: '0 0',
        }}
      />

      {/* Top Left Header */}
      <div className="absolute top-5 left-6 z-10 pointer-events-none">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase leading-none mb-1.5">
          {sectionLabel}
        </p>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-tight">
          {title}
        </h3>
      </div>

      {/* Top Right Floating Badge */}
      {badge && (
        <div className="absolute top-5 right-6 z-10 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-2xl px-4 py-2 shadow-sm text-right">
          {badgeSubtitle && (
            <p className="text-[10px] text-slate-400 font-medium tracking-wide leading-tight mb-0.5">
              {badgeSubtitle}
            </p>
          )}
          <p className="text-xs sm:text-sm font-bold text-slate-900 leading-none">
            {badge}
          </p>
        </div>
      )}

      {/* SVG Canvas */}
      <div ref={containerRef} className="w-full h-full">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${w} ${h}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full"
        >
          <defs>
            {/* Center Gradient */}
            <radialGradient id="centerGradient" cx="45%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="60%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </radialGradient>

            {/* Glowing filter for active lines/nodes */}
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            {/* Keyframe animations */}
            <style>{`
              @keyframes dashFlow {
                to { stroke-dashoffset: -32; }
              }
              .pulse-ring-1 {
                animation: pulseRing 3s cubic-bezier(0.2, 0.8, 0.4, 1) infinite;
              }
              .pulse-ring-2 {
                animation: pulseRing 3s cubic-bezier(0.2, 0.8, 0.4, 1) infinite 1.5s;
              }
              @keyframes pulseRing {
                0% { r: 28px; opacity: 0.7; }
                80% { opacity: 0; }
                100% { r: 52px; opacity: 0; }
              }
              .floating-node {
                transition: transform 0.3s ease, filter 0.3s ease;
              }
              .floating-node:hover {
                filter: drop-shadow(0 4px 10px rgba(37, 99, 235, 0.25));
              }
            `}</style>
          </defs>

          {/* ── EDGES ── */}
          {edges.map((edge, i) => {
            const from = nodeMap[edge.from];
            const to = nodeMap[edge.to];
            if (!from || !to) return null;

            const x1 = getX(from.x);
            const y1 = getY(from.y);
            const x2 = getX(to.x);
            const y2 = getY(to.y);

            const isHighlighted =
              hoveredNode === edge.from || hoveredNode === edge.to;

            return (
              <g key={`edge-${edge.from}-${edge.to}-${i}`}>
                {/* Background Line */}
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isHighlighted ? '#3b82f6' : '#dbeafe'}
                  strokeWidth={isHighlighted ? 2 : 1.25}
                  strokeOpacity={isHighlighted ? 0.9 : 0.8}
                  strokeLinecap="round"
                  className="transition-colors duration-300"
                />

                {/* Animated dash flow */}
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isHighlighted ? '#2563eb' : '#93c5fd'}
                  strokeWidth={isHighlighted ? 2 : 1.25}
                  strokeDasharray="4 8"
                  strokeLinecap="round"
                  style={{
                    animation: 'dashFlow 2s linear infinite',
                    opacity: isHighlighted ? 0.9 : 0.5,
                  }}
                />
              </g>
            );
          })}

          {/* ── NODES ── */}
          {nodes.map((node) => {
            const cx = getX(node.x);
            const cy = getY(node.y);
            const isCenter = !!node.isCenter;
            const sizeKey = node.size || (isCenter ? 'lg' : node.label ? 'md' : 'sm');
            const { r, fontSize } = SIZE_CONFIG[sizeKey];
            const isHovered = hoveredNode === node.id;

            return (
              <g
                key={node.id}
                className="floating-node cursor-pointer"
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                {/* Center Node Ring Pulses */}
                {isCenter && (
                  <>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={36}
                      fill="none"
                      stroke="#bfdbfe"
                      strokeWidth={1.5}
                      className="pulse-ring-1"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={36}
                      fill="none"
                      stroke="#93c5fd"
                      strokeWidth={1.2}
                      className="pulse-ring-2"
                    />
                    {/* Static subtle outer glow halo */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r + 8}
                      fill="#eff6ff"
                      opacity={0.6}
                    />
                  </>
                )}

                {/* Hover ring */}
                {isHovered && !isCenter && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={r + 6}
                    fill="#eff6ff"
                    stroke="#93c5fd"
                    strokeWidth={1}
                    opacity={0.8}
                  />
                )}

                {/* Node Circle */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isHovered ? r + 2 : r}
                  fill={isCenter ? 'url(#centerGradient)' : isHovered ? '#ffffff' : '#f8fafc'}
                  stroke={isCenter ? '#1e40af' : isHovered ? '#2563eb' : '#cbd5e1'}
                  strokeWidth={isCenter ? 2.5 : 1.5}
                  className="transition-all duration-300"
                />

                {/* Inner dot for empty nodes */}
                {!isCenter && !node.label && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={2.5}
                    fill={isHovered ? '#2563eb' : '#cbd5e1'}
                    className="transition-colors duration-200"
                  />
                )}

                {/* Node Label Text */}
                {node.label && (
                  <text
                    x={cx}
                    y={cy + (isCenter ? 4 : 3.5)}
                    textAnchor="middle"
                    fontSize={fontSize}
                    fontWeight={isCenter ? '700' : '600'}
                    fill={isCenter ? '#ffffff' : isHovered ? '#1e3a8a' : '#475569'}
                    fontFamily="Inter, system-ui, -apple-system, sans-serif"
                    className="select-none pointer-events-none transition-colors duration-200"
                  >
                    {node.label}
                  </text>
                )}

                {/* Tooltip on hover */}
                {isHovered && node.tooltip && (
                  <g>
                    <rect
                      x={cx - 50}
                      y={cy - r - 26}
                      width={100}
                      height={20}
                      rx={4}
                      fill="#0f172a"
                      opacity={0.9}
                    />
                    <text
                      x={cx}
                      y={cy - r - 13}
                      textAnchor="middle"
                      fontSize={9}
                      fill="#ffffff"
                      fontWeight="500"
                      className="pointer-events-none"
                    >
                      {node.tooltip}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// ─── UNIQUE TOPOLOGY CONFIGURATIONS FOR EVERY PAGE ────────────────────────────

/**
 * 1. HOME PAGE: GramBytes Nexus Central Innovation Hub
 */
export const HOME_TOPOLOGY: NetworkTopologyProps = {
  sectionLabel: 'NETWORK ARCHITECTURE',
  title: 'Multi-Organization Topology',
  badge: 'AI-Powered',
  badgeSubtitle: 'Rural Innovation',
  nodes: [
    { id: 'saas', label: 'SaaS', x: 50, y: 50, isCenter: true, size: 'lg', tooltip: 'GramBytes Core SaaS' },
    { id: 'ai',   label: 'AI',   x: 32, y: 28, size: 'md', tooltip: 'AI Model Pipelines' },
    { id: 'n1',   x: 52, y: 22, size: 'sm' },
    { id: 'gov',  label: 'Gov',  x: 74, y: 34, size: 'md', tooltip: 'Government & Municipal Portals' },
    { id: 'n2',   x: 70, y: 60, size: 'sm' },
    { id: 'edu',  label: 'Edu',  x: 52, y: 75, size: 'md', tooltip: 'Institutional Education' },
    { id: 'n3',   x: 35, y: 65, size: 'sm' },
    { id: 'n4',   x: 25, y: 85, size: 'sm' },
    { id: 'n5',   x: 42, y: 90, size: 'sm' },
    { id: 'n6',   x: 63, y: 90, size: 'sm' },
    { id: 'n7',   x: 81, y: 80, size: 'sm' },
  ],
  edges: [
    { from: 'saas', to: 'ai' },
    { from: 'saas', to: 'n1' },
    { from: 'saas', to: 'gov' },
    { from: 'saas', to: 'n2' },
    { from: 'saas', to: 'edu' },
    { from: 'saas', to: 'n3' },
    { from: 'ai', to: 'n1' },
    { from: 'n1', to: 'gov' },
    { from: 'gov', to: 'n2' },
    { from: 'n2', to: 'n7' },
    { from: 'edu', to: 'n5' },
    { from: 'edu', to: 'n6' },
    { from: 'edu', to: 'n3' },
    { from: 'n3', to: 'n4' },
    { from: 'ai', to: 'n3' },
  ],
};

/**
 * 2. ABOUT PAGE: GramBytes Institutional Mission & Values Topology
 */
export const ABOUT_TOPOLOGY: NetworkTopologyProps = {
  sectionLabel: 'INSTITUTIONAL FOUNDATION',
  title: 'Values & Mission Topology',
  badge: 'Est. 2024',
  badgeSubtitle: 'Nashik, Maharashtra',
  nodes: [
    { id: 'nexus', label: 'Nexus', x: 50, y: 50, isCenter: true, size: 'lg', tooltip: 'GramBytes Nexus' },
    { id: 'talent', label: 'Talent', x: 28, y: 26, size: 'md', tooltip: 'Dignity of Regional Talent' },
    { id: 'impact', label: 'Impact', x: 74, y: 26, size: 'md', tooltip: 'Defensible Real Impact' },
    { id: 'trust', label: 'Trust', x: 75, y: 68, size: 'md', tooltip: 'Institutional Trust' },
    { id: 'field', label: 'Field', x: 28, y: 68, size: 'md', tooltip: 'Field-First Innovation' },
    { id: 'n1', x: 50, y: 20, size: 'sm' },
    { id: 'n2', x: 86, y: 46, size: 'sm' },
    { id: 'n3', x: 50, y: 82, size: 'sm' },
    { id: 'n4', x: 14, y: 46, size: 'sm' },
  ],
  edges: [
    { from: 'nexus', to: 'talent' },
    { from: 'nexus', to: 'impact' },
    { from: 'nexus', to: 'trust' },
    { from: 'nexus', to: 'field' },
    { from: 'talent', to: 'n1' },
    { from: 'n1', to: 'impact' },
    { from: 'impact', to: 'n2' },
    { from: 'n2', to: 'trust' },
    { from: 'trust', to: 'n3' },
    { from: 'n3', to: 'field' },
    { from: 'field', to: 'n4' },
    { from: 'n4', to: 'talent' },
  ],
};

/**
 * 3. SERVICES PAGE: Enterprise Solutions & Cloud Microservices Topology
 */
export const SERVICES_TOPOLOGY: NetworkTopologyProps = {
  sectionLabel: 'SERVICE ORCHESTRATION',
  title: 'Solutions & Microservices Mesh',
  badge: '11 Offerings',
  badgeSubtitle: 'Enterprise Ready',
  nodes: [
    { id: 'core', label: 'Core', x: 50, y: 50, isCenter: true, size: 'lg', tooltip: 'Unified Service Bus' },
    { id: 'web', label: 'Web', x: 24, y: 26, size: 'md', tooltip: 'Web & App Development' },
    { id: 'ai', label: 'AI/ML', x: 76, y: 26, size: 'md', tooltip: 'AI Automation & Analytics' },
    { id: 'data', label: 'Data', x: 80, y: 68, size: 'md', tooltip: 'Data Management & Cleaning' },
    { id: 'bi', label: 'BI', x: 25, y: 68, size: 'md', tooltip: 'Business Intelligence & Reporting' },
    { id: 'n1', x: 50, y: 16, size: 'sm' },
    { id: 'n2', x: 88, y: 45, size: 'sm' },
    { id: 'n3', x: 50, y: 84, size: 'sm' },
    { id: 'n4', x: 12, y: 45, size: 'sm' },
    { id: 'bpo', label: 'BPO', x: 62, y: 88, size: 'sm', tooltip: 'Business Process Operations' },
  ],
  edges: [
    { from: 'core', to: 'web' },
    { from: 'core', to: 'ai' },
    { from: 'core', to: 'data' },
    { from: 'core', to: 'bi' },
    { from: 'web', to: 'n1' },
    { from: 'n1', to: 'ai' },
    { from: 'ai', to: 'n2' },
    { from: 'n2', to: 'data' },
    { from: 'data', to: 'bpo' },
    { from: 'bpo', to: 'n3' },
    { from: 'n3', to: 'bi' },
    { from: 'bi', to: 'n4' },
    { from: 'n4', to: 'web' },
  ],
};

/**
 * 4. PROJECTS PAGE: Multi-Domain Portfolio Ecosystem Topology
 */
export const PROJECTS_TOPOLOGY: NetworkTopologyProps = {
  sectionLabel: 'PORTFOLIO TOPOLOGY',
  title: 'Deployed Production Nodes',
  badge: 'Production-Grade',
  badgeSubtitle: 'Field Deployments',
  nodes: [
    { id: 'platform', label: 'Apps', x: 50, y: 50, isCenter: true, size: 'lg', tooltip: 'GramBytes Production Cluster' },
    { id: 'agri', label: 'Agri', x: 26, y: 24, size: 'md', tooltip: 'Tatyashree Agritech Suite' },
    { id: 'civic', label: 'Civic', x: 74, y: 24, size: 'md', tooltip: 'Bharat Ecotrack Municipal Portal' },
    { id: 'gov', label: 'Gov', x: 76, y: 72, size: 'md', tooltip: 'Digital Deola Civic Platform' },
    { id: 'apti', label: 'Apti', x: 24, y: 72, size: 'md', tooltip: 'AptiQuest Talent Engine' },
    { id: 'n1', x: 50, y: 18, size: 'sm' },
    { id: 'n2', x: 88, y: 48, size: 'sm' },
    { id: 'n3', x: 50, y: 84, size: 'sm' },
    { id: 'n4', x: 12, y: 48, size: 'sm' },
  ],
  edges: [
    { from: 'platform', to: 'agri' },
    { from: 'platform', to: 'civic' },
    { from: 'platform', to: 'gov' },
    { from: 'platform', to: 'apti' },
    { from: 'agri', to: 'n1' },
    { from: 'n1', to: 'civic' },
    { from: 'civic', to: 'n2' },
    { from: 'n2', to: 'gov' },
    { from: 'gov', to: 'n3' },
    { from: 'n3', to: 'apti' },
    { from: 'apti', to: 'n4' },
    { from: 'n4', to: 'agri' },
  ],
};

/**
 * 5. CAREERS PAGE: Talent Pipelines & Engineering Growth Topology
 */
export const CAREERS_TOPOLOGY: NetworkTopologyProps = {
  sectionLabel: 'TALENT ARCHITECTURE',
  title: 'Engineering & Career Mesh',
  badge: 'Hiring Active',
  badgeSubtitle: 'Regional Growth',
  nodes: [
    { id: 'talent', label: 'Team', x: 50, y: 50, isCenter: true, size: 'lg', tooltip: 'GramBytes Talent Core' },
    { id: 'eng', label: 'Engg', x: 28, y: 25, size: 'md', tooltip: 'Full-Stack & Systems Engineering' },
    { id: 'ai', label: 'AI/ML', x: 72, y: 25, size: 'md', tooltip: 'Data Science & Neural Engineering' },
    { id: 'prod', label: 'Prod', x: 75, y: 72, size: 'md', tooltip: 'Product & Design Innovation' },
    { id: 'ops', label: 'Ops', x: 25, y: 72, size: 'md', tooltip: 'Cloud, QA & DevOps' },
    { id: 'n1', x: 50, y: 18, size: 'sm' },
    { id: 'n2', x: 88, y: 48, size: 'sm' },
    { id: 'n3', x: 50, y: 84, size: 'sm' },
    { id: 'n4', x: 12, y: 48, size: 'sm' },
  ],
  edges: [
    { from: 'talent', to: 'eng' },
    { from: 'talent', to: 'ai' },
    { from: 'talent', to: 'prod' },
    { from: 'talent', to: 'ops' },
    { from: 'eng', to: 'n1' },
    { from: 'n1', to: 'ai' },
    { from: 'ai', to: 'n2' },
    { from: 'n2', to: 'prod' },
    { from: 'prod', to: 'n3' },
    { from: 'n3', to: 'ops' },
    { from: 'ops', to: 'n4' },
    { from: 'n4', to: 'eng' },
  ],
};

/**
 * 6. CONTACT PAGE: Global Support & Communication Channels Topology
 */
export const CONTACT_TOPOLOGY: NetworkTopologyProps = {
  sectionLabel: 'COMMUNICATION NETWORK',
  title: 'Client Inbound & Response Topology',
  badge: '24h Response',
  badgeSubtitle: 'Nashik HQ',
  nodes: [
    { id: 'hq', label: 'HQ', x: 50, y: 50, isCenter: true, size: 'lg', tooltip: 'GramBytes Nashik Center' },
    { id: 'mail', label: 'Mail', x: 28, y: 25, size: 'md', tooltip: 'hr@grambytesnexus.in' },
    { id: 'call', label: 'Call', x: 72, y: 25, size: 'md', tooltip: '+91 9404905336' },
    { id: 'b2b', label: 'B2B', x: 74, y: 72, size: 'md', tooltip: 'Enterprise Partnerships' },
    { id: 'inst', label: 'Gov/Uni', x: 26, y: 72, size: 'md', tooltip: 'Institutional Inquiries' },
    { id: 'n1', x: 50, y: 18, size: 'sm' },
    { id: 'n2', x: 88, y: 48, size: 'sm' },
    { id: 'n3', x: 50, y: 85, size: 'sm' },
    { id: 'n4', x: 12, y: 48, size: 'sm' },
  ],
  edges: [
    { from: 'hq', to: 'mail' },
    { from: 'hq', to: 'call' },
    { from: 'hq', to: 'b2b' },
    { from: 'hq', to: 'inst' },
    { from: 'mail', to: 'n1' },
    { from: 'n1', to: 'call' },
    { from: 'call', to: 'n2' },
    { from: 'n2', to: 'b2b' },
    { from: 'b2b', to: 'n3' },
    { from: 'n3', to: 'inst' },
    { from: 'inst', to: 'n4' },
    { from: 'n4', to: 'mail' },
  ],
};

/**
 * 7. BLOG PAGE: Knowledge Distribution & Thought Leadership Topology
 */
export const BLOG_TOPOLOGY: NetworkTopologyProps = {
  sectionLabel: 'KNOWLEDGE TOPOLOGY',
  title: 'Insights & Research Network',
  badge: 'Tech Insights',
  badgeSubtitle: 'Knowledge Hub',
  nodes: [
    { id: 'kb', label: 'Blog', x: 50, y: 50, isCenter: true, size: 'lg', tooltip: 'GramBytes Research & Insights' },
    { id: 'tech', label: 'Tech', x: 26, y: 25, size: 'md', tooltip: 'Software Architecture & Cloud' },
    { id: 'ai', label: 'AI', x: 74, y: 25, size: 'md', tooltip: 'Applied Intelligence & Local LLMs' },
    { id: 'field', label: 'Field', x: 75, y: 72, size: 'md', tooltip: 'Rural Digitization Case Studies' },
    { id: 'scale', label: 'Scale', x: 25, y: 72, size: 'md', tooltip: 'Enterprise Scalability Lessons' },
    { id: 'n1', x: 50, y: 18, size: 'sm' },
    { id: 'n2', x: 88, y: 48, size: 'sm' },
    { id: 'n3', x: 50, y: 84, size: 'sm' },
    { id: 'n4', x: 12, y: 48, size: 'sm' },
  ],
  edges: [
    { from: 'kb', to: 'tech' },
    { from: 'kb', to: 'ai' },
    { from: 'kb', to: 'field' },
    { from: 'kb', to: 'scale' },
    { from: 'tech', to: 'n1' },
    { from: 'n1', to: 'ai' },
    { from: 'ai', to: 'n2' },
    { from: 'n2', to: 'field' },
    { from: 'field', to: 'n3' },
    { from: 'n3', to: 'scale' },
    { from: 'scale', to: 'n4' },
    { from: 'n4', to: 'tech' },
  ],
};

/**
 * 8. ECOSYSTEM PAGE: The exact original Multi-Organization Topology from reference
 */
export const ECOSYSTEM_TOPOLOGY: NetworkTopologyProps = {
  sectionLabel: 'NETWORK ARCHITECTURE',
  title: 'Multi-Organization Topology',
  badge: 'AI-Powered',
  badgeSubtitle: 'Rural Innovation',
  nodes: [
    { id: 'saas', label: 'SaaS', x: 50, y: 50, isCenter: true, size: 'lg', tooltip: 'GramBytes Central SaaS Engine' },
    { id: 'ai',   label: 'AI',   x: 32, y: 28, size: 'md', tooltip: 'Applied AI Pods' },
    { id: 'n1',   x: 52, y: 22, size: 'sm' },
    { id: 'gov',  label: 'Gov',  x: 74, y: 34, size: 'md', tooltip: 'Civic & Municipal Councils' },
    { id: 'n2',   x: 70, y: 60, size: 'sm' },
    { id: 'edu',  label: 'Edu',  x: 52, y: 75, size: 'md', tooltip: 'Polytechnics & Universities' },
    { id: 'n3',   x: 35, y: 65, size: 'sm' },
    { id: 'n4',   x: 25, y: 85, size: 'sm' },
    { id: 'n5',   x: 42, y: 90, size: 'sm' },
    { id: 'n6',   x: 63, y: 90, size: 'sm' },
    { id: 'n7',   x: 81, y: 80, size: 'sm' },
  ],
  edges: [
    { from: 'saas', to: 'ai' },
    { from: 'saas', to: 'n1' },
    { from: 'saas', to: 'gov' },
    { from: 'saas', to: 'n2' },
    { from: 'saas', to: 'edu' },
    { from: 'saas', to: 'n3' },
    { from: 'ai', to: 'n1' },
    { from: 'n1', to: 'gov' },
    { from: 'gov', to: 'n2' },
    { from: 'n2', to: 'n7' },
    { from: 'edu', to: 'n5' },
    { from: 'edu', to: 'n6' },
    { from: 'edu', to: 'n3' },
    { from: 'n3', to: 'n4' },
    { from: 'ai', to: 'n3' },
  ],
};

/**
 * 9. INVESTORS PAGE: Capital Efficiency & Return Architecture Topology
 */
export const INVESTORS_TOPOLOGY: NetworkTopologyProps = {
  sectionLabel: 'VENTURE ARCHITECTURE',
  title: 'Capital & Expansion Topology',
  badge: 'Sustainable ROI',
  badgeSubtitle: 'Institutional Scale',
  nodes: [
    { id: 'growth', label: 'Growth', x: 50, y: 50, isCenter: true, size: 'lg', tooltip: 'Scale & Capital Efficiency' },
    { id: 'rev', label: 'SaaS', x: 26, y: 25, size: 'md', tooltip: 'Recurring Enterprise Revenues' },
    { id: 'ip', label: 'IP', x: 74, y: 25, size: 'md', tooltip: 'Proprietary AI & Platform Assets' },
    { id: 'market', label: 'Market', x: 75, y: 72, size: 'md', tooltip: 'Tier-2/3 Untapped Digital Demand' },
    { id: 'esg', label: 'ESG', x: 25, y: 72, size: 'md', tooltip: 'Empowering Grassroots Ecosystems' },
    { id: 'n1', x: 50, y: 18, size: 'sm' },
    { id: 'n2', x: 88, y: 48, size: 'sm' },
    { id: 'n3', x: 50, y: 84, size: 'sm' },
    { id: 'n4', x: 12, y: 48, size: 'sm' },
  ],
  edges: [
    { from: 'growth', to: 'rev' },
    { from: 'growth', to: 'ip' },
    { from: 'growth', to: 'market' },
    { from: 'growth', to: 'esg' },
    { from: 'rev', to: 'n1' },
    { from: 'n1', to: 'ip' },
    { from: 'ip', to: 'n2' },
    { from: 'n2', to: 'market' },
    { from: 'market', to: 'n3' },
    { from: 'n3', to: 'esg' },
    { from: 'esg', to: 'n4' },
    { from: 'n4', to: 'rev' },
  ],
};

/**
 * 10. TALENT PROGRAMS PAGE: Skill Readiness & Mentorship Pipelines
 */
export const TALENT_TOPOLOGY: NetworkTopologyProps = {
  sectionLabel: 'ACADEMY TOPOLOGY',
  title: 'AptiQuest Readiness Grid',
  badge: 'Talent Engine',
  badgeSubtitle: 'Regional Upskilling',
  nodes: [
    { id: 'apti', label: 'AptiQuest', x: 50, y: 50, isCenter: true, size: 'lg', tooltip: 'AptiQuest Benchmark Hub' },
    { id: 'assess', label: 'Test', x: 26, y: 25, size: 'md', tooltip: 'Automated Code Sandboxes' },
    { id: 'mentor', label: 'Mentor', x: 74, y: 25, size: 'md', tooltip: 'Senior Lead Engineering Mentors' },
    { id: 'hire', label: 'Hire', x: 75, y: 72, size: 'md', tooltip: 'Production Project Placement' },
    { id: 'poly', label: 'Poly', x: 25, y: 72, size: 'md', tooltip: 'College & Polytechnic Outreach' },
    { id: 'n1', x: 50, y: 18, size: 'sm' },
    { id: 'n2', x: 88, y: 48, size: 'sm' },
    { id: 'n3', x: 50, y: 84, size: 'sm' },
    { id: 'n4', x: 12, y: 48, size: 'sm' },
  ],
  edges: [
    { from: 'apti', to: 'assess' },
    { from: 'apti', to: 'mentor' },
    { from: 'apti', to: 'hire' },
    { from: 'apti', to: 'poly' },
    { from: 'assess', to: 'n1' },
    { from: 'n1', to: 'mentor' },
    { from: 'mentor', to: 'n2' },
    { from: 'n2', to: 'hire' },
    { from: 'hire', to: 'n3' },
    { from: 'n3', to: 'poly' },
    { from: 'poly', to: 'n4' },
    { from: 'n4', to: 'assess' },
  ],
};

/**
 * 11. PRODUCTS PAGE: Proprietary Software Suite Topology
 */
export const PRODUCTS_TOPOLOGY: NetworkTopologyProps = {
  sectionLabel: 'SOFTWARE PLATFORM',
  title: 'GramBytes Product Ecosystem',
  badge: 'Multi-Tenant',
  badgeSubtitle: 'SaaS Platforms',
  nodes: [
    { id: 'suite', label: 'Suite', x: 50, y: 50, isCenter: true, size: 'lg', tooltip: 'GramBytes Enterprise Framework' },
    { id: 'tatya', label: 'Tatya', x: 26, y: 25, size: 'md', tooltip: 'Tatyashree Agri Trade Engine' },
    { id: 'eco', label: 'Eco', x: 74, y: 25, size: 'md', tooltip: 'Bharat Ecotrack Waste Analytics' },
    { id: 'deola', label: 'Deola', x: 75, y: 72, size: 'md', tooltip: 'Digital Deola Civic Portal' },
    { id: 'apti', label: 'Apti', x: 25, y: 72, size: 'md', tooltip: 'AptiQuest Evaluation Portal' },
    { id: 'n1', x: 50, y: 18, size: 'sm' },
    { id: 'n2', x: 88, y: 48, size: 'sm' },
    { id: 'n3', x: 50, y: 84, size: 'sm' },
    { id: 'n4', x: 12, y: 48, size: 'sm' },
  ],
  edges: [
    { from: 'suite', to: 'tatya' },
    { from: 'suite', to: 'eco' },
    { from: 'suite', to: 'deola' },
    { from: 'suite', to: 'apti' },
    { from: 'tatya', to: 'n1' },
    { from: 'n1', to: 'eco' },
    { from: 'eco', to: 'n2' },
    { from: 'n2', to: 'deola' },
    { from: 'deola', to: 'n3' },
    { from: 'n3', to: 'apti' },
    { from: 'apti', to: 'n4' },
    { from: 'n4', to: 'tatya' },
  ],
};

/**
 * 12. MEDIA & PRESS PAGE: Media Coverage & Broadcast Network
 */
export const MEDIA_TOPOLOGY: NetworkTopologyProps = {
  sectionLabel: 'COMMUNICATIONS TOPOLOGY',
  title: 'Press & Broadcast Reach',
  badge: 'Media Coverage',
  badgeSubtitle: 'Public Relations',
  nodes: [
    { id: 'media', label: 'Media', x: 50, y: 50, isCenter: true, size: 'lg', tooltip: 'GramBytes News & Press Room' },
    { id: 'press', label: 'Press', x: 26, y: 25, size: 'md', tooltip: 'National & Regional Publications' },
    { id: 'events', label: 'Events', x: 74, y: 25, size: 'md', tooltip: 'Tech Summits & Gov Conclaves' },
    { id: 'stories', label: 'Story', x: 75, y: 72, size: 'md', tooltip: 'Farmer & Civic Impact Stories' },
    { id: 'awards', label: 'Awards', x: 25, y: 72, size: 'md', tooltip: 'Industry Honors & Recognition' },
    { id: 'n1', x: 50, y: 18, size: 'sm' },
    { id: 'n2', x: 88, y: 48, size: 'sm' },
    { id: 'n3', x: 50, y: 84, size: 'sm' },
    { id: 'n4', x: 12, y: 48, size: 'sm' },
  ],
  edges: [
    { from: 'media', to: 'press' },
    { from: 'media', to: 'events' },
    { from: 'media', to: 'stories' },
    { from: 'media', to: 'awards' },
    { from: 'press', to: 'n1' },
    { from: 'n1', to: 'events' },
    { from: 'events', to: 'n2' },
    { from: 'n2', to: 'stories' },
    { from: 'stories', to: 'n3' },
    { from: 'n3', to: 'awards' },
    { from: 'awards', to: 'n4' },
    { from: 'n4', to: 'press' },
  ],
};
