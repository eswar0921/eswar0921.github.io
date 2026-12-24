// Consent-aware, zero-PII event analytics dispatcher.
// Respects explicit user consent (localStorage) and browser Do Not Track before firing any event.
// Never collects IP/cookies/personal data and never displays fabricated visitor counts.

export type AnalyticsEventName =
  | 'project_visit'
  | 'github_click'
  | 'linkedin_click'
  | 'resume_download'
  | 'contact_click'
  | 'contact_submit'
  | 'nav_click'
  | 'command_palette_open'
  | 'recruiter_view'
  | 'journal_visit'
  | 'ask_eswar_query'
  | 'ambient_audio_toggle';

export type AnalyticsConsent = 'granted' | 'denied';

const CONSENT_KEY = 'eswar_analytics_consent_v1';
const ENDPOINT = (import.meta.env.VITE_ANALYTICS_ENDPOINT as string | undefined)?.trim() || '';

export function getAnalyticsConsent(): AnalyticsConsent {
  if (typeof window === 'undefined') return 'denied';
  try {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === 'granted' || saved === 'denied') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'denied';
}

export function setAnalyticsConsent(consent: AnalyticsConsent): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_KEY, consent);
    window.dispatchEvent(new CustomEvent('eswar-privacy-updated'));
  } catch {
    // Ignore
  }
}

interface PlausibleWindow extends Window {
  plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
  umami?: { track: (event: string, data?: Record<string, string>) => void };
}

export function trackEvent(
  name: AnalyticsEventName,
  props?: Record<string, string>
): void {
  if (typeof window === 'undefined') return;

  // Respect Do Not Track and explicit opt-in consent
  const dnt =
    navigator.doNotTrack === '1' ||
    (window as Window & { doNotTrack?: string }).doNotTrack === '1';
  if (dnt || getAnalyticsConsent() !== 'granted') return;

  const w = window as PlausibleWindow;
  if (typeof w.plausible === 'function') {
    w.plausible(name, props ? { props } : undefined);
  }
  if (w.umami && typeof w.umami.track === 'function') {
    w.umami.track(name, props);
  }

  if (ENDPOINT && typeof navigator.sendBeacon === 'function') {
    try {
      const payload = JSON.stringify({
        event: name,
        props: props || {},
        path: window.location.pathname,
        ts: Date.now()
      });
      navigator.sendBeacon(ENDPOINT, new Blob([payload], { type: 'application/json' }));
    } catch {
      // Fail silently — analytics must never interrupt UX
    }
  }
}
