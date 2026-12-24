import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode';
import { ArrowUpRight, Check, Copy, Download, Share2, UserPlus } from 'lucide-react';
import EcosystemPageShell from '../components/ui/EcosystemPageShell';
import { personal } from '../config/personal';
import { socialLinks } from '../config/social-links';
import { buildVCardString } from '../lib/vcard';
import { downloadResumeSummary } from '../lib/resume';
import { useI18n } from '../lib/i18n';

export default function ConnectCardPage() {
  const { t } = useI18n();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedField, setCopiedField] = useState<'email' | 'url' | 'share' | null>(null);
  const [shareNote, setShareNote] = useState('');

  const siteUrl = useMemo(() => {
    if (typeof window === 'undefined') return 'https://eswar.dev';
    return window.location.origin;
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Digital Business Card — ESWAR';

    let active = true;
    QRCode.toDataURL(siteUrl, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 260,
      color: {
        dark: '#08090A',
        light: '#F3F3F1'
      }
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [siteUrl]);

  const handleDownloadVCard = () => {
    const vcf = buildVCardString({
      fullName: personal.name,
      roleTitle: 'Software Engineer · AI/ML Builder',
      email: personal.email,
      websiteUrl: siteUrl,
      note: personal.brandStatement,
      linkedinUrl: socialLinks.linkedinUrl,
      githubUrl: socialLinks.githubUrl
    });
    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ESWAR-Contact.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopy = async (text: string, field: 'email' | 'url') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleShare = async () => {
    setShareNote('');
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${personal.wordmark} — ${personal.tagline}`,
          text: personal.brandStatement,
          url: siteUrl
        });
        return;
      } catch {
        // User cancelled or share unavailable; fall back to copying link
      }
    }
    try {
      await navigator.clipboard.writeText(siteUrl);
      setCopiedField('share');
      setShareNote('Portfolio link copied to clipboard.');
      window.setTimeout(() => {
        setCopiedField(null);
        setShareNote('');
      }, 2400);
    } catch {
      setShareNote('Copy the address directly from your browser bar.');
    }
  };

  return (
    <EcosystemPageShell
      kicker="Digital Business Card"
      title={t.headings.connectCard}
      description="Minimal monochrome contact card with an offline-generated QR code and downloadable vCard (.vcf) for quick saving on any phone or desktop."
    >
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Card surface */}
        <section
          aria-label="Contact card"
          className="lg:col-span-8 border border-white/15 bg-[#101113] p-8 md:p-12 flex flex-col justify-between gap-12"
        >
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#74777C]">
                {personal.wordmark}
              </p>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl font-normal tracking-tight text-[#F3F3F1]">
                {personal.name}
              </h2>
              <p className="mt-2 text-sm text-[#A4A6AA]">
                Computer Science Engineer · Software &amp; AI/ML Builder
              </p>
            </div>

            <div className="w-12 h-12 border border-white/20 flex items-center justify-center font-mono text-sm text-[#F3F3F1] shrink-0">
              E
            </div>
          </div>

          <p className="font-editorial italic text-2xl text-[#A4A6AA] max-w-xl">
            {personal.brandStatement}
          </p>

          <div className="border-t border-white/10 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#74777C]">
                Direct Email
              </p>
              <a
                href={`mailto:${personal.email}`}
                className="mt-1 inline-block text-[#F3F3F1] hover:opacity-80 transition-opacity"
              >
                {personal.email}
              </a>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#74777C]">
                Portfolio
              </p>
              <p className="mt-1 text-[#F3F3F1] break-all">{siteUrl}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#74777C]">
                Profiles
              </p>
              <div className="mt-1 flex items-center gap-4 text-[#A4A6AA]">
                <a
                  href={socialLinks.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#F3F3F1]"
                >
                  GitHub
                  <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href={socialLinks.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#F3F3F1]"
                >
                  LinkedIn
                  <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#74777C]">
                Availability
              </p>
              <p className="mt-1 text-[#A4A6AA]">{personal.location}</p>
            </div>
          </div>
        </section>

        {/* QR & Actions */}
        <aside className="lg:col-span-4 border border-white/10 bg-[#0C0D0F] p-6 space-y-6">
          <div className="flex flex-col items-center text-center gap-3 pb-6 border-b border-white/10">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code linking to ${siteUrl}`}
                width={200}
                height={200}
                className="w-[200px] h-[200px] border border-white/15 bg-[#F3F3F1]"
              />
            ) : (
              <div className="w-[200px] h-[200px] border border-white/10 bg-[#151618] flex items-center justify-center text-xs font-mono text-[#74777C]">
                Generating QR...
              </div>
            )}
            <p className="font-mono text-[11px] text-[#74777C]">
              Generated offline in your browser
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleDownloadVCard}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#F3F3F1] text-[#08090A] font-mono text-xs uppercase tracking-[0.14em] hover:bg-white transition-colors cursor-pointer"
            >
              <UserPlus size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Download vCard (.vcf)</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-white/15 text-[#F3F3F1] font-mono text-xs uppercase tracking-[0.14em] hover:border-white/40 transition-colors cursor-pointer"
            >
              {copiedField === 'share' ? (
                <Check size={14} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Share2 size={14} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{copiedField === 'share' ? 'Link copied' : 'Share card'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleCopy(personal.email, 'email')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-white/12 text-[#A4A6AA] hover:text-[#F3F3F1] hover:border-white/30 font-mono text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              {copiedField === 'email' ? (
                <Check size={14} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Copy size={14} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{copiedField === 'email' ? 'Email copied' : 'Copy email'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleCopy(siteUrl, 'url')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-white/12 text-[#A4A6AA] hover:text-[#F3F3F1] hover:border-white/30 font-mono text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              {copiedField === 'url' ? (
                <Check size={14} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Copy size={14} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{copiedField === 'url' ? 'Website copied' : 'Copy website URL'}</span>
            </button>

            <button
              type="button"
              onClick={downloadResumeSummary}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-white/12 text-[#A4A6AA] hover:text-[#F3F3F1] hover:border-white/30 font-mono text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              <Download size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Download summary</span>
            </button>
          </div>

          {shareNote && (
            <p role="status" className="text-xs font-mono text-[#A4A6AA] text-center">
              {shareNote}
            </p>
          )}

          <p className="pt-2 text-xs text-[#74777C] text-center">
            Looking for role-specific views?{' '}
            <Link to="/recruiter" className="text-[#F3F3F1] border-b border-white/25">
              Open Profile
            </Link>
          </p>
        </aside>
      </div>
    </EcosystemPageShell>
  );
}
