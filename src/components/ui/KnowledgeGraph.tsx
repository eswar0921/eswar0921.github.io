import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { knowledgeNodes, type KnowledgeNode } from '../../config/knowledgeGraph';

export default function KnowledgeGraph() {
  const [activeId, setActiveId] = useState<string>('quant');

  const nodeMap = useMemo(() => {
    const map = new Map<string, KnowledgeNode>();
    for (const node of knowledgeNodes) map.set(node.id, node);
    return map;
  }, []);

  const active = nodeMap.get(activeId) || knowledgeNodes[0];

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: { from: KnowledgeNode; to: KnowledgeNode; id: string }[] = [];
    for (const node of knowledgeNodes) {
      for (const targetId of node.connectedIds) {
        const key = [node.id, targetId].sort().join('::');
        if (seen.has(key)) continue;
        seen.add(key);
        const target = nodeMap.get(targetId);
        if (target) list.push({ from: node, to: target, id: key });
      }
    }
    return list;
  }, [nodeMap]);

  return (
    <div className="border border-white/10 bg-[#0C0D0F]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Interactive Graph Canvas */}
        <div className="lg:col-span-8 p-4 md:p-6 border-b lg:border-b-0 lg:border-r border-white/10 overflow-x-auto">
          <svg
            viewBox="0 0 1000 440"
            role="img"
            aria-label="Interactive multidisciplinary knowledge graph connecting engineering, AI, markets, and ventures"
            className="w-full min-w-[680px] h-auto select-none"
          >
            {/* Edges */}
            {edges.map((edge) => {
              const highlighted =
                edge.from.id === active.id || edge.to.id === active.id;
              return (
                <line
                  key={edge.id}
                  x1={edge.from.x}
                  y1={edge.from.y}
                  x2={edge.to.x}
                  y2={edge.to.y}
                  stroke={highlighted ? 'rgba(243,243,241,0.55)' : 'rgba(255,255,255,0.1)'}
                  strokeWidth={highlighted ? 1.5 : 1}
                  className="transition-colors duration-200"
                />
              );
            })}

            {/* Nodes */}
            {knowledgeNodes.map((node) => {
              const isSelected = node.id === active.id;
              const isNeighbor = active.connectedIds.includes(node.id);
              const radius = isSelected ? 8 : isNeighbor ? 6 : 4.5;
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${node.label}`}
                  onClick={() => setActiveId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(node.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={20}
                    fill="transparent"
                  />
                  {isSelected && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={14}
                      fill="none"
                      stroke="rgba(243,243,241,0.3)"
                      strokeWidth={1}
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={radius}
                    fill={
                      isSelected
                        ? '#F3F3F1'
                        : isNeighbor
                        ? '#A4A6AA'
                        : '#4E5156'
                    }
                  />
                  <text
                    x={node.x}
                    y={node.y + 24}
                    textAnchor="middle"
                    className="font-mono text-[10.5px]"
                    fill={
                      isSelected
                        ? '#F3F3F1'
                        : isNeighbor
                        ? '#D1D3D6'
                        : '#74777C'
                    }
                  >
                    {node.shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Detail Inspector */}
        <div className="lg:col-span-4 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] text-[#74777C]">
              {active.cluster} · Knowledge Node
            </p>
            <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#F3F3F1]">
              {active.label}
            </h3>
            <p className="mt-3 text-sm leading-[1.7] text-[#A4A6AA]">
              {active.description}
            </p>

            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="text-[11px] font-mono text-[#74777C] mb-2.5">
                Related concepts &amp; tools
              </p>
              <p className="text-xs font-mono text-[#F3F3F1]/85 leading-relaxed">
                {active.technologies.join(' · ')}
              </p>
            </div>

            {active.projects.length > 0 && (
              <div className="mt-5 pt-5 border-t border-white/10">
                <p className="text-[11px] font-mono text-[#74777C] mb-2.5">
                  Connected work
                </p>
                <div className="space-y-1.5">
                  {active.projects.map((p) => (
                    <Link
                      key={p.href}
                      to={p.href}
                      className="flex items-center justify-between text-sm text-[#F3F3F1] hover:opacity-80 transition-opacity"
                    >
                      <span>{p.label}</span>
                      <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {active.articles.length > 0 && (
              <div className="mt-5 pt-5 border-t border-white/10">
                <p className="text-[11px] font-mono text-[#74777C] mb-2.5">
                  Related notes
                </p>
                <div className="space-y-1.5">
                  {active.articles.map((a) => (
                    <Link
                      key={a.label}
                      to={a.href}
                      className="flex items-center justify-between text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors"
                    >
                      <span>{a.label}</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 pt-4 border-t border-white/10">
            <p className="text-[11px] font-mono text-[#74777C] mb-2">
              Adjacent nodes
            </p>
            <div className="flex flex-wrap gap-x-3 gap-y-1.5">
              {active.connectedIds.map((id) => {
                const neighbor = nodeMap.get(id);
                if (!neighbor) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveId(id)}
                    className="text-xs text-[#A4A6AA] hover:text-[#F3F3F1] nav-underline cursor-pointer"
                  >
                    {neighbor.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
