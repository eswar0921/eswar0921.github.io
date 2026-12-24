import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { researchDomains, researchItems, type ResearchDomain, type ResearchItem } from '../config/research';
import { loadLocalOverrides } from '../lib/localCmsStore';
import Reveal from '../components/ui/Reveal';

export default function ResearchSection() {
  const [domain, setDomain] = useState<'All' | ResearchDomain>('All');
  const [items, setItems] = useState<ResearchItem[]>(researchItems);

  useEffect(() => {
    const sync = () => {
      const ov = loadLocalOverrides();
      setItems(ov.research && ov.research.length > 0 ? ov.research : researchItems);
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const filtered = domain === 'All' ? items : items.filter((item) => item.domain === domain);

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="relative bg-[#08090A] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs text-[#74777C] mb-4">Research &amp; Explorations</p>
            <h2
              id="research-heading"
              className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
            >
              Researching what&rsquo;s next.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#A4A6AA]">
              Active technical inquiries across AI systems, cybersecurity, quantitative finance,
              and software architecture. Statuses stay strictly honest — zero fabricated papers,
              DOIs, or acceptance claims.
            </p>
          </div>
        </Reveal>

        {/* Domain Filter */}
        <div className="py-6 flex flex-wrap gap-x-5 gap-y-2 border-b border-white/[0.06]">
          {researchDomains.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDomain(d)}
              className={`text-xs transition-colors cursor-pointer pb-1 ${
                domain === d
                  ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                  : 'text-[#74777C] hover:text-[#A4A6AA]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="divide-y divide-white/10">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-xs text-[#A4A6AA]">{item.domain}</p>
                <p className="mt-1.5 text-xs text-[#74777C]">{item.status}</p>
              </div>
              <div className="lg:col-span-6">
                <h3 className="text-xl font-medium tracking-[-0.015em] text-[#F3F3F1]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-[#A4A6AA]">
                  {item.summary}
                </p>
                <p className="mt-3 text-xs leading-[1.65] text-[#74777C] italic font-editorial text-lg">
                  &ldquo;{item.coreQuestion}&rdquo;
                </p>
              </div>
              <div className="lg:col-span-3 lg:text-right space-y-2">
                <p className="text-xs text-[#74777C] leading-relaxed">{item.notes}</p>
                <div className="flex lg:justify-end flex-wrap gap-4 pt-1">
                  {item.linkedProject && (
                    <Link
                      to={item.linkedProject}
                      className="inline-flex items-center gap-1 text-xs text-[#F3F3F1] nav-underline"
                    >
                      <span>Related work</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  )}
                  {item.paperUrl && (
                    <a
                      href={item.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] nav-underline"
                    >
                      <span>Paper</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                  {item.pdfUrl && (
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] nav-underline"
                    >
                      <span>PDF</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] nav-underline"
                    >
                      <span>Repo</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
