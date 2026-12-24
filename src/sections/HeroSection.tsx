import { Suspense, lazy } from 'react';
import { ArrowDown } from 'lucide-react';
import { personal } from '../config/personal';

const HeroScene = lazy(() => import('../three/HeroScene'));

export default function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#08090A]"
    >
      {/* Full-viewport 3D sculpture layer */}
      <div className="absolute inset-0 z-0">
        <Suspense
          fallback={
            <div className="w-full h-full bg-[#08090A]">
              <img
                src="/src/assets/images/eswar_sculpture_hero_1798145247403.jpg"
                alt="Sculptural titanium astrolabe centerpiece"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-50"
              />
            </div>
          }
        >
          <HeroScene />
        </Suspense>
        {/* Subtle readability scrim on the text flank */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090A]/90 via-[#08090A]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#08090A] to-transparent"
        />
      </div>

      {/* Top spacer matching header height */}
      <div className="h-20" aria-hidden="true" />

      {/* Foreground Semantic Identity & Copy */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-6 md:px-10 py-12 md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs md:text-[13px] tracking-[0.22em] text-[#A4A6AA] mb-5">
            {personal.wordmark} — {personal.tagline}
          </p>

          <h1 className="text-[clamp(2.5rem,5.4vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#F3F3F1]">
            <span className="block">{personal.heroHeadlineLine1}</span>
            <span className="block font-editorial italic font-normal text-[clamp(2.85rem,6vw,5.25rem)] leading-[0.98] text-[#F3F3F1]/95 mt-1">
              {personal.heroHeadlineLine2}
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-[15px] md:text-base leading-[1.7] text-[#A4A6AA]">
            {personal.heroSubcopy}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="px-6 py-3 text-sm font-medium text-[#08090A] bg-[#F3F3F1] hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Explore My Work
            </button>
            <button
              type="button"
              onClick={() => scrollTo('about')}
              className="px-6 py-3 text-sm font-medium text-[#F3F3F1] border border-white/20 hover:border-white/50 bg-[#08090A]/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              About Me
            </button>
          </div>
        </div>
      </div>

      {/* Discreet scroll indicator */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-6 md:px-10 pb-8 flex items-end justify-between gap-6">
        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="inline-flex items-center gap-2.5 text-xs text-[#74777C] hover:text-[#F3F3F1] transition-colors cursor-pointer"
        >
          <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>Scroll to explore</span>
        </button>

        <p className="hidden sm:block text-xs text-[#74777C] tabular-nums">
          Selected studies · 01 — 05
        </p>
      </div>
    </section>
  );
}
