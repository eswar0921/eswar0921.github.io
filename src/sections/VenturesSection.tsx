import { useState } from 'react';
import { ventureAreas, type VentureArea } from '../config/ventures';
import VentureNetwork from '../components/ui/VentureNetwork';
import Reveal from '../components/ui/Reveal';

export default function VenturesSection() {
  const [activeId, setActiveId] = useState<VentureArea['id']>('startup-interests');
  const active = ventureAreas.find((v) => v.id === activeId) || ventureAreas[0];

  return (
    <section
      id="ventures"
      aria-labelledby="ventures-heading"
      className="relative bg-[#101113] hairline-top py-24 md:py-36"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="max-w-3xl pb-14 border-b border-white/10">
          <p className="text-xs text-[#74777C] mb-4">
            Entrepreneurship &amp; Investment Vision
          </p>
          <h2
            id="ventures-heading"
            className="text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
          >
            Thinking beyond building.
          </h2>
          <p className="mt-6 font-editorial italic text-2xl md:text-3xl leading-[1.3] text-[#F3F3F1]/90">
            &ldquo;I don&apos;t just want to build technology. I want to build things that
            create value.&rdquo;
          </p>
          <p className="mt-5 text-[15px] leading-[1.7] text-[#A4A6AA]">
            Presented clearly as an ambition and ongoing area of learning — not an existing
            investment portfolio or claimed funding track record.
          </p>
        </Reveal>

        {/* Three interactive areas */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="Venture and investment vision areas"
              className="flex flex-wrap items-center gap-1.5 mb-8"
            >
              {ventureAreas.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  role="tab"
                  aria-selected={activeId === area.id}
                  onClick={() => setActiveId(area.id)}
                  className={`px-3.5 py-2 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                    activeId === area.id
                      ? 'bg-[#F3F3F1] text-[#08090A] font-medium'
                      : 'text-[#A4A6AA] hover:text-[#F3F3F1] border border-white/10'
                  }`}
                >
                  {area.label}
                </button>
              ))}
            </div>

            <h3 className="text-2xl font-medium tracking-[-0.015em] text-[#F3F3F1]">
              {active.heading}
            </h3>
            <p className="mt-3 text-sm leading-[1.75] text-[#A4A6AA]">
              {active.intro}
            </p>

            <ul className="mt-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {active.items.map((item, idx) => (
                <li
                  key={item}
                  className="py-3 flex items-center justify-between text-sm text-[#F3F3F1]/90"
                >
                  <span>{item}</span>
                  <span className="font-mono text-[11px] text-[#74777C] tabular-nums">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <VentureNetwork />
          </div>
        </div>
      </div>
    </section>
  );
}
