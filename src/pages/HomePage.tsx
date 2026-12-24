import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import IdentitySection from '../sections/IdentitySection';
import ExperienceSection from '../sections/ExperienceSection';
import ExpertiseSection from '../sections/ExpertiseSection';
import KnowledgeGraphSection from '../sections/KnowledgeGraphSection';
import ProjectsSection from '../sections/ProjectsSection';
import HackathonsSection from '../sections/HackathonsSection';
import CollaborationSection from '../sections/CollaborationSection';
import ResearchSection from '../sections/ResearchSection';
import MarketsSection from '../sections/MarketsSection';
import MarketJournalSection from '../sections/MarketJournalSection';
import VenturesSection from '../sections/VenturesSection';
import StartupResearchSection from '../sections/StartupResearchSection';
import LabSection from '../sections/LabSection';
import RoadmapSection from '../sections/RoadmapSection';
import FutureVisionSection from '../sections/FutureVisionSection';
import EcosystemIndexSection from '../sections/EcosystemIndexSection';
import InterestsSection from '../sections/InterestsSection';
import JournalPreviewSection from '../sections/JournalPreviewSection';
import AchievementsSection from '../sections/AchievementsSection';
import MetricsSection from '../sections/MetricsSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import GitHubSection from '../sections/GitHubSection';
import ContactSection from '../sections/ContactSection';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    document.title = 'ESWAR — A Study in Digital Craft';
    if (location.hash) {
      const id = location.hash.replace('#', '');
      window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }
  }, [location.hash]);

  return (
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <IdentitySection />
      <ExperienceSection />
      <ExpertiseSection />
      <KnowledgeGraphSection />
      <ProjectsSection />
      <HackathonsSection />
      <CollaborationSection />
      <ResearchSection />
      <MarketsSection />
      <MarketJournalSection />
      <VenturesSection />
      <StartupResearchSection />
      <LabSection />
      <RoadmapSection />
      <FutureVisionSection />
      <EcosystemIndexSection />
      <InterestsSection />
      <JournalPreviewSection />
      <AchievementsSection />
      <MetricsSection />
      <TestimonialsSection />
      <GitHubSection />
      <ContactSection />
    </main>
  );
}
