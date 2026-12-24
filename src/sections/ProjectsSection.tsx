import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects, type ProjectCaseStudy } from '../config/projects';
import ProjectVisual from '../components/ui/ProjectVisual';
import Reveal from '../components/ui/Reveal';

function ProjectMetaRow({ project }: { project: ProjectCaseStudy }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#74777C]">
      <span className="font-mono tabular-nums text-[#A4A6AA]">{project.number}</span>
      <span aria-hidden="true">·</span>
      <span>{project.category}</span>
      <span aria-hidden="true">·</span>
      <span>{project.status}</span>
    </div>
  );
}

function ProjectActions({ project }: { project: ProjectCaseStudy }) {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-6">
      <Link
        to={`/projects/${project.slug}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#F3F3F1] nav-underline whitespace-nowrap"
      >
        <span>View case study</span>
        <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
      </Link>
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors whitespace-nowrap"
        >
          GitHub
        </a>
      )}
      {project.liveDemoUrl && (
        <a
          href={project.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors whitespace-nowrap"
        >
          Live demo
        </a>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const [quantpulse, neuralops, codeatlas, datamesh, syncspace] = projects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-[#08090A] hairline-top py-24 md:py-36"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Section Heading */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs text-[#74777C] mb-5">Selected Works</p>
            <h2
              id="projects-heading"
              className="text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
            >
              Things I&apos;ve been building.
            </h2>
          </div>
          <p className="text-[15px] leading-[1.7] text-[#A4A6AA] max-w-md">
            Different challenges. Different systems. One approach: thoughtful engineering.
          </p>
        </Reveal>

        <div className="mt-20 space-y-28 md:space-y-36">
          {/* PROJECT 01 — Full-width editorial feature */}
          <Reveal>
            <article className="group">
              <Link
                to={`/projects/${quantpulse.slug}`}
                className="block"
                  data-cursor-label="View"
                aria-label={`Open ${quantpulse.name} case study`}
              >
                <ProjectVisual
                  src={quantpulse.coverImage}
                  alt={quantpulse.coverAlt}
                  title={quantpulse.name}
                  number={quantpulse.number}
                  aspectClass="aspect-[16/9] lg:aspect-[21/9]"
                  priority
                />
              </Link>

              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <ProjectMetaRow project={quantpulse} />
                  <h3 className="mt-3 text-3xl md:text-4xl font-medium tracking-[-0.025em] text-[#F3F3F1]">
                    <Link
                      to={`/projects/${quantpulse.slug}`}
                      className="hover:opacity-85 transition-opacity"
                    >
                      {quantpulse.name}
                    </Link>
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-base leading-[1.7] text-[#A4A6AA] max-w-2xl">
                    {quantpulse.shortDescription}
                  </p>
                  <p className="mt-4 text-xs font-mono text-[#74777C]">
                    {quantpulse.stack.join(' · ')}
                  </p>
                  <ProjectActions project={quantpulse} />
                </div>
              </div>
            </article>
          </Reveal>

          {/* PROJECTS 02 & 03 — Varied two-column editorial spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
            <Reveal className="lg:col-span-7">
              <article className="group">
                <Link
                  to={`/projects/${neuralops.slug}`}
                  className="block"
                  data-cursor-label="View"
                  aria-label={`Open ${neuralops.name} case study`}
                >
                  <ProjectVisual
                    src={neuralops.coverImage}
                    alt={neuralops.coverAlt}
                    title={neuralops.name}
                    number={neuralops.number}
                    aspectClass="aspect-[16/10]"
                  />
                </Link>
                <div className="mt-6">
                  <ProjectMetaRow project={neuralops} />
                  <h3 className="mt-3 text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#F3F3F1]">
                    <Link
                      to={`/projects/${neuralops.slug}`}
                      className="hover:opacity-85 transition-opacity"
                    >
                      {neuralops.name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#A4A6AA] max-w-xl">
                    {neuralops.shortDescription}
                  </p>
                  <p className="mt-4 text-xs font-mono text-[#74777C]">
                    {neuralops.stack.join(' · ')}
                  </p>
                  <ProjectActions project={neuralops} />
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5 lg:mt-20">
              <article className="group">
                <Link
                  to={`/projects/${codeatlas.slug}`}
                  className="block"
                  data-cursor-label="View"
                  aria-label={`Open ${codeatlas.name} case study`}
                >
                  <ProjectVisual
                    src={codeatlas.coverImage}
                    alt={codeatlas.coverAlt}
                    title={codeatlas.name}
                    number={codeatlas.number}
                    aspectClass="aspect-[4/3]"
                  />
                </Link>
                <div className="mt-6">
                  <ProjectMetaRow project={codeatlas} />
                  <h3 className="mt-3 text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#F3F3F1]">
                    <Link
                      to={`/projects/${codeatlas.slug}`}
                      className="hover:opacity-85 transition-opacity"
                    >
                      {codeatlas.name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#A4A6AA]">
                    {codeatlas.shortDescription}
                  </p>
                  <p className="mt-4 text-xs font-mono text-[#74777C]">
                    {codeatlas.stack.join(' · ')}
                  </p>
                  <ProjectActions project={codeatlas} />
                </div>
              </article>
            </Reveal>
          </div>

          {/* PROJECT 04 — Horizontal asymmetrical split */}
          <Reveal>
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-12 border-t border-white/10">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <ProjectMetaRow project={datamesh} />
                <h3 className="mt-3 text-3xl md:text-4xl font-medium tracking-[-0.025em] text-[#F3F3F1]">
                  <Link
                    to={`/projects/${datamesh.slug}`}
                    className="hover:opacity-85 transition-opacity"
                  >
                    {datamesh.name}
                  </Link>
                </h3>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#A4A6AA]">
                  {datamesh.shortDescription}
                </p>
                <p className="mt-5 text-xs font-mono text-[#74777C] leading-relaxed">
                  {datamesh.stack.join(' · ')}
                </p>
                <ProjectActions project={datamesh} />
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <Link
                  to={`/projects/${datamesh.slug}`}
                  className="block"
                  data-cursor-label="View"
                  aria-label={`Open ${datamesh.name} case study`}
                >
                  <ProjectVisual
                    src={datamesh.coverImage}
                    alt={datamesh.coverAlt}
                    title={datamesh.name}
                    number={datamesh.number}
                    aspectClass="aspect-[16/10]"
                  />
                </Link>
              </div>
            </article>
          </Reveal>

          {/* PROJECT 05 — Inverted horizontal split */}
          <Reveal>
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-12 border-t border-white/10">
              <div className="lg:col-span-7">
                <Link
                  to={`/projects/${syncspace.slug}`}
                  className="block"
                  data-cursor-label="View"
                  aria-label={`Open ${syncspace.name} case study`}
                >
                  <ProjectVisual
                    src={syncspace.coverImage}
                    alt={syncspace.coverAlt}
                    title={syncspace.name}
                    number={syncspace.number}
                    aspectClass="aspect-[16/10]"
                  />
                </Link>
              </div>

              <div className="lg:col-span-5">
                <ProjectMetaRow project={syncspace} />
                <h3 className="mt-3 text-3xl md:text-4xl font-medium tracking-[-0.025em] text-[#F3F3F1]">
                  <Link
                    to={`/projects/${syncspace.slug}`}
                    className="hover:opacity-85 transition-opacity"
                  >
                    {syncspace.name}
                  </Link>
                </h3>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#A4A6AA]">
                  {syncspace.shortDescription}
                </p>
                <p className="mt-5 text-xs font-mono text-[#74777C] leading-relaxed">
                  {syncspace.stack.join(' · ')}
                </p>
                <ProjectActions project={syncspace} />
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
