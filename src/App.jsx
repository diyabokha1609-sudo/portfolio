import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Journey from './components/Journey';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import { NAV_LINKS } from './data/portfolio';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  // Track active nav section while scrolling
  useEffect(() => {
    const ids = ['home', ...NAV_LINKS.map((l) => l.id)];
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === 'home' ? '' : id);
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#030306] text-[#F4F5FA]">
        {/* Luxury cinema grain texture overlay */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* Desktop-only glowing custom cursor */}
        <CustomCursor />

        {/* Cinematic intro preloader */}
        <Preloader onComplete={handlePreloaderComplete} />

        {/* Accessible skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-purple-600 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <Hero ready={preloaderDone} />
          <About />
          <Skills />
          <Journey />
          <Projects />
          <Contact />
        </main>

        <Footer />

        {/* Floating scroll-progress back-to-top button */}
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
