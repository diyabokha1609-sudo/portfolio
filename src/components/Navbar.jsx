import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolio';

export default function Navbar({ theme, onToggleTheme, onDownloadResume, activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-purple-500/15 bg-[#F7F6FB]/80 py-3 backdrop-blur-xl dark:border-purple-400/15 dark:bg-[#07070B]/80'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
          {/* DB Logo + Name */}
          <a
            href="#home"
            aria-label={`${PERSONAL_INFO.fullName} home`}
            className="group flex items-center gap-2.5"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-violet-700 font-display text-xs font-bold tracking-tight text-white shadow-[0_0_20px_-4px_rgba(147,51,234,0.65)] transition-transform duration-300 group-hover:scale-105">
              {PERSONAL_INFO.initials}
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-[#111118] dark:text-[#F4F3F8] sm:text-lg">
              {PERSONAL_INFO.shortName}
              <span className="text-purple-600 dark:text-purple-400">.</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-purple-700 dark:text-purple-300'
                      : 'text-neutral-600 hover:text-[#111118] dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-purple-500/25 bg-purple-500/10 dark:border-purple-400/30 dark:bg-purple-500/15"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-purple-500/20 bg-white/80 text-neutral-700 backdrop-blur-xs transition-all hover:border-purple-500/50 hover:text-purple-600 dark:border-purple-400/25 dark:bg-[#101018]/80 dark:text-purple-200 dark:hover:border-purple-400/60 dark:hover:text-white"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Sun className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Moon className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-purple-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_20px_-6px_rgba(147,51,234,0.65)] transition-all hover:-translate-y-0.5 hover:from-purple-500 hover:to-fuchsia-600 lg:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-purple-500/20 bg-white/80 text-neutral-800 backdrop-blur-xs transition-colors hover:border-purple-500/50 dark:border-purple-400/25 dark:bg-[#101018]/80 dark:text-neutral-100 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (outside header so backdrop-blur never traps fixed positioning) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className={`fixed inset-x-4 z-50 rounded-2xl border border-purple-500/25 bg-white/95 p-4 shadow-2xl backdrop-blur-xl dark:border-purple-400/25 dark:bg-[#0D0D15]/95 md:hidden ${
                isScrolled ? 'top-[68px]' : 'top-[80px]'
              }`}
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300'
                            : 'text-neutral-700 hover:bg-purple-500/10 dark:text-neutral-200 dark:hover:bg-white/5'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-purple-500 dark:bg-purple-400" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 border-t border-purple-500/15 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onDownloadResume();
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-md"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
