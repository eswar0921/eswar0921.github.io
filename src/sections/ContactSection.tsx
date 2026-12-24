import { Suspense, lazy, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { personal } from '../config/personal';
import { socialLinks } from '../config/social-links';
import { contactCategories, contactSchema, type ContactCategory } from '../lib/validation';
import { downloadResumeSummary } from '../lib/resume';
import { trackEvent } from '../lib/analytics';
import Reveal from '../components/ui/Reveal';

const AmbientHorizon = lazy(() => import('../three/AmbientHorizon'));

type SubmitState = 'idle' | 'submitting' | 'sent' | 'mailto_ready' | 'error';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<ContactCategory>('General Contact');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot anti-spam field
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [mailtoHref, setMailtoHref] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setStatusMessage('');

    const parsed = contactSchema.safeParse({
      name,
      email,
      category,
      subject,
      message,
      website
    });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const field = String(issue.path[0] || '');
        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      });
      setErrors(nextErrors);
      return;
    }

    const valid = parsed.data;
    const composedMailto = `mailto:${encodeURIComponent(
      personal.email
    )}?subject=${encodeURIComponent(`[${valid.category}] ${valid.subject}`)}&body=${encodeURIComponent(
      `Name: ${valid.name}\nEmail: ${valid.email}\nCategory: ${valid.category}\n\n${valid.message}`
    )}`;
    setMailtoHref(composedMailto);

    try {
      setSubmitState('submitting');
      const targetEndpoint = socialLinks.contactEndpoint || '/api/contact';
      const res = await fetch(targetEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(valid)
      });

      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        mode?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok) {
        if (payload.fieldErrors) setErrors(payload.fieldErrors);
        throw new Error(payload.error || 'Submission could not be confirmed.');
      }

      if (payload.mode === 'endpoint' || payload.mode === 'accepted_noop') {
        setSubmitState('sent');
        trackEvent('contact_submit', { mode: 'endpoint', category: valid.category });
        setStatusMessage(
          payload.message || 'Your message was confirmed received by the configured mail relay.'
        );
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setWebsite('');
        return;
      }

      setSubmitState('mailto_ready');
      trackEvent('contact_submit', { mode: 'mailto_fallback', category: valid.category });
      setStatusMessage(
        payload.message ||
          'No remote mail relay is configured on this deployment yet. Your draft passed validation — open the prepared email draft below.'
      );
    } catch (err) {
      setSubmitState('error');
      setStatusMessage(
        err instanceof Error
          ? `${err.message} You can still send the validated draft via your email client below.`
          : 'Delivery could not be confirmed automatically. Send the draft via your email client below.'
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#08090A] hairline-top pt-24 md:pt-36"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[440px] z-0 opacity-85">
        <Suspense fallback={null}>
          <AmbientHorizon className="w-full h-full" />
        </Suspense>
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 pb-24">
          <Reveal className="lg:col-span-5">
            <p className="text-xs text-[#74777C] mb-5">Collaboration &amp; Opportunities</p>
            <h2
              id="contact-heading"
              className="text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
            >
              Let&rsquo;s build something meaningful.
            </h2>
            <p className="mt-5 font-editorial italic text-2xl text-[#A4A6AA] leading-snug">
              {personal.contactSubcopy}
            </p>

            <div className="mt-12 space-y-5 border-t border-white/10 pt-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#74777C]">Email</p>
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-sm text-[#F3F3F1] hover:opacity-80 transition-opacity mt-1 inline-block"
                  >
                    {personal.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors cursor-pointer px-3 py-2 border border-white/10"
                >
                  {copied ? (
                    <>
                      <Check size={13} strokeWidth={1.6} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3">
                <a
                  href={socialLinks.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('linkedin_click', { source: 'contact' })}
                  className="inline-flex items-center gap-1.5 text-sm text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors nav-underline"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href={socialLinks.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('github_click', { source: 'contact' })}
                  className="inline-flex items-center gap-1.5 text-sm text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors nav-underline"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    downloadResumeSummary();
                    trackEvent('resume_download', { source: 'contact' });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm text-[#F3F3F1] hover:opacity-80 transition-opacity nav-underline cursor-pointer"
                >
                  <Download size={14} strokeWidth={1.5} aria-hidden="true" />
                  <span>Resume</span>
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 bg-[#101113] border border-white/10 p-6 md:p-10"
            >
              {/* Hidden anti-spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave blank</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="block text-xs text-[#A4A6AA] mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    placeholder="Your name"
                    className="w-full bg-[#151618] border border-white/12 px-4 py-3 text-sm text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-[#F3F3F1]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs text-[#A4A6AA] mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="w-full bg-[#151618] border border-white/12 px-4 py-3 text-sm text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-[#F3F3F1]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-category" className="block text-xs text-[#A4A6AA] mb-2">
                    Inquiry category
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ContactCategory)}
                    className="w-full bg-[#151618] border border-white/12 px-4 py-3 text-sm text-[#F3F3F1] focus:border-[#F3F3F1] focus:outline-none transition-colors"
                  >
                    {contactCategories.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#151618]">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs text-[#A4A6AA] mb-2">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Brief topic"
                    className="w-full bg-[#151618] border border-white/12 px-4 py-3 text-sm text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none transition-colors"
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1.5 text-xs text-[#F3F3F1]">
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs text-[#A4A6AA] mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about what you are building, exploring, or hiring for."
                  className="w-full bg-[#151618] border border-white/12 px-4 py-3 text-sm text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none transition-colors resize-y"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-[#F3F3F1]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="px-6 py-3 text-sm font-medium text-[#08090A] bg-[#F3F3F1] hover:bg-white transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  {submitState === 'submitting' ? 'Validating...' : 'Send inquiry'}
                </button>
                <p className="text-xs text-[#74777C]">
                  Validated server-side · rate-limited with mailto fallback.
                </p>
              </div>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="border-t border-white/10 pt-5 text-sm text-[#A4A6AA]"
                >
                  <p>{statusMessage}</p>
                  {(submitState === 'mailto_ready' || submitState === 'error') && mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#F3F3F1] nav-underline"
                    >
                      <span>Open email draft</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </form>
          </Reveal>
        </div>

        {/* Full Portfolio Index */}
        <nav
          aria-label="Portfolio directory"
          className="border-t border-white/10 py-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#74777C]"
        >
          {[
            ['Home', '#home'],
            ['About', '#about'],
            ['Experience', '#experience'],
            ['Projects', '#projects'],
            ['Hackathons', '#hackathons'],
            ['Research', '#research'],
            ['Markets', '#markets'],
            ['Market Journal', '#market-journal'],
            ['Startup Research', '#startup-research'],
            ['Lab', '#lab'],
            ['Roadmap', '#roadmap'],
            ['Knowledge Graph', '#knowledge-graph']
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap"
            >
              {label}
            </a>
          ))}
          <Link to="/archive" className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap">
            Archive
          </Link>
          <Link to="/opportunities" className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap">
            Opportunities
          </Link>
          <Link to="/decisions" className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap">
            ADRs
          </Link>
          <Link to="/insights" className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap">
            Insights
          </Link>
          <Link to="/recruiter" className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap">
            Professional Profile
          </Link>
          <Link to="/journal" className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap">
            Journal
          </Link>
          <Link to="/brand-kit" className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap">
            Brand Kit
          </Link>
          <Link to="/card" className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap">
            Digital Card
          </Link>
          <Link to="/changelog" className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap">
            Changelog
          </Link>
          <Link to="/privacy" className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap">
            Privacy
          </Link>
          <Link to="/vault" className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap">
            Vault (Local)
          </Link>
          <Link to="/admin" className="hover:text-[#F3F3F1] transition-colors whitespace-nowrap">
            Local Studio
          </Link>
        </nav>

        <footer className="border-t border-white/[0.06] pt-8 pb-24 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#74777C]">
          <p className="text-sm font-semibold tracking-[0.2em] text-[#F3F3F1]">
            {personal.wordmark}
          </p>
          <p>{personal.footerLine}</p>
          <p className="tabular-nums">© {new Date().getFullYear()} {personal.name}</p>
        </footer>
      </div>
    </section>
  );
}
