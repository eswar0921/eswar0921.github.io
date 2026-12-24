import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { hackathons } from '../config/hackathons';
import { personal } from '../config/personal';
import { trackEvent } from '../lib/analytics';
import ArchitectureDiagram from '../components/ui/ArchitectureDiagram';
import Reveal from '../components/ui/Reveal';

export default function HackathonCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = hackathons.findIndex((h) => h.slug === slug);
  const item = index >= 0 ? hackathons[index] : null;
  const prevItem = index >= 0 ? hackathons[(index - 1 + hackathons.length) % hackathons.length] : null;
  const nextItem = index >= 0 ? hackathons[(index + 1) % hackathons.length] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (item) {
      document.title = `${item.projectName} (${item.event}) — ESWAR`;
      trackEvent('project_visit', { project: `hackathon:${item.slug}` });
    } else {
      document.title = 'Hackathon Not Found — ESWAR';
    }
  }, [item]);

  if (!item) {
    return (
      <main className="min-h-screen bg-[#08090A] flex flex-col items-center justify-center px-6 text-center">
        <p className="font-mono text-xs text-[#74777C]">404</p>
        <h1 className="mt-4 text-3xl font-medium text-[#F3F3F1]">
          Hackathon entry not found.
        </h1>
        <Link
          to="/#hackathons"
          className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#08090A] bg-[#F3F3F1]"
        >
          <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>Return to hackathons</span>
        </Link>
      </main>
    );
  }

  return (
    <main id="main-content" className="min-h-screen bg-[#08090A] pt-28 md:pt-36 pb-24">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10">
        <Link
          to="/#hackathons"
          className="inline-flex items-center gap-2 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors"
        >
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>Back to hackathons</span>
        </Link>

        <header className="mt-10 pb-12 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#74777C]">
            <span className="font-mono text-[#A4A6AA]">
              {item.event} — {item.organizer}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F3F3F1]">{item.status}</span>
          </div>

          <h1 className="mt-4 text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[1.05] tracking-[-0.03em] text-[#F3F3F1]">
            {item.projectName}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-[1.6] text-[#A4A6AA]">
            {item.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-mono text-[#74777C]">
            <span>Team: {item.team}</span>
            {item.githubUrl ? (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-sans text-[#F3F3F1] nav-underline"
              >
                <span>Repository</span>
                <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ) : (
              <span>Repository link pending verification</span>
            )}
            {item.liveDemoUrl ? (
              <a
                href={item.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-sans text-[#F3F3F1] nav-underline"
              >
                <span>Live demo</span>
                <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ) : (
              <span>Demo link not yet published</span>
            )}
          </div>
        </header>

        {/* Problem & Concept */}
        <section className="py-16 border-b border-white/10 grid grid-cols-1 md:grid-cols-2 gap-12">
          <Reveal>
            <p className="text-xs text-[#74777C] mb-3.5">Problem statement</p>
            <p className="text-[15px] leading-[1.75] text-[#F3F3F1]/90">
              {item.problemStatement}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-xs text-[#74777C] mb-3.5">Project concept</p>
            <p className="text-[15px] leading-[1.75] text-[#A4A6AA]">
              {item.concept}
            </p>
          </Reveal>
        </section>

        {/* Interactive Architecture Diagram */}
        <section className="py-16 border-b border-white/10">
          <Reveal className="max-w-2xl mb-10">
            <p className="text-xs text-[#74777C] mb-3">Architecture</p>
            <h2 className="text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#F3F3F1]">
              Proposed system flow.
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#A4A6AA]">
              {item.architectureSummary}
            </p>
          </Reveal>
          <ArchitectureDiagram
            nodes={item.architectureNodes}
            edges={item.architectureEdges}
            projectName={item.projectName}
          />
        </section>

        {/* Focus areas & Stack */}
        <section className="py-16 border-b border-white/10 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-xs text-[#74777C] mb-4">Core focus areas</p>
            <ul className="space-y-2.5 text-sm leading-[1.65] text-[#A4A6AA]">
              {item.focusAreas.map((f) => (
                <li key={f}>— {f}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs text-[#74777C] mb-4">Technology stack</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-mono text-[#F3F3F1]">
              {item.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Contribution, Collaboration & Verified Outcomes */}
        <section className="py-16 border-b border-white/10 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="text-xs text-[#74777C] mb-3">Personal contribution</p>
            <p className="text-sm leading-[1.7] text-[#A4A6AA]">{item.contribution}</p>
          </div>
          <div>
            <p className="text-xs text-[#74777C] mb-3">Team collaboration</p>
            <p className="text-sm leading-[1.7] text-[#A4A6AA]">{item.collaboration}</p>
          </div>
          <div>
            <p className="text-xs text-[#74777C] mb-3">Verified status &amp; outcomes</p>
            <p className="text-sm leading-[1.7] text-[#F3F3F1]/90">{item.verifiedOutcomes}</p>
            <p className="mt-3 text-xs text-[#74777C]">{item.disclaimer}</p>
          </div>
        </section>

        <nav className="py-14 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {prevItem && (
            <Link to={`/hackathons/${prevItem.slug}`} className="group flex flex-col items-start gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#74777C] group-hover:text-[#F3F3F1]">
                <ArrowLeft size={13} strokeWidth={1.5} aria-hidden="true" />
                <span>Previous event</span>
              </span>
              <span className="text-xl font-medium text-[#F3F3F1]">
                {prevItem.projectName}
              </span>
            </Link>
          )}
          {nextItem && (
            <Link
              to={`/hackathons/${nextItem.slug}`}
              className="group flex flex-col sm:items-end gap-2 sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#74777C] group-hover:text-[#F3F3F1]">
                <span>Next event</span>
                <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="text-xl font-medium text-[#F3F3F1]">
                {nextItem.projectName}
              </span>
            </Link>
          )}
        </nav>

        <footer className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#74777C]">
          <Link to="/" className="text-sm font-semibold tracking-[0.2em] text-[#F3F3F1]">
            {personal.wordmark}
          </Link>
          <p>{personal.footerLine}</p>
        </footer>
      </div>
    </main>
  );
}
