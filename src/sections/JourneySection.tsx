import { journeyEntries } from '../config/journey';
import Reveal from '../components/ui/Reveal';

export default function JourneySection() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative bg-[#101113] hairline-top py-24 md:py-36"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="text-xs text-[#74777C] mb-5">04. Journey</p>
            <h2
              id="journey-heading"
              className="text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#F3F3F1]"
            >
              An ongoing process of learning and building.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#A4A6AA]">
              Every milestone reflects a deliberate step from core fundamentals toward
              complete, inspectable systems.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <ol className="relative border-l border-white/12 ml-2 pl-8 md:pl-12 space-y-12">
              {journeyEntries.map((entry, idx) => (
                <Reveal key={`${entry.title}-${idx}`} delay={idx * 0.05}>
                  <li className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[37px] md:-left-[53px] top-1.5 w-2 h-2 rounded-full ${
                        entry.editable
                          ? 'border border-[#A4A6AA] bg-[#101113]'
                          : 'bg-[#F3F3F1]'
                      }`}
                    />
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#74777C]">
                      <span className="font-mono text-[#A4A6AA]">{entry.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.phase}</span>
                    </div>
                    <h3 className="mt-2.5 text-xl font-medium tracking-[-0.015em] text-[#F3F3F1]">
                      {entry.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.7] text-[#A4A6AA] max-w-2xl">
                      {entry.description}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
