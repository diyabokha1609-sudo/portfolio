import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { JOURNEY_STEPS } from '../data/portfolio';

export default function Journey() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="journey" className="section-navy relative overflow-hidden py-28 sm:py-36">
      <div className="glow-divider absolute top-0 left-0" aria-hidden="true" />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-6 select-none font-editorial text-[9rem] font-extrabold leading-none tracking-tighter text-white/[0.025] sm:text-[15rem]"
      >
        04
      </span>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          indexLabel="04"
          eyebrow="My Journey"
          title={
            <>
              From curiosity to{' '}
              <span className="grad-text">intelligent code.</span>
            </>
          }
          subtitle="A step-by-step look at how I am growing as a BCA student and exploring Artificial Intelligence & Machine Learning."
        />

        {/* Scroll-Linked Laser Spine Timeline */}
        <div ref={containerRef} className="relative mx-auto mt-20 max-w-4xl">
          {/* Base dim track */}
          <div
            className="absolute top-2 bottom-2 left-4 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />
          {/* Animated electric violet -> blue progress line */}
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: 'top' }}
            className="absolute top-2 bottom-2 left-4 w-[2px] bg-gradient-to-b from-purple-400 via-violet-500 to-sky-400 shadow-[0_0_18px_rgba(168,85,247,0.85)] md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-12 md:space-y-16">
            {JOURNEY_STEPS.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.article
                  key={step.phase}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12"
                >
                  {/* Glowing Timeline Node */}
                  <span
                    className={`absolute top-6 left-4 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full md:left-1/2 ${
                      step.active
                        ? 'bg-gradient-to-r from-purple-400 to-sky-400 shadow-[0_0_24px_rgba(56,189,248,0.95)] ring-4 ring-purple-500/25'
                        : 'border-2 border-purple-400 bg-[#060916] shadow-[0_0_14px_rgba(168,85,247,0.6)]'
                    }`}
                    aria-hidden="true"
                  />

                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-4 md:text-right'
                        : 'md:col-start-2 md:pl-4 md:text-left'
                    }`}
                  >
                    <div className="lux-glass rounded-[1.75rem] p-6 transition-all duration-300 hover:border-purple-400/40 sm:p-7">
                      <div
                        className={`flex flex-wrap items-center gap-3 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-sky-400">
                          {step.phase}
                        </span>
                        <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-purple-200">
                          {step.tag}
                        </span>
                      </div>

                      <h3 className="mt-4 font-editorial text-xl font-bold text-white sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300/80 sm:text-[0.95rem]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
