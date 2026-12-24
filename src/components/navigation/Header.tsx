import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { personal } from '../../config/personal';
import { useActiveSection } from '../../hooks/useActiveSection';
import { trackEvent } from '../../lib/analytics';
import { useI18n } from '../../lib/i18n';
import EswarLogo from '../brand/EswarLogo';

const SECTION_IDS = [
  'home',
  'about',
  'identity',
  'experience',
  'expertise',
  'projects',
  'hackathons',
  'markets',
  'ventures',
  'interests',
  'journal',
  'contact'
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(SECTION_IDS);
  const { locale, toggleLocale, t } = useI18n();

  const NAV_ITEMS = [
    { id: 'about', label: t.nav.about, route: null as string | null },
    { id: 'projects', label: t.nav.projects, route: null as string | null },
    { id: 'hackathons', label: t.nav.hackathons, route: null as string | null },
    { id: 'markets', label: t.nav.markets, route: null as string | null },
    { id: 'contact', label: t.nav.contact, route: null as string | null }
  ];

  const MOBILE_NAV_ITEMS = [
    { id: 'home', label: t.nav.home, route: null as string | null },
    { id: 'about', label: t.nav.about, route: null as string | null },
    { id: 'experience', label: t.nav.experience, route: null as string | null },
    { id: 'projects', label: t.nav.projects, route: null as string | null },
    { id: 'hackathons', label: t.nav.hackathons, route: null as string | null },
    { id: 'markets', label: t.nav.markets, route: null as string | null },
    { id: 'ventures', label: t.nav.ventures, route: null as string | null },
    { id: 'interests', label: t.nav.interests, route: null as string | null },
    { id: 'journal', label: t.nav.journal, route: '/journal' as string | null },
    { id: 'contact', label: t.nav.contact, route: null as string | null }
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (item: { id: string; route: string | null }) => {
    setMobileOpen(false);
    trackEvent('nav_click', { target: item.id });
    if (item.route) {
      navigate(item.route);
      return;
    }
    if (!isHome) {
      navigate(`/#${item.id}`);
      return;
    }
    const el = document.getElementById(item.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    trackEvent('nav_click', { target: id });
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 print:hidden ${
        scrolled || mobileOpen || !isHome
          ? 'bg-[#08090A]/92 border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark + minimal monogram */}
        <Link
          to="/"
          onClick={() => {
            if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[0.22em] text-[#F3F3F1] whitespace-nowrap shrink-0"
        >
          <EswarLogo size={18} />
          <span>{personal.wordmark}</span>
        </Link>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#A4A6AA]"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.route
              ? location.pathname.startsWith(item.route)
              : isHome && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                data-active={active}
                className={`nav-underline cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-[#F3F3F1]' : 'hover:text-[#F3F3F1]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-[13px] font-medium text-[#08090A] bg-[#F3F3F1] hover:bg-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.nav.getInTouch}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F3F3F1] cursor-pointer"
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#08090A] border-b border-white/10 px-6 pb-6 pt-2"
        >
          <div className="flex flex-col divide-y divide-white/[0.06] max-h-[60vh] overflow-y-auto">
            {MOBILE_NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className="py-3 text-left text-sm text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={toggleLocale}
              className="px-4 py-3 text-xs font-mono border border-white/15 text-[#F3F3F1] cursor-pointer"
            >
              {locale === 'en' ? 'Switch: తెలుగు' : 'Switch: English'}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="flex-1 py-3 text-sm font-medium text-[#08090A] bg-[#F3F3F1] cursor-pointer"
            >
              {t.nav.getInTouch}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
