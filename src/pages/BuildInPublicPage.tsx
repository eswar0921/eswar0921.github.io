import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { buildUpdatesSeed, type BuildUpdateEntry } from '../config/ecosystem';
import { loadLocalOverrides } from '../lib/localCmsStore';
import EcosystemPageShell from '../components/ui/EcosystemPageShell';

export default function BuildInPublicPage() {
  const [updates, setUpdates] = useState<BuildUpdateEntry[]>(buildUpdatesSeed);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Build in Public — ESWAR';
    const sync = () => {
      const ov = loadLocalOverrides();
      const source =
        ov.buildUpdates && ov.buildUpdates.length > 0
          ? ov.buildUpdates
          : buildUpdatesSeed;
      setUpdates(source.filter((u) => u.visibility === 'public' && u.state === 'published'));
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  return (
    <EcosystemPageShell
      kicker="Build in Public"
      title="Progress, experiments & lessons."
      description="Honest development log documenting verified changes, engineering tradeoffs, and lessons learned while evolving this portfolio and underlying systems."
    >
      <div className="divide-y divide-white/10">
        {updates.map((item) => (
          <article
            key={item.id}
            className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-5 items-baseline"
          >
            <div className="lg:col-span-3">
              <p className="font-mono text-xs text-[#A4A6AA]">{item.kind}</p>
              <p className="mt-1 text-xs text-[#74777C]">{item.dateLabel}</p>
            </div>
            <div className="lg:col-span-7">
              <h2 className="text-xl font-medium text-[#F3F3F1]">{item.title}</h2>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#A4A6AA]">{item.summary}</p>
            </div>
            <div className="lg:col-span-2 lg:text-right">
              {item.relatedPath && (
                <Link
                  to={item.relatedPath}
                  className="inline-flex items-center gap-1 text-xs text-[#F3F3F1] nav-underline"
                >
                  <span>Inspect</span>
                  <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </EcosystemPageShell>
  );
}
