import { useState } from 'react';
import { skillCategories } from '../config/skills';
import Reveal from '../components/ui/Reveal';
import ExpertiseGraph from '../components/ui/ExpertiseGraph';

export default function ExpertiseSection() {
  const [view, setView] = useState<'index' | 'graph'>('index');

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative bg-[#101113] hairline-top py-24 md:py-36"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <Reveal className="max-w-2xl">
            <p className="text-xs text-[#74777C] mb-5">Expertise</p>
            <h2
              id="expertise-heading"
              className="text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#F3F3F1]"
            >
              The engineering ecosystem.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#A4A6AA] max-w-xl">
              Organized as connected capabilities across languages, interfaces, backend
              services, applied intelligence, and delivery tooling — without arbitrary
              progress bars or percentages.
            </p>
          </Reveal>

          {/* Interactive view switcher */}
          <div
            role="tablist"
            aria-label="Expertise presentation"
            className="inline-flex items-center p-1 bg-[#151618] border border-white/10 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === 'index'}
              onClick={() => setView('index')}
              className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                view === 'index'
                  ? 'bg-[#F3F3F1] text-[#08090A]'
                  : 'text-[#A4A6AA] hover:text-[#F3F3F1]'
              }`}
            >
              Editorial Index
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'graph'}
              onClick={() => setView('graph')}
              className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                view === 'graph'
                  ? 'bg-[#F3F3F1] text-[#08090A]'
                  : 'text-[#A4A6AA] hover:text-[#F3F3F1]'
              }`}
            >
              Technology Map
            </button>
          </div>
        </div>

        {view === 'index' ? (
          <div className="divide-y divide-white/10">
            {skillCategories.map((category, idx) => (
              <Reveal
                key={category.id}
                delay={idx * 0.05}
                className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-baseline"
              >
                <div className="lg:col-span-1 font-mono text-xs text-[#74777C] tabular-nums">
                  {category.index}
                </div>
                <div className="lg:col-span-4">
                  <h3 className="text-xl font-medium tracking-[-0.015em] text-[#F3F3F1]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-[#74777C] max-w-sm">
                    {category.summary}
                  </p>
                </div>
                <div className="lg:col-span-7 flex flex-wrap items-baseline gap-x-8 gap-y-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-base md:text-lg font-normal text-[#F3F3F1]/90 hover:text-white transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="pt-10">
            <ExpertiseGraph />
          </div>
        )}
      </div>
    </section>
  );
}
