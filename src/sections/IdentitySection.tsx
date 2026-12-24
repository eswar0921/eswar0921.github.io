import { ArrowDownRight } from 'lucide-react';
import { identityDimensions } from '../config/identity';
import Reveal from '../components/ui/Reveal';

export default function IdentitySection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="identity"
      aria-labelledby="identity-heading"
      className="relative bg-[#101113] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="max-w-4xl pb-16 border-b border-white/10">
          <p className="text-xs text-[#74777C] mb-5">Personal Identity</p>
          <h2
            id="identity-heading"
            className="text-[clamp(2rem,3.8vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F3F3F1]"
          >
            Engineering is my foundation.
            <span className="block font-editorial italic font-normal text-[clamp(2.35rem,4.3vw,3.75rem)] leading-[1.06] text-[#F3F3F1]/90 mt-1">
              Curiosity is my direction.
            </span>
          </h2>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-[#A4A6AA]">
            Eswar is a computer science engineer driven by intelligent technology, financial
            markets, innovation and entrepreneurship. Four dimensions, connected by one thread:
            understanding complex systems and turning knowledge into value.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {identityDimensions.map((dim, idx) => (
            <Reveal
              key={dim.index}
              delay={idx * 0.06}
              className="bg-[#101113] p-8 md:p-9 flex flex-col justify-between min-h-[240px]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#74777C] mb-8">
                  <span className="font-mono tabular-nums">{dim.index}</span>
                  <span>{dim.role}</span>
                </div>
                <h3 className="text-base font-medium tracking-[0.04em] text-[#F3F3F1]">
                  {dim.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#A4A6AA]">
                  {dim.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollTo(dim.target)}
                className="mt-8 inline-flex items-center gap-1.5 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors cursor-pointer self-start"
              >
                <span>Explore</span>
                <ArrowDownRight size={13} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
