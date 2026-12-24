import InterestConstellation from '../components/ui/InterestConstellation';
import Reveal from '../components/ui/Reveal';

export default function InterestsSection() {
  return (
    <section
      id="interests"
      aria-labelledby="interests-heading"
      className="relative bg-[#08090A] hairline-top py-24 md:py-36"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
          <div className="max-w-2xl">
            <p className="text-xs text-[#74777C] mb-4">Interests &amp; Personal Curiosity</p>
            <h2
              id="interests-heading"
              className="text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
            >
              What keeps me curious.
            </h2>
          </div>
          <p className="text-[15px] leading-[1.7] text-[#A4A6AA] max-w-md">
            Sixteen interconnected disciplines spanning software engineering, financial
            markets, and venture strategy.
          </p>
        </Reveal>

        <InterestConstellation />
      </div>
    </section>
  );
}
