import { personal } from '../config/personal';
import Reveal from '../components/ui/Reveal';

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#08090A] hairline-top py-24 md:py-36"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Asymmetrical Editorial Statement */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs text-[#74777C] mb-5">About</p>
            <h2
              id="about-heading"
              className="text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#F3F3F1]"
            >
              Curiosity creates.
              <span className="block font-editorial italic font-normal text-[clamp(2.3rem,4.1vw,3.55rem)] leading-[1.06] text-[#F3F3F1]/90 mt-1">
                Engineering makes it real.
              </span>
            </h2>
            <p className="mt-8 text-sm leading-[1.7] text-[#74777C] max-w-sm">
              {personal.professionalDirection}
            </p>
          </Reveal>

          {/* Right: Biography & Technical Focus */}
          <Reveal delay={0.1} className="lg:col-span-7 lg:pl-8">
            <p className="text-lg md:text-xl leading-[1.6] text-[#F3F3F1] font-normal max-w-[60ch]">
              {personal.aboutLead}
            </p>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.75] text-[#A4A6AA] max-w-[65ch]">
              {personal.aboutParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="text-xs text-[#74777C] mb-4">Areas of technical interest</p>
              <p className="text-sm leading-[1.9] text-[#F3F3F1]">
                {personal.interests.map((interest, idx) => (
                  <span key={interest}>
                    {interest}
                    {idx < personal.interests.length - 1 && (
                      <span aria-hidden="true" className="mx-3 text-[#74777C]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Bottom: Engineering Philosophy Row */}
        <div className="mt-20 md:mt-28 pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {personal.philosophyStatements.map((item, idx) => (
            <Reveal key={item.index} delay={idx * 0.08}>
              <p className="font-mono text-xs text-[#74777C] tabular-nums mb-4">
                {item.index}
              </p>
              <h3 className="text-base font-medium text-[#F3F3F1] tracking-[-0.01em]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#A4A6AA]">
                {item.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
