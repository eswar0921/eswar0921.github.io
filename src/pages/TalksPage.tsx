import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { talksSeed, type TalkEntry } from '../config/ecosystem';
import { loadLocalOverrides } from '../lib/localCmsStore';
import EcosystemPageShell from '../components/ui/EcosystemPageShell';

export default function TalksPage() {
  const [talks, setTalks] = useState<TalkEntry[]>(talksSeed);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Talks & Presentations — ESWAR';
    const sync = () => {
      const ov = loadLocalOverrides();
      const source = ov.talks && ov.talks.length > 0 ? ov.talks : talksSeed;
      setTalks(source.filter((t) => t.visibility === 'public'));
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  return (
    <EcosystemPageShell
      kicker="Talks & Presentations"
      title="Demos, decks & walkthroughs."
      description="Archive reserved for real project demonstrations, technical talks, slides, and recorded walkthroughs. No fictional speaking engagements or video views are fabricated."
    >
      <div className="divide-y divide-white/10">
        {talks.map((talk) => (
          <article
            key={talk.id}
            className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-5 items-baseline"
          >
            <div className="lg:col-span-3">
              <p className="font-mono text-xs text-[#A4A6AA]">{talk.kind}</p>
              <p className="mt-1 text-xs text-[#74777C]">
                {talk.status} · {talk.dateLabel}
              </p>
            </div>
            <div className="lg:col-span-6">
              <h2 className="text-xl font-medium text-[#F3F3F1]">{talk.title}</h2>
              <p className="mt-1 text-xs text-[#74777C]">{talk.eventOrContext}</p>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#A4A6AA]">{talk.summary}</p>
            </div>
            <div className="lg:col-span-3 lg:text-right space-x-4 text-xs">
              {talk.slidesUrl ? (
                <a
                  href={talk.slidesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F3F3F1] nav-underline"
                >
                  <span>Slides</span>
                  <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                </a>
              ) : null}
              {talk.videoUrl ? (
                <a
                  href={talk.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F3F3F1] nav-underline"
                >
                  <span>Video</span>
                  <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                </a>
              ) : null}
              {!talk.slidesUrl && !talk.videoUrl && (
                <span className="font-mono text-[11px] text-[#74777C]">Links pending</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </EcosystemPageShell>
  );
}
