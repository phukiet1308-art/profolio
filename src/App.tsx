import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CvModal } from './components/CvModal';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';
import { Language, ProjectItem } from './data/portfolioData';

export default function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('lpa-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF8F2] text-[#111318] dark:bg-[#0D0F14] dark:text-[#F4F3EE] transition-colors duration-200">
      <Navbar lang={lang} onOpenCv={() => setCvModalOpen(true)} />

      <main>
        <HeroSection
          lang={lang}
          onToggleLang={setLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />
        <ProjectsSection lang={lang} onSelectProject={setSelectedProject} />
        <SkillsSection lang={lang} />
        <TimelineSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />

      <CvModal
        isOpen={cvModalOpen}
        lang={lang}
        onClose={() => setCvModalOpen(false)}
      />
    </div>
  );
}
