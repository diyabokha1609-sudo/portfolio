import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Mail, Sparkles } from 'lucide-react';
import { HERO_TECH_ORBIT, PERSONAL_INFO } from '../data/portfolio';

function useRotatingText(words, typeSpeed = 68, deleteSpeed = 40, pauseMs = 1900) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || words.length === 0) {
      setText(words[0] || '');
      return;
    }

    const current = words[index % words.length];
    let timer;

    if (!isDeleting && text === current) {
      timer = window.setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
    } else {
      timer = window.setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? current.slice(0, Math.max(0, prev.length - 1))
              : current.slice(0, prev.length + 1)
          );
        },
        isDeleting ? deleteSpeed : typeSpeed
      );
    }

    return () => window.clearTimeout(timer);
  }, [words, index, text, isDeleting, typeSpeed, deleteSpeed, pauseMs]);

  return text;
}

export default function Hero() {
  const rotatingRole = useRotatingText(PERSONAL_INFO.rotatingRoles);

  return (
    <section
      id="home"
      aria-label="Home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Abstract Mesh Grid + Ambient Purple Glow Orbs */}
      <div className="hero-mesh-grid pointer-events-none absolute inset-0 -z-20" aria-hidden="true" />
      <div
        className="ambient-drift pointer-events-none absolute -top-32 -left-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-purple-600/20 blur-[120px] dark:bg-purple-600/25"
        aria-hidden="true"
      />
      <div
        className="ambient-drift pointer-events-none absolute right-[-6rem] bottom-[-4rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-fuchsia-600/15 blur-[130px] dark:bg-violet-600/25"
        style={{ animationDelay: '-4s' }}
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-4 py-1.5 text-xs font-medium text-purple-700 backdrop-blur-xs dark:border-purple-400/30 dark:bg-purple-500/10 dark:text-purple-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Welcome to my portfolio</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#111118] dark:text-[#F4F3F8] sm:text-5xl lg:text-[3.75rem]"
            >
              {PERSONAL_INFO.heroHeadingPrefix}{' '}
              <span className="text-gradient-purple block sm:inline">
                {PERSONAL_INFO.fullName}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-neutral-800 dark:text-neutral-200 sm:text-xl"
            >
              {PERSONAL_INFO.heroIntro}
            </motion.p>

            {/* Rotating Role Line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-5 inline-flex min-h-[2.5rem] items-center rounded-xl border border-purple-500/20 bg-white/70 px-4 py-2 font-mono text-sm font-medium text-purple-700 backdrop-blur-xs dark:border-purple-400/25 dark:bg-[#12121D]/80 dark:text-purple-300 sm:text-base"
              aria-live="polite"
            >
              <span className="mr-2 text-purple-500/80" aria-hidden="true">
                $
              </span>
              <span>{rotatingRole}</span>
              <span
                className="typing-caret ml-0.5 inline-block h-5 w-[2px] bg-purple-500 dark:bg-purple-400"
                aria-hidden="true"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            {/* Two Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(147,51,234,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-8px_rgba(168,85,247,0.75)]"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-white/80 px-7 py-3.5 text-sm font-semibold text-[#111118] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-500 hover:bg-purple-500/10 hover:text-purple-700 dark:border-purple-400/30 dark:bg-[#12121C]/80 dark:text-[#F4F3F8] dark:hover:border-purple-400 dark:hover:bg-purple-500/15 dark:hover:text-white"
              >
                <Mail className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                Contact Me
              </a>
            </motion.div>
          </div>

          {/* Right Column: Abstract DB Initials Developer Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[21rem] sm:max-w-[23.5rem] lg:col-span-5 lg:ml-auto lg:mr-0"
          >
            {/* Glowing Halo Behind Card */}
            <div
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.75rem] bg-gradient-to-tr from-purple-600/35 via-violet-500/25 to-fuchsia-500/30 blur-3xl dark:from-purple-600/45 dark:via-violet-600/30 dark:to-fuchsia-600/35"
              aria-hidden="true"
            />

            {/* Outer Glassmorphic Gradient Border Frame */}
            <div className="group relative aspect-[4/5] w-full rounded-[2rem] bg-gradient-to-br from-purple-500/45 via-violet-500/20 to-fuchsia-500/40 p-[1.5px] shadow-[0_24px_60px_-20px_rgba(124,58,237,0.35)] transition-transform duration-500 hover:-translate-y-1">
              <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[calc(2rem-1.5px)] bg-white/95 p-6 dark:bg-[#0B0B13]/95">
                {/* Abstract concentric orbits & neural nodes */}
                <svg
                  viewBox="0 0 320 400"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="orbitGrad" x1="0" y1="0" x2="320" y2="400" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#9333EA" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#C084FC" stopOpacity="0.15" />
                    </linearGradient>
                  </defs>
                  <circle cx="160" cy="190" r="126" stroke="url(#orbitGrad)" strokeWidth="1" />
                  <circle
                    cx="160"
                    cy="190"
                    r="94"
                    stroke="url(#orbitGrad)"
                    strokeWidth="1"
                    strokeDasharray="5 7"
                  />
                  <ellipse
                    cx="160"
                    cy="190"
                    rx="138"
                    ry="52"
                    transform="rotate(-24 160 190)"
                    stroke="#A855F7"
                    strokeOpacity="0.24"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="160"
                    cy="190"
                    rx="138"
                    ry="52"
                    transform="rotate(24 160 190)"
                    stroke="#C084FC"
                    strokeOpacity="0.2"
                    strokeWidth="1"
                  />
                  <circle cx="62" cy="126" r="4" fill="#A855F7" fillOpacity="0.85" />
                  <circle cx="264" cy="148" r="3.5" fill="#E879F9" fillOpacity="0.75" />
                  <circle cx="96" cy="286" r="3" fill="#8B5CF6" fillOpacity="0.8" />
                  <circle cx="242" cy="272" r="4" fill="#A855F7" fillOpacity="0.7" />
                </svg>

                {/* Abstract Window Dots */}
                <div className="absolute top-5 left-6 flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-purple-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-400/50" />
                  <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-400/40" />
                </div>

                {/* DB Initials Centerpiece */}
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="relative mb-6 flex h-28 w-28 items-center justify-center rounded-3xl border border-purple-500/35 bg-gradient-to-br from-purple-600/15 via-violet-600/10 to-fuchsia-600/15 shadow-[0_0_45px_-8px_rgba(147,51,234,0.55)] backdrop-blur-md transition-transform duration-500 group-hover:scale-105 dark:border-purple-400/35 dark:from-purple-600/25 dark:via-violet-600/15 dark:to-fuchsia-600/20">
                    <span className="font-display text-5xl font-bold tracking-[-0.05em] text-[#111118] dark:text-white">
                      D<span className="text-gradient-purple">B</span>
                    </span>
                  </div>

                  <p className="font-display text-lg font-bold tracking-tight text-[#111118] dark:text-[#F4F3F8]">
                    {PERSONAL_INFO.fullName}
                  </p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-purple-700 dark:text-purple-300">
                    {PERSONAL_INFO.profession}
                  </p>

                  {/* Tiny stylized code line */}
                  <div className="mt-6 rounded-xl border border-purple-500/20 bg-purple-500/[0.06] px-4 py-2 font-mono text-[11px] text-neutral-600 dark:border-purple-400/20 dark:bg-[#131320]/90 dark:text-purple-200/90">
                    <span className="text-purple-600 dark:text-fuchsia-400">focus</span> ={' '}
                    <span className="text-neutral-800 dark:text-purple-100">&quot;AI &amp; ML&quot;</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Floating Tech Chips */}
            {HERO_TECH_ORBIT.map((item) => (
              <motion.span
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.45, delay: 0.5 + item.delay * 0.14 },
                  y: {
                    duration: 4.8,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                    delay: item.delay,
                  },
                }}
                className={`pointer-events-none absolute ${item.position} z-20 inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-white/90 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#111118] shadow-[0_10px_24px_-10px_rgba(124,58,237,0.35)] backdrop-blur-md dark:border-purple-400/30 dark:bg-[#12121E]/90 dark:text-purple-100`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-purple-500 dark:bg-purple-400" aria-hidden="true" />
                {item.label}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 flex justify-center lg:mt-20"
        >
          <a
            href="#about"
            aria-label="Scroll to About Me section"
            className="inline-flex flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-purple-600 dark:text-neutral-400 dark:hover:text-purple-300"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-4 w-4" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
