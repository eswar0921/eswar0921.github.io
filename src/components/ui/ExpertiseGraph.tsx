import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { technologyNodes, type TechDomain } from '../../config/skills';
import { projects } from '../../config/projects';

const DOMAINS: TechDomain[] = [
  'Programming Languages',
  'Frontend',
  'Backend',
  'AI and ML',
  'Databases',
  'Infrastructure',
  'Development Tools'
];

export default function ExpertiseGraph() {
  const [selectedName, setSelectedName] = useState<string>('Python');
  const [domainFilter, setDomainFilter] = useState<'All' | TechDomain>('All');

  const nodeMap = useMemo(
    () => new Map(technologyNodes.map((n) => [n.name, n])),
    []
  );

  const selected = nodeMap.get(selectedName) || technologyNodes[0];

  const matchingProjects = useMemo(
    () =>
      projects.filter((project) =>
        project.stack.some(
          (tech) => tech.toLowerCase() === selected.name.toLowerCase()
        )
      ),
    [selected.name]
  );

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: { from: string; to: string }[] = [];
    technologyNodes.forEach((node) => {
      node.related.forEach((target) => {
        if (!nodeMap.has(target)) return;
        const key = [node.name, target].sort().join('::');
        if (!seen.has(key)) {
          seen.add(key);
          list.push({ from: node.name, to: target });
        }
      });
    });
    return list;
  }, [nodeMap]);

  return (
    <div className="border border-white/10 bg-[#101113]">
      {/* Domain filter strip */}
      <div className="px-5 py-4 border-b border-white/10 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setDomainFilter('All')}
          className={`px-3 py-1.5 text-xs transition-colors cursor-pointer whitespace-nowrap ${
            domainFilter === 'All'
              ? 'bg-[#F3F3F1] text-[#08090A] font-medium'
              : 'text-[#A4A6AA] hover:text-[#F3F3F1]'
          }`}
        >
          All Domains
        </button>
        {DOMAINS.map((domain) => (
          <button
            key={domain}
            type="button"
            onClick={() => {
              setDomainFilter(domain);
              const firstInDomain = technologyNodes.find((n) => n.domain === domain);
              if (firstInDomain) setSelectedName(firstInDomain.name);
            }}
            className={`px-3 py-1.5 text-xs transition-colors cursor-pointer whitespace-nowrap ${
              domainFilter === domain
                ? 'bg-[#F3F3F1] text-[#08090A] font-medium'
                : 'text-[#A4A6AA] hover:text-[#F3F3F1]'
            }`}
          >
            {domain}
          </button>
        ))}
      </div>

      {/* Interactive SVG Technology Relationship Map */}
      <div className="overflow-x-auto px-4 py-6 md:px-6">
        <svg
          viewBox="0 0 940 400"
          role="img"
          aria-label="Interactive engineering technology relationship map"
          className="w-full min-w-[760px] h-auto select-none"
        >
          {/* Connection hairlines */}
          {edges.map(({ from, to }) => {
            const a = nodeMap.get(from);
            const b = nodeMap.get(to);
            if (!a || !b) return null;
            const connected = from === selected.name || to === selected.name;
            const inFilter =
              domainFilter === 'All' ||
              a.domain === domainFilter ||
              b.domain === domainFilter;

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
                    : inFilter
                    ? 'rgba(255,255,255,0.12)'
                    : 'rgba(255,255,255,0.04)'
                }
                strokeWidth={connected ? 1.4 : 0.9}
                className="transition-colors duration-200"
              />
            );
          })}

          {/* Technology Nodes */}
          {technologyNodes.map((node) => {
            const active = node.name === selected.name;
            const relatedToSelected =
              selected.related.includes(node.name) || node.related.includes(selected.name);
            const matchesFilter =
              domainFilter === 'All' || node.domain === domainFilter;
            const dimmed = !matchesFilter && !active && !relatedToSelected;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x - 62}, ${node.y - 22})`}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                onClick={() => setSelectedName(node.name)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedName(node.name);
                  }
                }}
                style={{ opacity: dimmed ? 0.3 : 1 }}
                className="cursor-pointer transition-opacity duration-200 focus:outline-none"
              >
                <rect
                  width="124"
                  height="44"
                  rx="2"
                  fill={active ? '#1C1E21' : '#151618'}
                  stroke={
                    active
                      ? '#F3F3F1'
                      : relatedToSelected
                      ? 'rgba(243,243,241,0.45)'
                      : 'rgba(255,255,255,0.14)'
                  }
                  strokeWidth={active ? 1.4 : 1}
                />
                <text
                  x="62"
                  y="26"
                  textAnchor="middle"
                  fill={active || relatedToSelected ? '#F3F3F1' : '#A4A6AA'}
                  fontSize="11.5"
                  fontWeight={active ? '600' : '500'}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {node.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Technology Inspector Panel */}
      <div className="border-t border-white/10 bg-[#151618] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-mono text-[#74777C]">{selected.domain}</p>
          <h3 className="text-2xl font-medium text-[#F3F3F1] mt-1.5 tracking-[-0.02em]">
            {selected.name}
          </h3>
          <p className="mt-3 text-sm leading-[1.7] text-[#A4A6AA]">
            {selected.usage}
          </p>
        </div>

        <div className="lg:col-span-4">
          <p className="text-xs text-[#74777C] mb-3">Connected technologies</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {selected.related.map((rel) => {
              const interactive = nodeMap.has(rel);
              return interactive ? (
                <button
                  key={rel}
                  type="button"
                  onClick={() => setSelectedName(rel)}
                  className="text-sm text-[#F3F3F1] nav-underline cursor-pointer"
                >
                  {rel}
                </button>
              ) : (
                <span key={rel} className="text-sm text-[#74777C]">
                  {rel}
                </span>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-3">
          <p className="text-xs text-[#74777C] mb-3">Used in projects</p>
          {matchingProjects.length > 0 ? (
            <ul className="space-y-2">
              {matchingProjects.map((proj) => (
                <li key={proj.slug}>
                  <Link
                    to={`/projects/${proj.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm text-[#F3F3F1] hover:opacity-80 transition-opacity"
                  >
                    <span className="font-mono text-xs text-[#74777C] tabular-nums">
                      {proj.number}
                    </span>
                    <span>{proj.name}</span>
                    <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[#74777C]">
              Supporting workflow across the full portfolio.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
