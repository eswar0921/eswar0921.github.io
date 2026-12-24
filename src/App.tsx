import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/navigation/Header';
import CinematicIntro from './components/intro/CinematicIntro';
import CustomCursor from './components/ui/CustomCursor';
import CommandPalette from './components/ui/CommandPalette';
import AskEswarDrawer from './components/ui/AskEswarDrawer';
import UtilityDock from './components/ui/UtilityDock';
import ErrorBoundary from './components/ui/ErrorBoundary';
import { useAmbientAudio } from './hooks/useAmbientAudio';
import { useI18n } from './lib/i18n';
import { trackEvent } from './lib/analytics';
import { initWebVitalsObserver } from './lib/webVitals';
import HomePage from './pages/HomePage';

// Route-level code splitting for secondary and specialized pages
const ProjectCaseStudyPage = lazy(() => import('./pages/ProjectCaseStudyPage'));
const HackathonCaseStudyPage = lazy(() => import('./pages/HackathonCaseStudyPage'));
const RecruiterPage = lazy(() => import('./pages/RecruiterPage'));
const JournalPage = lazy(() => import('./pages/JournalPage'));
const JournalArticlePage = lazy(() => import('./pages/JournalArticlePage'));
const BrandKitPage = lazy(() => import('./pages/BrandKitPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const ArchivePage = lazy(() => import('./pages/ArchivePage'));
const OpportunitiesPage = lazy(() => import('./pages/OpportunitiesPage'));
const DecisionsPage = lazy(() => import('./pages/DecisionsPage'));
const LibraryPage = lazy(() => import('./pages/LibraryPage'));
const PipelinePage = lazy(() => import('./pages/PipelinePage'));
const TalksPage = lazy(() => import('./pages/TalksPage'));
const BuildInPublicPage = lazy(() => import('./pages/BuildInPublicPage'));
const InsightsPage = lazy(() => import('./pages/InsightsPage'));
const PrivacyCenterPage = lazy(() => import('./pages/PrivacyCenterPage'));
const ChangelogPage = lazy(() => import('./pages/ChangelogPage'));
const ConnectCardPage = lazy(() => import('./pages/ConnectCardPage'));
const VaultPage = lazy(() => import('./pages/VaultPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen bg-[#08090A] text-[#74777C] flex items-center justify-center font-mono text-xs tracking-[0.2em] uppercase"
    >
      Loading view...
    </div>
  );
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const { enabled: audioEnabled, toggle: toggleAudio } = useAmbientAudio();
  const { t } = useI18n();

  useEffect(() => {
    initWebVitalsObserver();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setAskOpen(false);
        setPaletteOpen((prev) => {
          const next = !prev;
          if (next) trackEvent('command_palette_open', { source: 'shortcut' });
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openPalette = () => {
    setAskOpen(false);
    setPaletteOpen(true);
    trackEvent('command_palette_open', { source: 'dock' });
  };

  const openAskEswar = () => {
    setPaletteOpen(false);
    setAskOpen(true);
  };

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <div className="min-h-screen bg-[#08090A] text-[#F3F3F1] relative">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:px-4 focus:py-2 focus:bg-[#F3F3F1] focus:text-[#08090A] focus:text-sm focus:font-medium"
          >
            {t.skipToMain}
          </a>
          <CinematicIntro />
          <CustomCursor />
          <Header />
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
              <Route path="/hackathons/:slug" element={<HackathonCaseStudyPage />} />
              <Route path="/recruiter" element={<RecruiterPage />} />
              <Route path="/journal" element={<JournalPage />} />
              <Route path="/journal/:slug" element={<JournalArticlePage />} />
              <Route path="/brand-kit" element={<BrandKitPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/archive" element={<ArchivePage />} />
              <Route path="/opportunities" element={<OpportunitiesPage />} />
              <Route path="/decisions" element={<DecisionsPage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/pipeline" element={<PipelinePage />} />
              <Route path="/talks" element={<TalksPage />} />
              <Route path="/updates" element={<BuildInPublicPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/privacy" element={<PrivacyCenterPage />} />
              <Route path="/changelog" element={<ChangelogPage />} />
              <Route path="/card" element={<ConnectCardPage />} />
              <Route path="/vault" element={<VaultPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
          <div className="print:hidden">
            <UtilityDock
              onOpenPalette={openPalette}
              onOpenAskEswar={openAskEswar}
              audioEnabled={audioEnabled}
              onToggleAudio={toggleAudio}
            />
          </div>
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onOpenAskEswar={openAskEswar}
            audioEnabled={audioEnabled}
            onToggleAudio={toggleAudio}
          />
          <AskEswarDrawer open={askOpen} onClose={() => setAskOpen(false)} />
        </div>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
