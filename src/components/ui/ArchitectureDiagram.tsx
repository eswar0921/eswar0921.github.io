import { useState } from 'react';
import type { ArchitectureEdge, ArchitectureNode } from '../../config/projects';

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  projectName: string;
}

export default function ArchitectureDiagram({
  nodes,
  edges,
  projectName
}: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id || '');
  const selectedNode = nodes.find((n) => n.id === selectedId) || nodes[0];
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="border border-white/10 bg-[#101113]">
      <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-[#74777C]">Interactive system map</p>
          <p className="text-sm font-medium text-[#F3F3F1] mt-0.5">
            {projectName} data & execution flow
          </p>
        </div>
        <p className="text-xs text-[#74777C]">Select any node to inspect its role</p>
      </div>

      {/* Responsive SVG Canvas */}
      <div className="overflow-x-auto px-4 py-8 md:px-8">
        <svg
          viewBox="0 0 840 245"
          role="img"
          aria-label={`Architecture flow diagram for ${projectName}`}
          className="w-full min-w-[680px] h-auto select-none"
        >
          <defs>
            <marker
              id="arch-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="rgba(243,243,241,0.38)" />
            </marker>
            <marker
              id="arch-arrow-active"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#F3F3F1" />
            </marker>
          </defs>

          {/* Subtle horizontal guide lines */}
          <line x1="20" y1="65" x2="820" y2="65" stroke="rgba(255,255,255,0.035)" strokeDasharray="3 6" />
          <line x1="20" y1="120" x2="820" y2="120" stroke="rgba(255,255,255,0.035)" strokeDasharray="3 6" />
          <line x1="20" y1="180" x2="820" y2="180" stroke="rgba(255,255,255,0.035)" strokeDasharray="3 6" />

          {/* Edges */}
          {edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const active = edge.from === selectedId || edge.to === selectedId;
            const startX = from.x + 70;
            const endX = to.x - 74;
            const midX = (startX + endX) / 2;
            const d = `M ${startX} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${endX} ${to.y}`;
            const labelX = midX;
            const labelY = (from.y + to.y) / 2 - 8;

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={active ? '#F3F3F1' : 'rgba(255,255,255,0.22)'}
                  strokeWidth={active ? 1.5 : 1}
                  markerEnd={active ? 'url(#arch-arrow-active)' : 'url(#arch-arrow)'}
                  className="transition-colors duration-200"
                />
                {edge.label && (
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor="middle"
                    fill={active ? '#F3F3F1' : '#74777C'}
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const active = node.id === selectedId;
            return (
              <g
                key={node.id}
                transform={`translate(${node.x - 70}, ${node.y - 32})`}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  width="140"
                  height="64"
                  rx="2"
                  fill={active ? '#1C1E21' : '#151618'}
                  stroke={active ? '#F3F3F1' : 'rgba(255,255,255,0.16)'}
                  strokeWidth={active ? 1.4 : 1}
                  className="transition-colors duration-200"
                />
                <text
                  x="14"
                  y="24"
                  fill="#74777C"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {node.layer}
                </text>
                <text
                  x="14"
                  y="45"
                  fill="#F3F3F1"
                  fontSize="12.5"
                  fontWeight="500"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Node Inspection Panel */}
      {selectedNode && (
        <div className="px-6 py-5 border-t border-white/10 bg-[#151618] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs text-[#74777C]">
              <span className="font-mono">{selectedNode.layer}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#F3F3F1] font-medium">{selectedNode.label}</span>
            </div>
            <p className="text-sm text-[#A4A6AA] leading-relaxed mt-2">
              {selectedNode.summary}
            </p>
          </div>
          <div className="text-xs font-mono text-[#A4A6AA] md:text-right shrink-0">
            {selectedNode.technologies.join(' / ')}
          </div>
        </div>
      )}
    </div>
  );
}
