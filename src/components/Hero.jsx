import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import FloatingShapes from './FloatingShapes';
import MagneticButton from './MagneticButton';
import { PERSONAL } from '../data/portfolio';

const lineReveal = {
  hidden: { y: '108%', opacity: 0 },
  visible: (delay = 0) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.85,
      delay,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function Hero({ ready }) {
  const animState = ready ? 'visible' : 'hidden';

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#030306] pt-32 pb-10 sm:pt-36 sm:pb-12"
    >
      {/* Fine Architectural Grid + Floating 3D-Inspired Gradient Shapes */}
      <div className="editorial-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <FloatingShapes />

      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-4xl">
          {/* Minimal Editorial Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-300 backdrop-blur-xl"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-purple-400 to-sky-400" />
            </span>
            <span>{PERSONAL.fullName}</span>
          </motion.div>

          {/* Main Heading: Masked Animated Typography */}
          <h1 className="font-editorial text-[clamp(2.9rem,8.4vw,6.8rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-white">
            <span className="block overflow-hidden pb-1">
              <motion.span
                variants={lineReveal}
                initial="hidden"
                animate={animState}
                custom={0.12}
                className="block"
              >
                {PERSONAL.heroHeading}
              </motion.span>
            </span>
          </h1>

          {/* Creative Headline */}
          <p className="mt-4 font-editorial text-[clamp(1.65rem,4.3vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                variants={lineReveal}
                initial="hidden"
                animate={animState}
                custom={0.28}
                className="grad-text block"
              >
                {PERSONAL.creativeHeadline}
              </motion.span>
            </span>
          </p>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-2xl font-mono text-xs leading-relaxed tracking-[0.06em] text-slate-300/90 sm:text-sm"
          >
            {PERSONAL.subtitle}
          </motion.p>

          {/* Magnetic Primary & Secondary Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.65, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <MagneticButton>
              <a
                href="#about"
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-purple-600 via-violet-600 to-sky-500 px-8 py-4 text-sm font-semibold text-white shadow-[0_14px_40px_-8px_rgba(124,58,237,0.7)] transition-shadow hover:shadow-[0_18px_50px_-6px_rgba(56,189,248,0.55)]"
              >
                <span className="relative z-10">Explore My World</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  aria-hidden="true"
                />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 text-sm font-semibold text-white backdrop-blur-xl transition-all hover:border-purple-400/60 hover:bg-purple-500/15"
              >
                <Mail className="h-4 w-4 text-purple-300 transition-colors group-hover:text-sky-300" />
                <span>Contact Me</span>
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom Editorial Rail */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.85 }}
        className="relative z-10 mx-auto mt-16 flex w-full max-w-6xl items-end justify-between px-5 sm:px-8"
      >
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
          <span className="text-purple-400">01</span>
          <span className="hidden sm:inline">—</span>
          <span className="hidden sm:inline">BCA · AI &amp; ML Explorer</span>
        </div>

        <a
          href="#about"
          aria-label="Scroll down to About Me"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400 transition-colors hover:text-white"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 group-hover:border-sky-400/60"
          >
            <ArrowDown className="h-3.5 w-3.5 text-sky-400" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
