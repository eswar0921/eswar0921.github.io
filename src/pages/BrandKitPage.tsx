import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Copy, Download } from 'lucide-react';
import { personal } from '../config/personal';
import EswarLogo from '../components/brand/EswarLogo';

const SHORT_BIO =
  'Eswar is a Computer Science & Engineering builder focused on software architecture, applied AI/ML systems, full-stack & data platforms, hackathon prototyping, financial market research (Forex, Indian equities, and crypto), and aspiring entrepreneurship.';

export default function BrandKitPage() {
  const [copiedBio, setCopiedBio] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Brand & Media Kit — ESWAR';
  }, []);

  const downloadBio = () => {
    const content = [
      'ESWAR — Personal Brand & Bio Summary',
      'Tagline: Building ideas into intelligent systems.',
      `Email: ${personal.email}`,
      '',
      SHORT_BIO,
      '',
      'Identity Palette (Monochrome Neutral System):',
      '- Void Obsidian: #08090A',
      '- Deep Slate: #101113',
      '- Graphite Elevated: #151618',
      '- Primary Ink: #F3F3F1',
      '- Secondary Ink: #A4A6AA',
      '- Muted Ink: #74777C',
      '',
      'Typography:',
      '- Display & Body: Plus Jakarta Sans',
      '- Editorial Accent: Cormorant Garamond',
      '- Technical Metadata: IBM Plex Mono'
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'eswar-brand-bio.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyBio = async () => {
    try {
      await navigator.clipboard.writeText(SHORT_BIO);
      setCopiedBio(true);
      window.setTimeout(() => setCopiedBio(false), 2000);
    } catch {
      setCopiedBio(false);
    }
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#08090A] pt-28 md:pt-36 pb-28">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors"
        >
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <header className="mt-10 pb-12 border-b border-white/10">
          <p className="text-xs text-[#74777C] mb-4">Personal Brand &amp; Media Kit</p>
          <h1 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F3F3F1]">
            Restrained visual identity.
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#A4A6AA]">
            Canonical wordmark, monogram, palette, typography, social preview image, and concise
            bio notes designed to remain consistent across GitHub, LinkedIn, resumes, and talks.
          </p>
        </header>

        {/* Monogram & Wordmark */}
        <section className="py-14 border-b border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#101113] border border-white/10 p-10 flex flex-col items-start justify-between min-h-[220px]">
            <p className="text-[11px] font-mono text-[#74777C]">Geometric Monogram</p>
            <div className="py-6 flex items-center gap-6">
              <EswarLogo size={56} />
              <span className="text-xs font-mono text-[#74777C]">
                Public favicon · /favicon.svg
              </span>
            </div>
          </div>

          <div className="bg-[#101113] border border-white/10 p-10 flex flex-col items-start justify-between min-h-[220px]">
            <p className="text-[11px] font-mono text-[#74777C]">Canonical Wordmark</p>
            <p className="text-4xl font-semibold tracking-[0.22em] text-[#F3F3F1]">
              {personal.wordmark}
            </p>
          </div>
        </section>

        {/* Palette & Social Preview */}
        <section className="py-14 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-[#74777C] mb-5">Monochrome Palette</p>
            <div className="space-y-3">
              {[
                ['#08090A', 'Primary Obsidian'],
                ['#101113', 'Deep Surface'],
                ['#151618', 'Elevated Graphite'],
                ['#F3F3F1', 'Primary Ink'],
                ['#A4A6AA', 'Secondary Ink'],
                ['#74777C', 'Muted Metadata']
              ].map(([hex, label]) => (
                <div key={hex} className="flex items-center gap-4 border-b border-white/[0.06] pb-3">
                  <span
                    className="w-8 h-8 border border-white/15 shrink-0"
                    style={{ backgroundColor: hex }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#F3F3F1]">{label}</p>
                    <p className="text-[11px] font-mono text-[#74777C]">{hex}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#74777C] mb-5">
              Social Preview / OpenGraph Asset
            </p>
            <div className="border border-white/10 overflow-hidden bg-[#101113]">
              <img
                src="/src/assets/images/eswar_sculpture_hero_1798145247403.jpg"
                alt="Minimal dark monochrome titanium sculpture used as ESWAR social share preview"
                className="w-full aspect-[16/9] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="mt-3 text-xs text-[#74777C]">
              Zero loud gradients or neon effects — keeps social share cards aligned with the site.
            </p>
          </div>
        </section>

        {/* Downloadable Bio & Consistency Guidance */}
        <section className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#74777C] mb-4">Short Biography</p>
            <p className="text-base leading-[1.75] text-[#F3F3F1]/90">{SHORT_BIO}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={copyBio}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs border border-white/15 text-[#F3F3F1] hover:border-white/40 cursor-pointer"
              >
                {copiedBio ? <Check size={13} strokeWidth={1.6} /> : <Copy size={13} strokeWidth={1.5} />}
                <span>{copiedBio ? 'Copied bio' : 'Copy bio'}</span>
              </button>
              <button
                type="button"
                onClick={downloadBio}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#08090A] bg-[#F3F3F1] hover:bg-white cursor-pointer"
              >
                <Download size={13} strokeWidth={1.5} />
                <span>Download bio &amp; specs</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-[#74777C] mb-4">
              Cross-Platform Alignment
            </p>
            <ul className="space-y-3 text-xs leading-[1.7] text-[#A4A6AA]">
              <li>— <strong className="text-[#F3F3F1] font-medium">GitHub:</strong> Mirror the exact tagline and pin only active, documented repositories.</li>
              <li>— <strong className="text-[#F3F3F1] font-medium">LinkedIn:</strong> Lead with software engineering &amp; AI systems; list hackathons accurately without claiming prizes.</li>
              <li>— <strong className="text-[#F3F3F1] font-medium">Resume:</strong> Keep monochrome ATS-friendly layout aligned with /recruiter.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
