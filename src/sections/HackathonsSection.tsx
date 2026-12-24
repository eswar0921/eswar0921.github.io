import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { hackathons } from '../config/hackathons';
import Reveal from '../components/ui/Reveal';

export default function HackathonsSection() {
  return (
    <section
      id="hackathons"
      aria-labelledby="hackathons-heading"
      className="relative bg-[#101113] hairline-top py-24 md:py-36"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs text-[#74777C] mb-4">Hackathons &amp; Innovation</p>
            <h2
              id="hackathons-heading"
              className="text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
            >
              Built under pressure.
            </h2>
          </div>
          <p className="text-[15px] leading-[1.7] text-[#A4A6AA] max-w-md">
            Turning challenging ideas into working solutions — documented accurately with
            honest participation, submission, and preparation statuses.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {hackathons.map((item, idx) => (
            <Reveal
              key={item.slug}
              delay={idx * 0.06}
              className="bg-[#101113] hover:bg-[#151618] transition-colors flex flex-col justify-between p-8 md:p-10 group"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#74777C]">
                  <span className="font-mono tabular-nums">
                    {item.number} · {item.event}
                  </span>
                  <span className="text-[#F3F3F1]/85">{item.status}</span>
                </div>

                <h3 className="mt-5 text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#F3F3F1]">
                  <Link
                    to={`/hackathons/${item.slug}`}
                    data-cursor-label="View"
                    className="hover:opacity-85 transition-opacity"
                  >
                    {item.projectName}
                  </Link>
                </h3>
                <p className="mt-1.5 text-xs text-[#74777C]">
                  {item.organizer} · {item.team}
                </p>

                <p className="mt-5 text-sm leading-[1.7] text-[#A4A6AA]">
                  {item.tagline}
                </p>

                <p className="mt-5 text-xs font-mono text-[#74777C] leading-relaxed">
                  {item.focusAreas.slice(0, 4).join(' · ')}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.08] flex items-center justify-between gap-4">
                <Link
                  to={`/hackathons/${item.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F3F3F1] nav-underline"
                >
                  <span>Read case study</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <span className="text-[11px] text-[#74777C]">No unverified awards</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
