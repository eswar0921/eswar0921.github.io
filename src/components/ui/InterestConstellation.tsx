import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { interestNodes, type InterestNode } from '../../config/interests';

const CLUSTERS: Array<'All' | InterestNode['cluster']> = [
  'All',
  'Engineering',
  'Markets',
  'Ventures'
];

export default function InterestConstellation() {
  const [selectedId, setSelectedId] = useState('ai-ml');
  const [cluster, setCluster] = useState<'All' | InterestNode['cluster']>('All');

  const nodeMap = useMemo(() => new Map(interestNodes.map((n) => [n.id, n])), []);
  const selected = nodeMap.get(selectedId) || interestNodes[0];

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: { from: string; to: string }[] = [];
    interestNodes.forEach((node) => {
      node.related.forEach((target) => {
        if (!nodeMap.has(target)) return;
        const key = [node.id, target].sort().join('::');
        if (!seen.has(key)) {
          seen.add(key);
          list.push({ from: node.id, to: target });
        }
      });
    });
    return list;
  }, [nodeMap]);

  return (
    <div className="border border-white/10 bg-[#101113]">
      <div className="px-5 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {CLUSTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setCluster(item);
                if (item !== 'All') {
                  const first = interestNodes.find((n) => n.cluster === item);
                  if (first) setSelectedId(first.id);
                }
              }}
              className={`px-3 py-1.5 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                cluster === item
                  ? 'bg-[#F3F3F1] text-[#08090A] font-medium'
                  : 'text-[#A4A6AA] hover:text-[#F3F3F1]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="text-xs text-[#74777C]">Select any node to explore connections</p>
      </div>

      <div className="overflow-x-auto px-4 py-6">
        <svg
          viewBox="0 0 950 355"
          role="img"
          aria-label="Interactive constellation of Eswar's 16 multidisciplinary interests"
          className="w-full min-w-[760px] h-auto select-none"
        >
          {edges.map(({ from, to }) => {
            const a = nodeMap.get(from);
            const b = nodeMap.get(to);
            if (!a || !b) return null;
            const connected = from === selected.id || to === selected.id;
            const inCluster =
              cluster === 'All' || a.cluster === cluster || b.cluster === cluster;
            return (
              <line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={
                  connected
                    ? '#F3F3F1'
                    : inCluster
                    ? 'rgba(255,255,255,0.13)'
                    : 'rgba(255,255,255,0.035)'
                }
                strokeWidth={connected ? 1.35 : 0.85}
                className="transition-colors duration-200"
              />
            );
          })}

          {interestNodes.map((node) => {
            const isSelected = node.id === selected.id;
            const isNeighbor =
              selected.related.includes(node.id) || node.related.includes(selected.id);
            const matchesCluster = cluster === 'All' || node.cluster === cluster;
            const dimmed = !matchesCluster && !isSelected && !isNeighbor;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                style={{ opacity: dimmed ? 0.25 : 1 }}
                className="cursor-pointer transition-opacity duration-200 focus:outline-none"
              >
                <circle
                  r={isSelected ? 6.5 : isNeighbor ? 4.5 : 3.2}
                  fill={isSelected ? '#F3F3F1' : isNeighbor ? '#A4A6AA' : '#74777C'}
                />
                {isSelected && (
                  <circle
                    r="13"
                    fill="none"
                    stroke="rgba(243,243,241,0.35)"
                    strokeWidth="1"
                  />
                )}
                <text
                  y="20"
                  textAnchor="middle"
                  fill={isSelected || isNeighbor ? '#F3F3F1' : '#A4A6AA'}
                  fontSize="11"
                  fontWeight={isSelected ? '600' : '400'}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Editorial Description */}
      <div className="border-t border-white/10 bg-[#151618] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-[#74777C]">
            {selected.cluster} · Connected interest
          </p>
          <h3 className="mt-1.5 text-2xl font-medium tracking-[-0.02em] text-[#F3F3F1]">
            {selected.label}
          </h3>
          <p className="mt-2.5 text-sm leading-[1.7] text-[#A4A6AA]">
            {selected.description}
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-3 shrink-0">
          {selected.relatedLink && (
            <Link
              to={selected.relatedLink.to}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F3F3F1] nav-underline whitespace-nowrap"
            >
              <span>Explore {selected.relatedLink.label}</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          )}
          <div className="flex flex-wrap md:justify-end gap-x-3 gap-y-1 text-xs text-[#74777C]">
            {selected.related.map((relId) => {
              const rel = nodeMap.get(relId);
              if (!rel) return null;
              return (
                <button
                  key={relId}
                  type="button"
                  onClick={() => setSelectedId(relId)}
                  className="hover:text-[#F3F3F1] transition-colors cursor-pointer"
                >
                  {rel.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
