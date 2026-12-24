import { useMemo, useState } from 'react';
import { ventureNodes } from '../../config/ventures';

export default function VentureNetwork() {
  const [activeId, setActiveId] = useState('value');
  const nodeMap = useMemo(() => new Map(ventureNodes.map((n) => [n.id, n])), []);
  const active = nodeMap.get(activeId) || ventureNodes[0];

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: { from: string; to: string }[] = [];
    ventureNodes.forEach((node) => {
      node.links.forEach((target) => {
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
      <div className="overflow-x-auto px-4 py-6 md:px-6">
        <svg
          viewBox="0 0 820 340"
          role="img"
          aria-label="Startup ecosystem and investment learning network"
          className="w-full min-w-[640px] h-auto select-none"
        >
          {edges.map(({ from, to }) => {
            const a = nodeMap.get(from);
            const b = nodeMap.get(to);
            if (!a || !b) return null;
            const highlighted = from === active.id || to === active.id;
            return (
              <line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={highlighted ? '#F3F3F1' : 'rgba(255,255,255,0.14)'}
                strokeWidth={highlighted ? 1.4 : 0.9}
                className="transition-colors duration-200"
              />
            );
          })}

          {ventureNodes.map((node) => {
            const isActive = node.id === active.id;
            const isNeighbor = active.links.includes(node.id);
            const isCore = node.ring === 'Core';
            return (
              <g
                key={node.id}
                transform={`translate(${node.x - (isCore ? 70 : 62)}, ${node.y - 22})`}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                onClick={() => setActiveId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  width={isCore ? 140 : 124}
                  height="44"
                  rx="2"
                  fill={isActive ? '#1C1E21' : '#151618'}
                  stroke={
                    isActive
                      ? '#F3F3F1'
                      : isNeighbor
                      ? 'rgba(243,243,241,0.42)'
                      : 'rgba(255,255,255,0.15)'
                  }
                  strokeWidth={isActive ? 1.4 : 1}
                />
                <text
                  x={isCore ? 70 : 62}
                  y="26"
                  textAnchor="middle"
                  fill={isActive || isNeighbor ? '#F3F3F1' : '#A4A6AA'}
                  fontSize="11.5"
                  fontWeight={isCore || isActive ? '600' : '500'}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="border-t border-white/10 bg-[#151618] px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="max-w-xl">
          <p className="text-xs font-mono text-[#74777C]">
            {active.ring} · {active.label}
          </p>
          <p className="mt-1.5 text-sm leading-[1.65] text-[#A4A6AA]">
            {active.description}
          </p>
        </div>
        <p className="text-xs text-[#74777C] md:text-right shrink-0">
          Exploratory learning thesis · Not an active fund
        </p>
      </div>
    </div>
  );
}
