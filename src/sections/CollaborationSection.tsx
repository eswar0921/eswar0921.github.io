import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { collaborationEntries } from '../config/collaboration';
import Reveal from '../components/ui/Reveal';

export default function CollaborationSection() {
  return (
    <section
      id="collaboration"
      aria-labelledby="collaboration-heading"
      className="relative bg-[#08090A] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="max-w-2xl pb-12 border-b border-white/10">
          <p className="text-xs text-[#74777C] mb-4">Leadership &amp; Collaboration</p>
          <h2
            id="collaboration-heading"
            className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
          >
            Building with people.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#A4A6AA]">
            Documented teamwork from collaborative hackathons — grounded strictly in verified
            events and teams, with zero invented management titles or leadership claims.
          </p>
        </Reveal>

        <div className="divide-y divide-white/10">
          {collaborationEntries.map((item) => (
            <article
              key={item.id}
              className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-3">
                <p className="text-xs font-mono text-[#A4A6AA]">{item.team}</p>
                <p className="mt-1 text-xs text-[#74777C]">{item.event}</p>
                <p className="mt-1 text-[11px] font-mono text-[#74777C]">{item.status}</p>
              </div>
              <div className="lg:col-span-6">
                <h3 className="text-xl font-medium text-[#F3F3F1]">{item.project}</h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-[#A4A6AA]">
                  {item.howWeWorked}
                </p>
                <p className="mt-3 text-xs leading-[1.65] text-[#74777C]">
                  Scope · {item.roleScope}
                </p>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <p className="text-xs text-[#A4A6AA] leading-relaxed">{item.outcome}</p>
                <Link
                  to={item.link}
                  className="mt-3 inline-flex items-center gap-1 text-xs text-[#F3F3F1] nav-underline"
                >
                  <span>View case study</span>
                  <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
