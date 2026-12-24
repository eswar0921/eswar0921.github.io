import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { roadmapItems, type RoadmapItem } from '../config/roadmap';
import { loadLocalOverrides } from '../lib/localCmsStore';
import Reveal from '../components/ui/Reveal';

export default function RoadmapSection() {
  const [items, setItems] = useState<RoadmapItem[]>(roadmapItems);

  useEffect(() => {
    const sync = () => {
      const ov = loadLocalOverrides();
      setItems(ov.roadmap && ov.roadmap.length > 0 ? ov.roadmap : roadmapItems);
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="relative bg-[#101113] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs text-[#74777C] mb-4">Current Focus &amp; Roadmap</p>
            <h2
              id="roadmap-heading"
              className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
            >
              What I&rsquo;m working towards.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#A4A6AA]">
              An honest, editable list of current builds, learning areas, and longer-horizon
              goals. No artificial completion percentages or automated progress meters.
            </p>
          </div>
          <Link
            to="/admin"
            className="text-xs font-mono text-[#74777C] hover:text-[#F3F3F1] nav-underline self-start md:self-auto whitespace-nowrap"
          >
            Edit locally in /admin
          </Link>
        </Reveal>

        <div className="divide-y divide-white/10">
          {items.map((item) => (
            <div
              key={item.id}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline"
            >
              <div className="lg:col-span-2">
                <span className="font-mono text-xs text-[#F3F3F1]">{item.status}</span>
              </div>
              <div className="lg:col-span-4">
                <h3 className="text-lg font-medium text-[#F3F3F1]">{item.title}</h3>
                <p className="mt-1 text-xs text-[#74777C]">{item.domain}</p>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm leading-[1.7] text-[#A4A6AA]">{item.summary}</p>
              </div>
              <div className="lg:col-span-2 lg:text-right text-xs font-mono text-[#74777C]">
                <p>
                  {item.startWindow} → {item.targetWindow}
                </p>
                {item.linkedPath && (
                  <Link
                    to={item.linkedPath}
                    className="mt-2 inline-flex items-center gap-1 text-[#F3F3F1] nav-underline font-sans"
                  >
                    <span>Open</span>
                    <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
