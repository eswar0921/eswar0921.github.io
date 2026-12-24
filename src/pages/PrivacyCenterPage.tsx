import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  getAnalyticsConsent,
  setAnalyticsConsent,
  type AnalyticsConsent
} from '../lib/analytics';
import { clearLocalOverrides, loadLocalOverrides } from '../lib/localCmsStore';
import EcosystemPageShell from '../components/ui/EcosystemPageShell';

export default function PrivacyCenterPage() {
  const [consent, setConsent] = useState<AnalyticsConsent>(() => getAnalyticsConsent());
  const [notice, setNotice] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Privacy & Security Center — ESWAR';
    const sync = () => setConsent(getAnalyticsConsent());
    window.addEventListener('eswar-privacy-updated', sync);
    return () => window.removeEventListener('eswar-privacy-updated', sync);
  }, []);

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(''), 2800);
  };

  const handleConsentToggle = (next: AnalyticsConsent) => {
    setAnalyticsConsent(next);
    setConsent(next);
    flash(
      next === 'granted'
        ? 'Consent-aware zero-PII event telemetry enabled.'
        : 'Analytics disabled. No telemetry events will be sent.'
    );
  };

  const exportLocalData = () => {
    const payload = loadLocalOverrides();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `eswar-local-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash('Exported all browser-local data as JSON.');
  };

  const wipeLocalData = () => {
    clearLocalOverrides();
    setAnalyticsConsent('denied');
    setConsent('denied');
    flash('Cleared local studio records and reset analytics preference to denied.');
  };

  return (
    <EcosystemPageShell
      kicker="Privacy & Security Center"
      title="Transparent by design."
      description="Clear explanation of what data stays local in your browser, how API keys and contact submissions are protected, and live controls over consent-aware analytics."
    >
      {notice && (
        <p
          role="status"
          className="mt-6 p-3.5 bg-[#101113] border border-white/15 text-xs font-mono text-[#F3F3F1]"
        >
          {notice}
        </p>
      )}

      {/* Live Consent Control */}
      <section className="py-10 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F3F3F1] mb-2">
            <ShieldCheck size={14} strokeWidth={1.6} aria-hidden="true" />
            <span>Consent-Aware Analytics</span>
          </div>
          <p className="text-sm text-[#A4A6AA] leading-[1.7]">
            Disabled by default. Respects browser Do Not Track headers and never collects IP
            addresses, cookies, or personal identifiers.
          </p>
        </div>
        <div className="lg:col-span-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => handleConsentToggle('denied')}
            aria-pressed={consent === 'denied'}
            className={`px-5 py-2.5 text-xs cursor-pointer transition-colors ${
              consent === 'denied'
                ? 'bg-[#F3F3F1] text-[#08090A] font-medium'
                : 'border border-white/15 text-[#A4A6AA] hover:text-[#F3F3F1]'
            }`}
          >
            Analytics Off (Default)
          </button>
          <button
            type="button"
            onClick={() => handleConsentToggle('granted')}
            aria-pressed={consent === 'granted'}
            className={`px-5 py-2.5 text-xs cursor-pointer transition-colors ${
              consent === 'granted'
                ? 'bg-[#F3F3F1] text-[#08090A] font-medium'
                : 'border border-white/15 text-[#A4A6AA] hover:text-[#F3F3F1]'
            }`}
          >
            Allow Zero-PII Events
          </button>
        </div>
      </section>

      {/* Architecture Transparency Grid */}
      <section className="py-12 border-b border-white/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <div>
          <h2 className="text-sm font-medium text-[#F3F3F1] mb-2">
            Private Records &amp; Local Storage
          </h2>
          <p className="text-xs leading-[1.75] text-[#A4A6AA]">
            Cloud database setup was declined, so private journal drafts, archive items,
            opportunity radar entries, and startup worksheets reside strictly in your browser&rsquo;s{' '}
            <code className="font-mono text-[#F3F3F1]">localStorage</code>. They are never
            uploaded to third-party servers.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium text-[#F3F3F1] mb-2">
            Secure Contact Handling
          </h2>
          <p className="text-xs leading-[1.75] text-[#A4A6AA]">
            Submissions to <code className="font-mono text-[#F3F3F1]">/api/contact</code> are
            validated with Zod, guarded by a hidden anti-spam honeypot, and rate-limited per IP.
            When no webhook relay is set, you receive an honest <code className="font-mono text-[#F3F3F1]">mailto:</code> draft.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium text-[#F3F3F1] mb-2">
            API Key Protection
          </h2>
          <p className="text-xs leading-[1.75] text-[#A4A6AA]">
            <code className="font-mono text-[#F3F3F1]">GEMINI_API_KEY</code> is accessed
            exclusively on the Express server inside <code className="font-mono text-[#F3F3F1]">/api/ask-eswar</code>.
            No secret keys are bundled into client JavaScript.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium text-[#F3F3F1] mb-2">
            Safe Content Rendering
          </h2>
          <p className="text-xs leading-[1.75] text-[#A4A6AA]">
            The engineering journal parses Markdown into safe React JSX elements with zero raw HTML
            injection (<code className="font-mono text-[#F3F3F1]">dangerouslySetInnerHTML</code>).
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium text-[#F3F3F1] mb-2">
            External Requests
          </h2>
          <p className="text-xs leading-[1.75] text-[#A4A6AA]">
            When a GitHub username is configured, the browser requests public profile/repo data from{' '}
            <code className="font-mono text-[#F3F3F1]">api.github.com</code> and caches it in{' '}
            <code className="font-mono text-[#F3F3F1]">sessionStorage</code> for 15 minutes.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium text-[#F3F3F1] mb-2">
            Accessibility &amp; Language
          </h2>
          <p className="text-xs leading-[1.75] text-[#A4A6AA]">
            Built with keyboard-accessible navigation, skip links, reduced-motion fallbacks, and a
            language-ready i18n provider (<code className="font-mono text-[#F3F3F1]">src/lib/i18n.ts</code>).
          </p>
        </div>
      </section>

      {/* Data Controls */}
      <section className="py-10 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={exportLocalData}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer"
        >
          <Download size={14} strokeWidth={1.5} />
          <span>Export my local data (JSON)</span>
        </button>
        <button
          type="button"
          onClick={wipeLocalData}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs border border-white/20 text-[#F3F3F1] hover:border-white/45 cursor-pointer"
        >
          <RotateCcw size={13} strokeWidth={1.5} />
          <span>Clear local data &amp; reset consent</span>
        </button>
        <Link
          to="/admin"
          className="text-xs text-[#74777C] hover:text-[#F3F3F1] nav-underline ml-auto"
        >
          Open Local Studio
        </Link>
      </section>
    </EcosystemPageShell>
  );
}
