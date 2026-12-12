import { StrictMode, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import AboutSection from './components/AboutSection';
import { BackToTopButton } from './components/BackToTopButton';
import ContactSection from './components/ContactSection';
import CredentialsSection from './components/CredentialsSection';
import ExperienceSection from './components/ExperienceSection';
import Header from './components/Header';
import Hero from './components/Hero';
import LiveProjectsSection from './components/LiveProjectsSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import { profile } from './data/profile';
import { useLanguage } from './hooks/useLanguage';
import { useGsapMotion } from './hooks/useGsapMotion';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { translations } from './i18n/translations';
import './styles/index.css';

function App() {
  const { language, setLanguage } = useLanguage();
  const t = translations[language];
  const mainRef = useRef<HTMLElement>(null);
  useSmoothScroll();
  useGsapMotion(mainRef, language);

  return (
    <>
      <Header language={language} setLanguage={setLanguage} t={t} />

      <main id="top" ref={mainRef}>
        <Hero language={language} t={t} />
        <AboutSection t={t} />
        <SkillsSection t={t} />
        <ExperienceSection t={t} />
        <ProjectsSection language={language} t={t} />
        <LiveProjectsSection language={language} t={t} />
        <CredentialsSection t={t} />
        <ContactSection t={t} />
      </main>

      <footer className="site-footer">
        <span>{profile.name}</span>
        <span>{t.footer}</span>
      </footer>
      <BackToTopButton />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
