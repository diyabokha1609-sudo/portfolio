import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { NAV_LINKS, PERSONAL } from '../data/portfolio';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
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
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3.5' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div
            className={`flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
              scrolled
                ? 'border border-white/12 bg-[#060916]/80 shadow-[0_14px_45px_-16px_rgba(0,0,0,0.85)] backdrop-blur-2xl'
                : 'border border-white/[0.06] bg-white/[0.02] backdrop-blur-md'
            }`}
          >
            {/* Minimal Wordmark */}
            <a
              href="#home"
              aria-label={`${PERSONAL.fullName} home`}
              className="group flex items-center gap-2 font-editorial text-lg font-extrabold tracking-tight text-white"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-purple-400 to-sky-400 shadow-[0_0_14px_rgba(168,85,247,0.9)] transition-transform duration-300 group-hover:scale-125" />
              <span>{PERSONAL.firstName}</span>
            </a>

            {/* Desktop Navigation */}
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    className={`relative rounded-full px-4 py-1.5 text-[0.8125rem] font-medium tracking-wide transition-colors ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="minimalNavGlow"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full border border-purple-400/35 bg-gradient-to-r from-purple-500/20 to-sky-500/15"
                      />
                    )}
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Right Minimal CTA + Mobile Toggle */}
            <div className="flex items-center gap-2">
              <div className="hidden md:block">
                <MagneticButton strength={0.22}>
                  <a
                    href={`mailto:${PERSONAL.email}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-white transition-all hover:border-purple-400/60 hover:bg-purple-500/15"
                  >
                    Let&apos;s Talk
                    <ArrowUpRight className="h-3.5 w-3.5 text-sky-400" />
                  </a>
                </MagneticButton>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="fullscreen-mobile-menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-purple-400/50 md:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Luxury Editorial Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="fullscreen-mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 6%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#04060E]/96 px-7 pt-28 pb-10 backdrop-blur-2xl md:hidden"
          >
            <div
              className="pointer-events-none absolute top-1/4 right-[-3rem] h-72 w-72 rounded-full bg-purple-600/25 blur-[100px]"
              aria-hidden="true"
            />
            <ul className="relative z-10 flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.35 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="group flex items-baseline gap-4 border-b border-white/[0.08] pb-4"
                    >
                      <span className="font-mono text-xs text-sky-400">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-editorial text-3xl font-bold tracking-tight transition-colors ${
                          isActive ? 'grad-text-vivid' : 'text-white group-hover:text-purple-300'
                        }`}
                      >
                        {link.label}
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="relative z-10 space-y-2 border-t border-white/10 pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                Direct Contact
              </p>
              <a
                href={`mailto:${PERSONAL.email}`}
                className="block break-all font-display text-lg font-medium text-purple-300"
              >
                {PERSONAL.email}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
