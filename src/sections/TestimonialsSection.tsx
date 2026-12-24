import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  getApprovedRecommendations,
  recommendationsSeed,
  type Recommendation
} from '../config/recommendations';
import { loadLocalOverrides } from '../lib/localCmsStore';
import { formatLocaleDate, useI18n } from '../lib/i18n';

function isSafeHttpUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export default function TestimonialsSection() {
  const { locale, t } = useI18n();
  const [items, setItems] = useState<Recommendation[]>(() => {
    const stored = loadLocalOverrides().recommendations;
    return getApprovedRecommendations(stored ?? recommendationsSeed);
  });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const sync = () => {
      const stored = loadLocalOverrides().recommendations;
      const next = getApprovedRecommendations(stored ?? recommendationsSeed);
      setItems(next);
      setIndex((prev) => (next.length === 0 ? 0 : prev % next.length));
    };
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const current = items[index];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-24 md:py-32 px-6 md:px-12 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#74777C]">
              Recommendations
            </p>
            <h2
              id="testimonials-heading"
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-[#F3F3F1]"
            >
              {t.headings.testimonials}
            </h2>
          </div>

          {items.length > 1 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous recommendation"
                onClick={() => setIndex((prev) => (prev - 1 + items.length) % items.length)}
                className="p-2.5 border border-white/15 text-[#A4A6AA] hover:text-[#F3F3F1] hover:border-white/40 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs text-[#74777C] tabular-nums">
                {index + 1} / {items.length}
              </span>
              <button
                type="button"
                aria-label="Next recommendation"
                onClick={() => setIndex((prev) => (prev + 1) % items.length)}
                className="p-2.5 border border-white/15 text-[#A4A6AA] hover:text-[#F3F3F1] hover:border-white/40 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {current ? (
          <article className="border border-white/10 bg-[#101113] p-8 md:p-12 space-y-8">
            <blockquote className="font-serif text-2xl md:text-3xl leading-relaxed text-[#F3F3F1] max-w-4xl">
              “{current.feedback}”
            </blockquote>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-4">
                {current.avatarUrl && isSafeHttpUrl(current.avatarUrl) ? (
                  <img
                    src={current.avatarUrl}
                    alt={current.name}
                    className="w-12 h-12 object-cover grayscale border border-white/15"
                  />
                ) : (
                  <div className="w-12 h-12 border border-white/15 bg-[#151618] flex items-center justify-center font-mono text-sm text-[#A4A6AA]">
                    {current.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="text-[#F3F3F1] font-medium tracking-tight">{current.name}</p>
                  <p className="text-sm text-[#A4A6AA]">
                    {current.role}
                    {current.organization ? ` · ${current.organization}` : ''}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#74777C] mt-1">
                    {current.relationship} · {formatLocaleDate(current.date, locale)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#A4A6AA]">
                {current.linkedinUrl && isSafeHttpUrl(current.linkedinUrl) && (
                  <a
                    href={current.linkedinUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 border-b border-white/20 pb-0.5 hover:text-[#F3F3F1] hover:border-white/60 transition-colors"
                  >
                    LinkedIn
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {current.sourceUrl && isSafeHttpUrl(current.sourceUrl) && (
                  <a
                    href={current.sourceUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 border-b border-white/20 pb-0.5 hover:text-[#F3F3F1] hover:border-white/60 transition-colors"
                  >
                    Verified source
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ) : (
          <div className="border border-white/10 bg-[#101113]/70 p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#A4A6AA]">
                <ShieldCheck className="w-4 h-4 text-[#F3F3F1]" />
                Verified & Permission-Gated
              </p>
              <p className="text-sm text-[#A4A6AA] leading-relaxed">
                No testimonials are fabricated here. Recommendations from professors, hackathon
                teammates, mentors, or collaborators appear only after explicit permission is
                recorded and approved in the local Studio.
              </p>
            </div>
            <a
              href="mailto:gounieswar09@gmail.com?subject=Recommendation%20for%20Eswar"
              className="shrink-0 px-5 py-2.5 border border-white/20 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F3F1] hover:bg-[#F3F3F1] hover:text-[#08090A] transition-colors"
            >
              Submit a note
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
