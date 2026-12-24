import { futureVisionPillars } from '../config/ecosystem';
import Reveal from '../components/ui/Reveal';

export default function FutureVisionSection() {
  return (
    <section
      id="vision-2030"
      aria-labelledby="vision-2030-heading"
      className="relative bg-[#08090A] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#74777C] mb-4">Future Vision 2030</p>
            <h2
              id="vision-2030-heading"
              className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
            >
              Building for the long horizon.
            </h2>
          </div>
          <p className="text-xs font-mono text-[#74777C] max-w-xs">
            Aspirational direction across engineering, AI products, entrepreneurship, and future
            investing — clearly separated from completed history.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 pt-12">
          {futureVisionPillars.map((pillar, idx) => (
            <Reveal
              key={pillar.index}
              delay={idx * 0.05}
              className="flex flex-col pb-8 border-b border-white/10"
            >
              <p className="font-mono text-[11px] text-[#74777C]">
                {pillar.index} · {pillar.horizon}
              </p>
              <h3 className="mt-3 text-lg font-medium text-[#F3F3F1] tracking-[-0.015em]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#A4A6AA]">
                {pillar.summary}
              </p>
              <p className="mt-auto pt-5 text-[11px] font-mono text-[#74777C]">
                {pillar.focusAreas.join(' · ')}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
