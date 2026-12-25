import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Luxury cinematic preloader curtain.
 * Counts quickly to 100 and reveals the portfolio smoothly.
 * Skips immediately when reduced-motion is preferred.
 */
export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setShow(false);
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 1050;
    let frameId;
    let doneTimer;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic progression
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        doneTimer = window.setTimeout(() => {
          setShow(false);
          onComplete?.();
        }, 220);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030306] px-6"
          aria-label="Loading portfolio"
          role="status"
        >
          {/* Ambient Violet/Blue Aura */}
          <div
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.28)_0%,rgba(56,189,248,0.14)_50%,transparent_72%)] blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-mono text-[11px] uppercase tracking-[0.34em] text-purple-300/80"
            >
              Digital Portfolio
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-4 font-editorial text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
            >
              Diya<span className="grad-text-vivid">.</span>
            </motion.h1>

            {/* Razor Progress Bar */}
            <div className="mt-8 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 via-violet-400 to-sky-400 shadow-[0_0_16px_rgba(168,85,247,0.9)] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-3 flex w-full items-center justify-between font-mono text-[11px] text-white/50">
              <span>Initializing experience</span>
              <span className="text-purple-300 tabular-nums">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
