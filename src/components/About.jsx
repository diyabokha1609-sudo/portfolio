import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';
import { ABOUT_FACTS, PERSONAL } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="section-navy relative overflow-hidden py-28 sm:py-36">
      <div className="glow-divider absolute top-0 left-0" aria-hidden="true" />

      {/* Ghosted editorial background numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-6 select-none font-editorial text-[9rem] font-extrabold leading-none tracking-tighter text-white/[0.025] sm:text-[15rem]"
      >
        02
      </span>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          indexLabel="02"
          eyebrow="About Me"
          title={
            <>
              Driven by curiosity,{' '}
              <span className="grad-text-vivid">shaped by learning.</span>
            </>
          }
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Intro Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div className="space-y-6">
              <p className="font-display text-2xl font-medium leading-[1.4] tracking-tight text-white sm:text-[1.75rem]">
                {PERSONAL.aboutLead}
              </p>

              <div className="space-y-4 text-base leading-[1.85] text-slate-300/85 sm:text-[1.0625rem]">
                {PERSONAL.aboutBody.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Minimal Status Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-1.5 font-mono text-xs text-purple-200">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                Fresher
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 font-mono text-xs text-sky-200">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                AI &amp; Machine Learning Learner
              </span>
            </div>
          </motion.div>

          {/* Luxury Glass Identity Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <TiltCard
              maxTilt={5}
              glowColor="rgba(56, 189, 248, 0.2)"
              className="lux-glass rounded-[2rem] p-7 sm:p-9"
            >
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                  Profile Ledger
                </span>
                <span className="font-mono text-[11px] text-sky-400">ACTIVE</span>
              </div>

              <dl className="divide-y divide-white/[0.08]">
                {ABOUT_FACTS.map((fact) => (
                  <div key={fact.index} className="flex items-start gap-4 py-4 first:pt-1 last:pb-1">
                    <span className="mt-1 font-mono text-[11px] text-purple-400">
                      {fact.index}
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 font-display text-base font-semibold text-white sm:text-lg">
                        {fact.value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
