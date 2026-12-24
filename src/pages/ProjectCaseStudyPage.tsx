import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { projects } from '../config/projects';
import { personal } from '../config/personal';
import { trackEvent } from '../lib/analytics';
import ArchitectureDiagram from '../components/ui/ArchitectureDiagram';
import ProjectVisual from '../components/ui/ProjectVisual';
import Reveal from '../components/ui/Reveal';

export default function ProjectCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const index = projects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? projects[index] : null;
  const prevProject = index >= 0 ? projects[(index - 1 + projects.length) % projects.length] : null;
  const nextProject = index >= 0 ? projects[(index + 1) % projects.length] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.name} — Case Study | ESWAR`;
      trackEvent('project_visit', { project: project.slug });
    } else {
      document.title = 'Project Not Found — ESWAR';
    }
  }, [project]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  if (!project) {
    return (
      <main className="min-h-screen bg-[#08090A] flex flex-col items-center justify-center px-6 text-center">
        <p className="font-mono text-xs text-[#74777C]">404</p>
        <h1 className="mt-4 text-3xl font-medium text-[#F3F3F1]">
          Case study not found.
        </h1>
        <p className="mt-3 text-sm text-[#A4A6AA]">
          The requested project archive entry does not exist.
        </p>
        <Link
          to="/#projects"
          className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#08090A] bg-[#F3F3F1]"
        >
          <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>Return to portfolio</span>
        </Link>
      </main>
    );
  }

  return (
    <main id="main-content" className="min-h-screen bg-[#08090A] pt-28 md:pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Breadcrumb / Back Navigation */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors"
        >
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>Back to selected works</span>
        </Link>

        {/* Title & Project Summary */}
        <header className="mt-10 pb-12 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#74777C]">
            <span className="font-mono tabular-nums text-[#A4A6AA]">
              Project {project.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.status}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#F3F3F1]">
              Verification: {project.verificationStatus}
            </span>
          </div>

          <h1 className="mt-4 text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#F3F3F1]">
            {project.name}
          </h1>

          <p className="mt-6 max-w-2xl text-lg md:text-xl leading-[1.6] text-[#A4A6AA]">
            {project.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('github_click', { source: project.slug })}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#08090A] bg-[#F3F3F1] hover:bg-white transition-colors"
              >
                <span>GitHub repository</span>
                <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ) : (
              <span className="text-xs font-mono text-[#74777C]">
                Repository link pending public release
              </span>
            )}
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#F3F3F1] border border-white/20 hover:border-white/50 transition-colors"
              >
                <span>Live deployment</span>
                <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ) : (
              <span className="text-xs font-mono text-[#74777C]">
                Live demo not yet deployed
              </span>
            )}
          </div>
        </header>

        {/* Project Visual Study with Lightbox */}
        <section aria-label="Project visual study" className="mt-14">
          <div className="relative group" data-cursor-label="Inspect">
            <ProjectVisual
              src={project.coverImage}
              alt={project.coverAlt}
              title={project.name}
              number={project.number}
              aspectClass="aspect-[16/9]"
              priority
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Inspect ${project.name} visual in fullscreen`}
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 text-xs text-[#F3F3F1] bg-[#08090A]/85 border border-white/15 hover:border-white/40 transition-colors cursor-pointer"
            >
              <Maximize2 size={13} strokeWidth={1.5} aria-hidden="true" />
              <span>Inspect visual</span>
            </button>
          </div>
          <p className="mt-3 text-xs text-[#74777C]">
            Conceptual architectural study — {project.accentNote}. Not a fabricated dashboard screenshot.
          </p>
        </section>

        {/* Problem, Solution, Motivation & Vision */}
        <section className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-20 border-b border-white/10">
          <Reveal>
            <p className="text-xs text-[#74777C] mb-3.5">Problem statement</p>
            <p className="text-sm leading-[1.75] text-[#F3F3F1]/90">
              {project.problem}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-xs text-[#74777C] mb-3.5">Solution</p>
            <p className="text-sm leading-[1.75] text-[#A4A6AA]">
              {project.solution}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xs text-[#74777C] mb-3.5">Motivation</p>
            <p className="text-sm leading-[1.75] text-[#A4A6AA]">
              {project.motivation}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-xs text-[#74777C] mb-3.5">Product vision</p>
            <p className="text-sm leading-[1.75] text-[#A4A6AA]">
              {project.vision}
            </p>
          </Reveal>
        </section>

        {/* Interactive Architecture Diagram & System Design */}
        <section aria-labelledby="arch-heading" className="py-20 border-b border-white/10">
          <Reveal className="max-w-3xl mb-10">
            <p className="text-xs text-[#74777C] mb-3">Architecture &amp; System Design</p>
            <h2
              id="arch-heading"
              className="text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#F3F3F1]"
            >
              System structure &amp; data flow.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#A4A6AA]">
              {project.architectureSummary}
            </p>
            <p className="mt-3 text-sm leading-[1.7] text-[#74777C]">
              {project.systemDesign}
            </p>
          </Reveal>

          <div data-cursor-label="Inspect">
            <ArchitectureDiagram
              nodes={project.architectureNodes}
              edges={project.architectureEdges}
              projectName={project.name}
            />
          </div>
        </section>

        {/* Major Features */}
        <section aria-labelledby="features-heading" className="py-20 border-b border-white/10">
          <Reveal className="mb-12">
            <p className="text-xs text-[#74777C] mb-3">Capabilities</p>
            <h2
              id="features-heading"
              className="text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#F3F3F1]"
            >
              Main features.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
            {project.features.map((feat, idx) => (
              <Reveal key={feat.title} delay={idx * 0.05}>
                <p className="font-mono text-xs text-[#74777C] tabular-nums mb-3">
                  0{idx + 1}
                </p>
                <h3 className="text-lg font-medium text-[#F3F3F1]">{feat.title}</h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-[#A4A6AA]">
                  {feat.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Explicit Feature Delivery Status (Completed / In Progress / Planned) */}
        <section aria-labelledby="status-heading" className="py-20 border-b border-white/10">
          <Reveal className="mb-12">
            <p className="text-xs text-[#74777C] mb-3">Implementation transparency</p>
            <h2
              id="status-heading"
              className="text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#F3F3F1]"
            >
              Completed, in progress &amp; planned.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="border-t border-[#F3F3F1]/40 pt-5">
              <h3 className="text-xs font-mono text-[#F3F3F1] mb-4">Completed</h3>
              <ul className="space-y-3 text-sm leading-[1.65] text-[#A4A6AA]">
                {project.featureStages.completed.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
            <div className="border-t border-white/25 pt-5">
              <h3 className="text-xs font-mono text-[#A4A6AA] mb-4">In Progress</h3>
              <ul className="space-y-3 text-sm leading-[1.65] text-[#A4A6AA]">
                {project.featureStages.inProgress.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
            <div className="border-t border-white/10 pt-5">
              <h3 className="text-xs font-mono text-[#74777C] mb-4">Planned</h3>
              <ul className="space-y-3 text-sm leading-[1.65] text-[#74777C]">
                {project.featureStages.planned.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-16 border-b border-white/10 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
          <div className="md:col-span-4">
            <p className="text-xs text-[#74777C]">Technology direction</p>
          </div>
          <div className="md:col-span-8 flex flex-wrap gap-x-7 gap-y-3">
            {project.stack.map((tech) => (
              <span key={tech} className="font-mono text-sm text-[#F3F3F1]">
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Engineering Decisions */}
        <section aria-labelledby="decisions-heading" className="py-20 border-b border-white/10">
          <Reveal className="mb-10">
            <p className="text-xs text-[#74777C] mb-3">Technology decisions</p>
            <h2
              id="decisions-heading"
              className="text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#F3F3F1]"
            >
              Choices &amp; explicit tradeoffs.
            </h2>
          </Reveal>

          <div className="divide-y divide-white/10">
            {project.engineeringDecisions.map((item) => (
              <div
                key={item.decision}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6"
              >
                <div className="md:col-span-4">
                  <h3 className="text-base font-medium text-[#F3F3F1]">
                    {item.decision}
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="text-xs text-[#74777C] mb-2">Rationale</p>
                  <p className="text-sm leading-[1.7] text-[#A4A6AA]">
                    {item.rationale}
                  </p>
                </div>
                <div className="md:col-span-4">
                  <p className="text-xs text-[#74777C] mb-2">Tradeoff</p>
                  <p className="text-sm leading-[1.7] text-[#A4A6AA]">
                    {item.tradeoff}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Challenges & Engineering Solutions */}
        <section aria-labelledby="challenges-heading" className="py-20 border-b border-white/10">
          <Reveal className="mb-10">
            <p className="text-xs text-[#74777C] mb-3">Challenges &amp; Solutions</p>
            <h2
              id="challenges-heading"
              className="text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#F3F3F1]"
            >
              Engineering problems tackled.
            </h2>
          </Reveal>

          <div className="divide-y divide-white/10">
            {project.challenges.map((item) => (
              <div
                key={item.challenge}
                className="py-7 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12"
              >
                <div>
                  <p className="text-xs text-[#74777C] mb-2">Challenge</p>
                  <p className="text-sm leading-[1.7] text-[#F3F3F1]/90">
                    {item.challenge}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#74777C] mb-2">Engineering solution</p>
                  <p className="text-sm leading-[1.7] text-[#A4A6AA]">
                    {item.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testing, Verified Outcomes & Lessons Learned */}
        <section className="py-20 border-b border-white/10 grid grid-cols-1 md:grid-cols-3 gap-12">
          <Reveal>
            <p className="text-xs text-[#74777C] mb-4">Testing strategy</p>
            <p className="text-sm leading-[1.75] text-[#A4A6AA]">
              {project.testingApproach}
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="text-xs text-[#74777C] mb-4">Verified outcomes &amp; status</p>
            <p className="text-sm leading-[1.7] text-[#F3F3F1]/90 mb-5">
              {project.verifiedStatusNote}
            </p>
            <ul className="space-y-2.5 text-sm leading-[1.65] text-[#A4A6AA]">
              {project.milestones.map((m) => (
                <li key={m}>— {m}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="text-xs text-[#74777C] mb-4">Lessons learned</p>
            <ul className="space-y-3 text-sm leading-[1.65] text-[#A4A6AA]">
              {project.lessonsLearned.map((lesson) => (
                <li key={lesson}>— {lesson}</li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Prev / Next Case Study Navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="py-16 grid grid-cols-1 sm:grid-cols-2 gap-8"
        >
          {prevProject && (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group flex flex-col items-start gap-2"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#74777C] group-hover:text-[#F3F3F1] transition-colors">
                <ArrowLeft size={13} strokeWidth={1.5} aria-hidden="true" />
                <span>Previous project</span>
              </span>
              <span className="text-2xl font-medium text-[#F3F3F1] group-hover:opacity-80 transition-opacity">
                {prevProject.number}. {prevProject.name}
              </span>
            </Link>
          )}
          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex flex-col sm:items-end gap-2 sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#74777C] group-hover:text-[#F3F3F1] transition-colors">
                <span>Next project</span>
                <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="text-2xl font-medium text-[#F3F3F1] group-hover:opacity-80 transition-opacity">
                {nextProject.number}. {nextProject.name}
              </span>
            </Link>
          )}
        </nav>

        <footer className="border-t border-white/10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#74777C]">
          <Link to="/" className="text-sm font-semibold tracking-[0.2em] text-[#F3F3F1]">
            {personal.wordmark}
          </Link>
          <p>{personal.footerLine}</p>
        </footer>
      </div>

      {/* Fullscreen Visual Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} fullscreen visual`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[70] bg-[#08090A]/95 flex items-center justify-center p-6"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen preview"
            className="absolute top-6 right-6 inline-flex items-center justify-center w-11 h-11 text-[#F3F3F1] border border-white/20 hover:border-white/50 cursor-pointer"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
          <img
            src={project.coverImage}
            alt={project.coverAlt}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] object-contain border border-white/10"
          />
        </div>
      )}
    </main>
  );
}
