import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { librarySeed, type LearningResource } from '../config/ecosystem';
import { loadLocalOverrides } from '../lib/localCmsStore';
import EcosystemPageShell from '../components/ui/EcosystemPageShell';

const KINDS: Array<'All' | LearningResource['kind']> = [
  'All',
  'Book',
  'Course',
  'Research Paper',
  'Documentation'
];

export default function LibraryPage() {
  const [items, setItems] = useState<LearningResource[]>(librarySeed);
  const [kind, setKind] = useState<'All' | LearningResource['kind']>('All');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Personal Learning Library — ESWAR';
    const sync = () => {
      const ov = loadLocalOverrides();
      const source = ov.library && ov.library.length > 0 ? ov.library : librarySeed;
      setItems(source.filter((r) => r.visibility === 'public'));
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const filtered = useMemo(
    () => (kind === 'All' ? items : items.filter((i) => i.kind === kind)),
    [items, kind]
  );

  return (
    <EcosystemPageShell
      kicker="Personal Learning Library"
      title="Books, docs, courses & papers."
      description="Foundational engineering, distributed systems, cybersecurity, and AI resources currently studied or queued — with practical takeaways linked to active builds."
    >
      <div className="py-5 flex flex-wrap gap-x-5 gap-y-2 border-b border-white/[0.06]">
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            className={`text-xs pb-0.5 cursor-pointer transition-colors ${
              kind === k
                ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                : 'text-[#74777C] hover:text-[#A4A6AA]'
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 pt-10">
        {filtered.map((res) => (
          <article key={res.id} className="pb-8 border-b border-white/10 flex flex-col">
            <div className="flex items-center justify-between gap-3 text-[11px] font-mono text-[#74777C]">
              <span>
                {res.kind} · {res.topic}
              </span>
              <span className="text-[#A4A6AA]">{res.status}</span>
            </div>
            <h2 className="mt-3 text-xl font-medium text-[#F3F3F1]">{res.title}</h2>
            <p className="mt-1 text-xs text-[#74777C]">{res.authorOrSource}</p>
            <p className="mt-3 text-sm leading-[1.7] text-[#A4A6AA]">{res.takeaways}</p>
            <p className="mt-2.5 text-xs leading-[1.65] text-[#74777C]">{res.notes}</p>
            {res.url && (
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-4 inline-flex items-center gap-1 text-xs text-[#F3F3F1] nav-underline self-start"
              >
                <span>Open reference</span>
                <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </EcosystemPageShell>
  );
}
