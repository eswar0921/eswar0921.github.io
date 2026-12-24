import { useState } from 'react';
import {
  experienceCategories,
  experienceEntries,
  type ExperienceCategory
} from '../config/experience';
import Reveal from '../components/ui/Reveal';

export default function ExperienceSection() {
  const [filter, setFilter] = useState<'All' | ExperienceCategory>('All');

  const visible =
    filter === 'All'
      ? experienceEntries
      : experienceEntries.filter((entry) => entry.category === filter);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative bg-[#08090A] hairline-top py-24 md:py-36"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs text-[#74777C] mb-4">Experience &amp; Progression</p>
            <h2
              id="experience-heading"
              className="text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F3F3F1]"
            >
              The journey so far.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#A4A6AA]">
              From computer science fundamentals and independent systems to hackathons,
              financial market research, and entrepreneurial exploration. No fabricated
              employers or dates.
            </p>
          </div>
        </Reveal>

        {/* Interactive category filter */}
        <div
          role="tablist"
          aria-label="Filter journey by category"
          className="mt-8 flex flex-wrap items-center gap-1.5 pb-10"
        >
          {experienceCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-2 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                filter === cat
                  ? 'bg-[#F3F3F1] text-[#08090A] font-medium'
                  : 'text-[#A4A6AA] hover:text-[#F3F3F1] border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Fine-line editorial timeline */}
        <ol className="relative border-l border-white/12 ml-2 pl-7 md:pl-12 space-y-12">
          {visible.map((entry, idx) => (
            <Reveal key={entry.id} delay={Math.min(idx * 0.04, 0.24)}>
              <li className="relative pb-2">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] md:-left-[53px] top-1.5 w-2 h-2 rounded-full ${
                    entry.status === 'Future Goal' || entry.status === 'Preparing'
                      ? 'border border-[#A4A6AA] bg-[#08090A]'
                      : 'bg-[#F3F3F1]'
                  }`}
                />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#74777C]">
                  <span className="font-mono text-[#A4A6AA]">{entry.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F3F3F1]/85">{entry.status}</span>
                </div>

                <h3 className="mt-2.5 text-xl font-medium tracking-[-0.015em] text-[#F3F3F1]">
                  {entry.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-[#A4A6AA] max-w-3xl">
                  {entry.summary}
                </p>
                <p className="mt-3 text-xs font-mono text-[#74777C]">
                  {entry.focusAreas.join(' · ')}
                </p>
                {entry.editableNote && (
                  <p className="mt-2 text-xs text-[#74777C] italic">
                    {entry.editableNote}
                  </p>
                )}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
