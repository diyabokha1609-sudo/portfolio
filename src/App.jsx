import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Interests from './components/Interests';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import { NAV_LINKS, RESUME_CONFIG } from './data/portfolio';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('diya-portfolio-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [activeSection, setActiveSection] = useState('home');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isCheckingResume, setIsCheckingResume] = useState(false);

  // Sync theme class with document root and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('diya-portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  // Highlight active navbar link during scroll
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -56% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  /**
   * Smart resume download: verifies a real PDF exists at RESUME_CONFIG.filePath
   * by checking Content-Type so SPA HTML fallbacks are never downloaded.
   */
  const handleDownloadResume = useCallback(async () => {
    setIsCheckingResume(true);
    try {
      const response = await fetch(RESUME_CONFIG.filePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = RESUME_CONFIG.filePath;
        link.download = RESUME_CONFIG.downloadFileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
      setIsResumeModalOpen(true);
    } catch {
      setIsResumeModalOpen(true);
    } finally {
      setIsCheckingResume(false);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F6FB] text-[#111118] transition-colors duration-300 dark:bg-[#07070B] dark:text-[#F4F3F8]">
        {/* Accessible skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-purple-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onDownloadResume={handleDownloadResume}
          activeSection={activeSection}
        />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Education />
          <Projects />
          <Interests />
          <Resume
            onDownloadResume={handleDownloadResume}
            isCheckingResume={isCheckingResume}
          />
          <Contact />
        </main>

        <Footer />

        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
