import { createContext, createElement, useContext, useEffect, useState, type ReactNode } from 'react';

export type SupportedLocale = 'en' | 'te';

export interface TranslationDictionary {
  localeLabel: string;
  skipToMain: string;
  backToPortfolio: string;
  ecosystemLabel: string;
  privacyNoticeShort: string;
  nav: {
    home: string;
    about: string;
    projects: string;
    hackathons: string;
    markets: string;
    contact: string;
    experience: string;
    ventures: string;
    interests: string;
    journal: string;
    getInTouch: string;
  };
  dock: {
    commands: string;
    askEswar: string;
    profile: string;
    soundOn: string;
    soundOff: string;
  };
  headings: {
    testimonials: string;
    metrics: string;
    changelog: string;
    connectCard: string;
    professionalProfile: string;
  };
}

// Centralized English + Telugu UI translations.
// Technical names (QuantPulse, TypeScript, FastAPI, RAG, CRDT) stay intentionally consistent.
// User-submitted articles and technical notes are never auto-translated without review.
const dictionaries: Record<SupportedLocale, TranslationDictionary> = {
  en: {
    localeLabel: 'EN',
    skipToMain: 'Skip to main content',
    backToPortfolio: 'Back to portfolio',
    ecosystemLabel: 'Digital Ecosystem',
    privacyNoticeShort: 'Consent-aware analytics · local-only private records',
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      hackathons: 'Hackathons',
      markets: 'Markets',
      contact: 'Contact',
      experience: 'Experience',
      ventures: 'Ventures',
      interests: 'Interests',
      journal: 'Journal',
      getInTouch: 'Get in touch'
    },
    dock: {
      commands: 'Commands',
      askEswar: 'Ask Eswar',
      profile: 'Profile',
      soundOn: 'Sound on',
      soundOff: 'Sound off'
    },
    headings: {
      testimonials: "Words from people I've built with.",
      metrics: 'Engineering in numbers.',
      changelog: 'The portfolio changelog.',
      connectCard: 'Connect with Eswar.',
      professionalProfile: 'EXPLORE MY PROFESSIONAL PROFILE.'
    }
  },
  te: {
    localeLabel: 'తె',
    skipToMain: 'ప్రధాన విషయానికి వెళ్లండి',
    backToPortfolio: 'పోర్ట్‌ఫోలియోకు తిరిగి వెళ్లండి',
    ecosystemLabel: 'డిజిటల్ ఎకోసిస్టమ్',
    privacyNoticeShort: 'సమ్మతి ఆధారిత అనలిటిక్స్ · ప్రైవేట్ రికార్డులు లోకల్ మాత్రమే',
    nav: {
      home: 'హోమ్',
      about: 'పరిచయం',
      projects: 'ప్రాజెక్టులు',
      hackathons: 'హ్యాకథాన్లు',
      markets: 'మార్కెట్లు',
      contact: 'సంప్రదించండి',
      experience: 'ప్రయాణం',
      ventures: 'వెంచర్స్',
      interests: 'ఆసక్తులు',
      journal: 'జర్నల్',
      getInTouch: 'సంప్రదించండి'
    },
    dock: {
      commands: 'కమాండ్లు',
      askEswar: 'ఈశ్వర్‌ను అడగండి',
      profile: 'ప్రొఫైల్',
      soundOn: 'సౌండ్ ఆన్',
      soundOff: 'సౌండ్ ఆఫ్'
    },
    headings: {
      testimonials: 'కలిసి పనిచేసిన వారి అభిప్రాయాలు.',
      metrics: 'సంఖ్యలలో ఇంజనీరింగ్.',
      changelog: 'పోర్ట్‌ఫోలియో మార్పుల లాగ్.',
      connectCard: 'ఈశ్వర్‌తో కనెక్ట్ అవ్వండి.',
      professionalProfile: 'వృత్తిపరమైన ప్రొఫైల్‌ను చూడండి.'
    }
  }
};

export const availableLocales: Array<{ code: SupportedLocale; label: string }> = [
  { code: 'en', label: 'English (EN)' },
  { code: 'te', label: 'తెలుగు (TE)' }
];

export function formatLocaleDate(dateInput: string | Date, locale: SupportedLocale): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) return String(dateInput);
  return new Intl.DateTimeFormat(locale === 'te' ? 'te-IN' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(date);
}

export function formatLocaleNumber(value: number, locale: SupportedLocale): string {
  return new Intl.NumberFormat(locale === 'te' ? 'te-IN' : 'en-US').format(value);
}

interface I18nContextValue {
  locale: SupportedLocale;
  setLocale: (next: SupportedLocale) => void;
  toggleLocale: () => void;
  t: TranslationDictionary;
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'en',
  setLocale: () => {},
  toggleLocale: () => {},
  t: dictionaries.en
});

const LOCALE_STORAGE_KEY = 'eswar_locale_v1';

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>(() => {
    if (typeof window === 'undefined') return 'en';
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return stored === 'te' ? 'te' : 'en';
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
      document.body.style.fontFamily =
        locale === 'te'
          ? "'Noto Sans Telugu', 'Plus Jakarta Sans', sans-serif"
          : '';
    }
  }, [locale]);

  const setLocale = (next: SupportedLocale) => {
    setLocaleState(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    }
  };

  const toggleLocale = () => setLocale(locale === 'en' ? 'te' : 'en');

  return createElement(
    I18nContext.Provider,
    { value: { locale, setLocale, toggleLocale, t: dictionaries[locale] } },
    children
  );
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
