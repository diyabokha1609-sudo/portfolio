import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import { RESUME_CONFIG } from '../data/portfolio';

export default function Resume({ onDownloadResume, isCheckingResume }) {
  return (
    <section
      id="resume"
      className="relative border-y border-purple-500/10 bg-white/40 py-20 dark:border-purple-400/10 dark:bg-[#0B0B12]/70 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[2rem] bg-gradient-to-r from-purple-600/35 via-violet-500/20 to-fuchsia-600/35 p-[1.5px]"
        >
          <div className="relative overflow-hidden rounded-[calc(2rem-1.5px)] bg-white/95 px-6 py-12 backdrop-blur-xl dark:bg-[#0F0F19]/95 sm:px-12 sm:py-14">
            <div
              className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-purple-600/20 blur-3xl dark:bg-purple-600/30"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-purple-700 dark:border-purple-400/25 dark:text-purple-300">
                  <FileText className="h-3.5 w-3.5" />
                  <span>{RESUME_CONFIG.heading}</span>
                </div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#111118] dark:text-[#F4F3F8] sm:text-3xl">
                  Ready to connect for learning &amp; opportunities
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                  {RESUME_CONFIG.description}
                </p>
              </div>

              <button
                type="button"
                onClick={onDownloadResume}
                disabled={isCheckingResume}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(147,51,234,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-8px_rgba(168,85,247,0.75)] disabled:cursor-wait disabled:opacity-75"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                {isCheckingResume ? 'Checking PDF...' : 'Download Resume'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
