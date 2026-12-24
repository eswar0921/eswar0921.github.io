import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Copy, Download, Printer } from 'lucide-react';
import { personal } from '../config/personal';
import { socialLinks } from '../config/social-links';
import { skillCategories } from '../config/skills';
import { projects } from '../config/projects';
import { hackathons } from '../config/hackathons';
import { achievements } from '../config/achievements';
import { downloadResumeSummary } from '../lib/resume';
import { trackEvent } from '../lib/analytics';
import { useI18n } from '../lib/i18n';

type ProfileTrack = 'software' | 'ai-ml' | 'entrepreneurship';

const PROFILE_TRACKS: Array<{
  id: ProfileTrack;
  label: string;
  focusLine: string;
  projectOrder: string[];
  skillKeywords: string[];
}> = [
  {
    id: 'software',
    label: 'Software Engineering',
    focusLine:
      'Systems architecture, backend APIs, reliable full-stack engineering, and inspectable data flows.',
    projectOrder: ['syncspace', 'datamesh', 'codeatlas', 'neuralops', 'quantpulse'],
    skillKeywords: ['Language', 'Frontend', 'Backend', 'Data', 'Cloud', 'Systems']
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    focusLine:
      'Applied LLM evaluation, semantic retrieval, observability pipelines, and agentic systems.',
    projectOrder: ['neuralops', 'codeatlas', 'quantpulse', 'datamesh', 'syncspace'],
    skillKeywords: ['AI', 'ML', 'Data', 'Python', 'Backend', 'Language']
  },
  {
    id: 'entrepreneurship',
    label: 'Technology & Entrepreneurship',
    focusLine:
      'Zero-to-one product execution, hackathon prototyping, structured market research, and venture thesis study.',
    projectOrder: ['quantpulse', 'neuralops', 'syncspace', 'codeatlas', 'datamesh'],
    skillKeywords: ['Product', 'Frontend', 'Backend', 'AI', 'Cloud', 'Data']
  }
];

function downloadTailoredResume(track: (typeof PROFILE_TRACKS)[number]) {
  const orderedProjects = [...projects].sort(
    (a, b) => track.projectOrder.indexOf(a.slug) - track.projectOrder.indexOf(b.slug)
  );
  const lines = [
    `${personal.wordmark} — ${track.label} Profile`,
    personal.brandStatement,
    `Email: ${personal.email}`,
    '',
    'FOCUS',
    track.focusLine,
    '',
    'SELECTED PROJECTS (ORDERED BY RELEVANCE)',
    ...orderedProjects.map(
      (p) => `${p.number}. ${p.name} [${p.status}] — ${p.category}\n   ${p.shortDescription}`
    ),
    '',
    'HACKATHONS',
    ...hackathons.map((h) => `- ${h.projectName} (${h.event} · ${h.organizer}) — ${h.status}`),
    '',
    'TECHNICAL SKILLS',
    ...skillCategories.map((c) => `${c.title}: ${c.skills.join(', ')}`),
    '',
    'NOTE: Generated from the same verified portfolio records.'
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `ESWAR-${track.id}-profile.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function RecruiterPage() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const [trackId, setTrackId] = useState<ProfileTrack>('software');

  const activeTrack = PROFILE_TRACKS.find((item) => item.id === trackId) ?? PROFILE_TRACKS[0];
  const orderedProjects = [...projects].sort(
    (a, b) => activeTrack.projectOrder.indexOf(a.slug) - activeTrack.projectOrder.indexOf(b.slug)
  );
  const orderedSkills = [...skillCategories].sort((a, b) => {
    const scoreA = activeTrack.skillKeywords.findIndex((kw) =>
      a.title.toLowerCase().includes(kw.toLowerCase())
    );
    const scoreB = activeTrack.skillKeywords.findIndex((kw) =>
      b.title.toLowerCase().includes(kw.toLowerCase())
    );
    return (scoreA === -1 ? 99 : scoreA) - (scoreB === -1 ? 99 : scoreB);
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Recruiter Quick-View — ESWAR';
    trackEvent('recruiter_view');
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#08090A] text-[#F3F3F1] pt-28 md:pt-36 pb-28 print:bg-white print:text-black print:pt-6"
    >
      <div className="max-w-[1040px] mx-auto px-6 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors"
          >
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>Back to full portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs text-[#F3F3F1] border border-white/15 hover:border-white/40 transition-colors cursor-pointer"
            >
              <Printer size={13} strokeWidth={1.5} aria-hidden="true" />
              <span>Print view</span>
            </button>
            <button
              type="button"
              onClick={() => {
                downloadTailoredResume(activeTrack);
                trackEvent('resume_download', { source: `recruiter_${activeTrack.id}` });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs text-[#F3F3F1] border border-white/15 hover:border-white/40 transition-colors cursor-pointer"
            >
              <Download size={13} strokeWidth={1.5} aria-hidden="true" />
              <span>Export {activeTrack.label} view</span>
            </button>
            <button
              type="button"
              onClick={() => {
                downloadResumeSummary();
                trackEvent('resume_download', { source: 'recruiter_view' });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#08090A] bg-[#F3F3F1] hover:bg-white transition-colors cursor-pointer"
            >
              <Download size={13} strokeWidth={1.5} aria-hidden="true" />
              <span>Download resume</span>
            </button>
          </div>
        </div>

        {/* Executive Header */}
        <header className="mt-10 pb-10 border-b border-white/12 print:border-black/20">
          <p className="text-xs font-mono text-[#74777C] print:text-neutral-600">
            {t.headings.professionalProfile}
          </p>
          <div className="mt-5 flex flex-wrap gap-2 print:hidden" role="tablist" aria-label="Professional profile lens">
            {PROFILE_TRACKS.map((track) => {
              const selected = track.id === trackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTrackId(track.id)}
                  className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#F3F3F1] text-[#08090A] border-[#F3F3F1]'
                      : 'text-[#A4A6AA] border-white/12 hover:border-white/40 hover:text-[#F3F3F1]'
                  }`}
                >
                  {track.label}
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-medium tracking-[-0.03em] text-[#F3F3F1] print:text-black">
                {personal.name}
              </h1>
              <p className="mt-2 text-base text-[#A4A6AA] print:text-neutral-700">
                {activeTrack.focusLine}
              </p>
            </div>
            <div className="text-sm text-[#A4A6AA] space-y-1.5 md:text-right print:text-neutral-700">
              <p>{personal.location}</p>
              <div className="flex md:justify-end items-center gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="text-[#F3F3F1] hover:opacity-80 print:text-black"
                >
                  {personal.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="text-[#74777C] hover:text-[#F3F3F1] cursor-pointer print:hidden"
                >
                  {copied ? (
                    <Check size={14} strokeWidth={1.6} />
                  ) : (
                    <Copy size={14} strokeWidth={1.6} />
                  )}
                </button>
              </div>
              <div className="flex md:justify-end items-center gap-4 text-xs pt-1">
                <a
                  href={socialLinks.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('github_click', { source: 'recruiter_view' })}
                  className="inline-flex items-center gap-1 hover:text-[#F3F3F1] print:text-black"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href={socialLinks.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('linkedin_click', { source: 'recruiter_view' })}
                  className="inline-flex items-center gap-1 hover:text-[#F3F3F1] print:text-black"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Summary & Education */}
        <section className="py-10 border-b border-white/10 grid grid-cols-1 md:grid-cols-12 gap-8 print:border-black/20">
          <div className="md:col-span-7">
            <h2 className="text-xs font-mono text-[#74777C] mb-3 print:text-neutral-600">
              Introduction
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#F3F3F1]/90 print:text-black">
              {personal.aboutLead}
            </p>
            <p className="mt-3 text-sm leading-[1.7] text-[#A4A6AA] print:text-neutral-700">
              {personal.professionalDirection}
            </p>
          </div>
          <div className="md:col-span-5">
            <h2 className="text-xs font-mono text-[#74777C] mb-3 print:text-neutral-600">
              Education
            </h2>
            <p className="text-sm text-[#F3F3F1] font-medium">
              Configurable education entry
            </p>
            <p className="mt-1.5 text-sm leading-[1.65] text-[#A4A6AA] print:text-neutral-700">
              Update <code className="font-mono text-xs text-[#F3F3F1] print:text-black">src/config/journey.ts</code> with your verified degree, institution, and graduation year. No academic credentials are fabricated here.
            </p>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="py-10 border-b border-white/10 print:border-black/20">
          <h2 className="text-xs font-mono text-[#74777C] mb-6 print:text-neutral-600">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {orderedSkills.map((cat) => (
              <div key={cat.id}>
                <h3 className="text-xs font-medium text-[#F3F3F1] mb-2 print:text-black">
                  {cat.title}
                </h3>
                <p className="text-sm text-[#A4A6AA] leading-relaxed print:text-neutral-700">
                  {cat.skills.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Five Selected Projects Scan Table */}
        <section className="py-10">
          <h2 className="text-xs font-mono text-[#74777C] mb-6 print:text-neutral-600">
            Selected Projects (01 — 05)
          </h2>
          <div className="divide-y divide-white/10 border-y border-white/10 print:border-black/20">
            {orderedProjects.map((p) => (
              <div
                key={p.slug}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-3">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[#74777C] tabular-nums">
                      {p.number}
                    </span>
                    <Link
                      to={`/projects/${p.slug}`}
                      className="text-base font-medium text-[#F3F3F1] hover:opacity-80 print:text-black"
                    >
                      {p.name}
                    </Link>
                  </div>
                  <p className="mt-1 text-xs text-[#74777C]">{p.status}</p>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm text-[#F3F3F1]/90 print:text-black">
                    {p.category}
                  </p>
                  <p className="mt-1 text-xs text-[#A4A6AA] leading-relaxed print:text-neutral-700">
                    {p.shortDescription}
                  </p>
                </div>

                <div className="md:col-span-4 md:text-right">
                  <p className="text-xs font-mono text-[#74777C] leading-relaxed">
                    {p.stack.slice(0, 5).join(' · ')}
                  </p>
                  <Link
                    to={`/projects/${p.slug}`}
                    className="mt-2 inline-flex items-center gap-1 text-xs text-[#F3F3F1] nav-underline print:hidden"
                  >
                    <span>Case study</span>
                    <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Hackathon Experience & Verified Achievements */}
        <section className="py-10 border-t border-white/10 print:border-black/20">
          <h2 className="text-xs font-mono text-[#74777C] mb-6 print:text-neutral-600">
            Hackathons &amp; Collaborative Prototyping
          </h2>
          <div className="divide-y divide-white/10 border-y border-white/10 print:border-black/20">
            {hackathons.map((h) => (
              <div
                key={h.slug}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
              >
                <div className="md:col-span-3">
                  <Link
                    to={`/hackathons/${h.slug}`}
                    className="text-sm font-medium text-[#F3F3F1] hover:opacity-80 print:text-black"
                  >
                    {h.projectName}
                  </Link>
                  <p className="text-xs text-[#74777C] mt-0.5">{h.event} · {h.organizer}</p>
                </div>
                <div className="md:col-span-6">
                  <p className="text-xs text-[#A4A6AA] leading-relaxed print:text-neutral-700">
                    {h.tagline}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right text-xs font-mono text-[#74777C]">
                  {h.status}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-10 border-t border-white/10 print:border-black/20">
          <h2 className="text-xs font-mono text-[#74777C] mb-6 print:text-neutral-600">
            Verified Achievements Ledger
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((a) => (
              <div key={a.index} className="border-t border-white/10 pt-4 print:border-black/20">
                <p className="text-[11px] font-mono text-[#74777C]">{a.category} · {a.status}</p>
                <p className="mt-1.5 text-sm font-medium text-[#F3F3F1] print:text-black">{a.title}</p>
                <p className="mt-1.5 text-xs text-[#A4A6AA] leading-relaxed print:text-neutral-700">{a.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-[#74777C] print:text-neutral-600">
            Note: Personal financial-market study interests are excluded from employment history and framed strictly as independent research.
          </p>
        </section>
      </div>
    </main>
  );
}
