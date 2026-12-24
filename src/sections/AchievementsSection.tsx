import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { achievements, type AchievementCategory } from '../config/achievements';
import Reveal from '../components/ui/Reveal';

export default function AchievementsSection() {
  const [filter, setFilter] = useState<'All' | AchievementCategory>('All');
  const categories: Array<'All' | AchievementCategory> = [
    'All',
    ...Array.from(new Set(achievements.map((a) => a.category)))
  ];

  const visible =
    filter === 'All'
      ? achievements
      : achievements.filter((a) => a.category === filter);

  return (
    <section
      id="milestones"
      aria-labelledby="milestones-heading"
      className="relative bg-[#08090A] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div>
            <p className="text-xs text-[#74777C] mb-4">Milestones &amp; Achievements</p>
            <h2
              id="milestones-heading"
              className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-[-0.02em] text-[#F3F3F1]"
            >
              Verified work &amp; chronological ledger.
            </h2>
          </div>
          <p className="text-sm text-[#74777C] max-w-sm">
            No fabricated awards or certificates. Documents confirmed builds, hackathon
            milestones, and open slots ready for verified evidence links.
          </p>
        </Reveal>

        <div className="py-5 flex flex-wrap gap-x-5 gap-y-2 border-b border-white/[0.06]">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`text-xs pb-0.5 cursor-pointer transition-colors ${
                filter === cat
                  ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                  : 'text-[#74777C] hover:text-[#A4A6AA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="divide-y divide-white/10">
          {visible.map((item, idx) => (
            <Reveal
              key={item.index}
              delay={idx * 0.04}
              className="py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <div className="md:col-span-1 font-mono text-xs text-[#74777C] tabular-nums">
                {item.index}
              </div>
              <div className="md:col-span-3 text-xs text-[#A4A6AA]">
                <p>{item.category}</p>
                <p className="mt-1 font-mono text-[11px] text-[#74777C]">{item.dateLabel}</p>
              </div>
              <div className="md:col-span-6">
                <h3 className="text-lg font-medium text-[#F3F3F1] tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-[#A4A6AA]">
                  {item.detail}
                </p>
              </div>
              <div className="md:col-span-2 md:text-right text-xs text-[#74777C] space-y-2">
                <p>{item.status}</p>
                {item.evidenceUrl && (
                  item.evidenceUrl.startsWith('/') ? (
                    <Link
                      to={item.evidenceUrl}
                      className="inline-flex items-center gap-1 text-[#F3F3F1] nav-underline"
                    >
                      <span>Evidence</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={item.evidenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#F3F3F1] nav-underline"
                    >
                      <span>Certificate</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
