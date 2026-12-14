import { useEffect, useState } from 'react';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { EducationSection } from './components/EducationSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { ProjectLab } from './components/ProjectLab';
import { ExperienceSection } from './components/ExperienceSection';
import { CodingActivitySection } from './components/CodingActivitySection';
import { EventsSection } from './components/EventsSection';
import { ContactModal, ResumeModal } from './components/Modals';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('ranjeet-portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'dark';
  });

  const [activeModal, setActiveModal] = useState<'resume' | 'contact' | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('ranjeet-portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="workspace-canvas">
      <TopBar theme={theme} onToggleTheme={toggleTheme} />
      <main className="workspace-main">
        <HeroSection
          onOpenResume={() => setActiveModal('resume')}
          onOpenContact={() => setActiveModal('contact')}
        />
        <EducationSection />
        <FeaturedProjectsSection />
        <ProjectLab />
        <ExperienceSection />
        <CodingActivitySection />
        <EventsSection />
      </main>
      {activeModal === 'contact' && <ContactModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'resume' && <ResumeModal onClose={() => setActiveModal(null)} />}
    </div>
  );
}
