import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import FluidCursor from './components/FluidCursor';
import ThemeCord from './components/ThemeCord';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import EducationExperience from './sections/EducationExperience';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import { PROFILE } from './data/profile';

const THEME_STORAGE_KEY = 'minha-portfolio-theme';

function getInitialTheme() {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // ignore storage errors
  }
  if (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#111317' : '#F7F6F2');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleDownloadCv = useCallback(() => {
    const link = document.createElement('a');
    link.href = PROFILE.cv.path;
    link.download = 'Minha-TV-CV.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="page-glow" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <FluidCursor />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <ThemeCord theme={theme} onToggle={toggleTheme} />

      <main id="main-content">
        <Hero onDownloadCv={handleDownloadCv} />
        <About onDownloadCv={handleDownloadCv} />
        <Skills />
        <Projects />
        <EducationExperience />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
