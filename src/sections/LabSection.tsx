import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { labExperiments, type LabExperiment } from '../config/lab';
import { loadLocalOverrides } from '../lib/localCmsStore';
import Reveal from '../components/ui/Reveal';

export default function LabSection() {
  const [items, setItems] = useState<LabExperiment[]>(labExperiments);

  useEffect(() => {
    const sync = () => {
      const ov = loadLocalOverrides();
      setItems(ov.lab && ov.lab.length > 0 ? ov.lab : labExperiments);
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="relative bg-[#101113] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="max-w-2xl pb-12 border-b border-white/10">
          <p className="text-xs text-[#74777C] mb-4">Product Builder Lab</p>
          <h2
            id="lab-heading"
            className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
          >
            Experiments that might become something.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#A4A6AA]">
            A quiet sandbox for small software utilities, AI agent prototypes, API sketches, and
            fintech tools. Strong experiments graduate into full flagship case studies.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 pt-12">
          {items.map((exp, idx) => (
            <Reveal
              key={exp.id}
              delay={idx * 0.04}
              className="flex flex-col pb-8 border-b border-white/10"
            >
              <div className="flex items-center justify-between gap-3 text-[11px] font-mono text-[#74777C]">
                <span>{exp.category}</span>
                <span className="text-[#A4A6AA]">{exp.status}</span>
              </div>
              <h3 className="mt-3 text-xl font-medium tracking-[-0.015em] text-[#F3F3F1]">
                {exp.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#A4A6AA]">
                {exp.summary}
              </p>
              <p className="mt-3 text-xs leading-[1.65] text-[#74777C]">
                Hypothesis · {exp.hypothesis}
              </p>
              <p className="mt-4 font-mono text-[11px] text-[#74777C]">
                {exp.stack.join(' · ')}
              </p>
              <div className="mt-auto pt-5 flex items-center justify-between gap-3 text-xs">
                <span className="text-[#A4A6AA]">{exp.graduationTarget}</span>
                {exp.repoUrl && (
                  <a
                    href={exp.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#F3F3F1] nav-underline shrink-0"
                  >
                    <span>Code</span>
                    <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
