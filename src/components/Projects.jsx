import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';
import MagneticButton from './MagneticButton';
import { PROJECTS } from '../data/portfolio';

const MARQUEE_WORDS = ['HTML', 'PYTHON', 'SQL', 'JAVASCRIPT', 'AI & ML', 'UPCOMING BUILDS'];

export default function Projects() {
  const hasProjects = PROJECTS.length > 0;

  return (
    <section id="projects" className="section-obsidian relative overflow-hidden py-28 sm:py-36">
      <div className="glow-divider absolute top-0 left-0" aria-hidden="true" />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-6 select-none font-editorial text-[9rem] font-extrabold leading-none tracking-tighter text-white/[0.025] sm:text-[15rem]"
      >
        05
      </span>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          indexLabel="05"
          eyebrow="Selected Work"
          title={
            <>
              My Creative Journey{' '}
              <span className="grad-text">Starts Here</span>
            </>
          }
          subtitle={
            hasProjects
              ? 'A curated collection of digital builds and experiments.'
              : 'Every great portfolio begins with a blank canvas. Real web, Python, and AI/ML projects are being shaped for this space.'
          }
          align="center"
        />

        {hasProjects ? (
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id || project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16"
          >
            {/* Futuristic Holographic Showcase Frame */}
            <div className="relative rounded-[2.25rem] bg-gradient-to-br from-purple-500/45 via-violet-500/20 to-sky-400/45 p-[1.5px] shadow-[0_30px_90px_-30px_rgba(124,58,237,0.45)]">
              <div className="relative overflow-hidden rounded-[calc(2.25rem-1.5px)] bg-[#060916]/95 px-6 pt-16 pb-12 text-center backdrop-blur-2xl sm:px-14 sm:pt-20 sm:pb-14">
                {/* Ambient interior glow */}
                <div
                  className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[32rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.28)_0%,rgba(56,189,248,0.16)_50%,transparent_72%)] blur-3xl"
                  aria-hidden="true"
                />

                {/* Minimal sculptural radar/wireframe emblem */}
                <div className="relative mx-auto mb-9 flex h-24 w-24 items-center justify-center">
                  <div className="ring-spin absolute inset-0 rounded-full border border-purple-400/45" />
                  <div className="ring-spin-rev absolute inset-2.5 rounded-full border border-sky-400/40" />
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-purple-500/30 to-sky-500/25 shadow-[0_0_32px_rgba(168,85,247,0.55)] backdrop-blur-md">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                </div>

                <p className="relative z-10 font-mono text-[11px] uppercase tracking-[0.28em] text-sky-400">
                  Upcoming Projects Space
                </p>

                <h3 className="relative z-10 mx-auto mt-4 max-w-xl font-editorial text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                  Thoughtful ideas are taking shape behind the scenes.
                </h3>

                <p className="relative z-10 mx-auto mt-5 max-w-lg text-sm leading-relaxed text-slate-300/80 sm:text-base">
                  No completed projects are published yet — because I believe in showcasing real,
                  meaningful work rather than placeholders. Check back soon as I build with HTML,
                  JavaScript, Python, SQL, and AI/ML.
                </p>

                <div className="relative z-10 mt-10 flex justify-center">
                  <MagneticButton>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#060916] shadow-[0_12px_36px_-10px_rgba(255,255,255,0.45)] transition-all hover:bg-gradient-to-r hover:from-purple-400 hover:to-sky-400 hover:text-[#04060E]"
                    >
                      <span>Start a Conversation</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </MagneticButton>
                </div>

                {/* Subtle Futuristic Marquee Strip Inside Frame */}
                <div className="relative z-10 mt-14 overflow-hidden border-t border-white/[0.08] pt-6">
                  <div className="marquee-track font-mono text-xs tracking-[0.28em] text-slate-400/70">
                    {[...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS].map(
                      (word, idx) => (
                        <span key={`${word}-${idx}`} className="mx-6 inline-flex items-center gap-6">
                          <span>{word}</span>
                          <span className="h-1 w-1 rounded-full bg-gradient-to-r from-purple-400 to-sky-400" />
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Quiet Blueprint Preview Slots */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { num: 'SLOT 01', label: 'Web Experience', meta: 'Planned' },
                { num: 'SLOT 02', label: 'Python & Data', meta: 'Planned' },
                { num: 'SLOT 03', label: 'AI / ML Experiment', meta: 'Exploring' },
              ].map((slot) => (
                <div
                  key={slot.num}
                  className="flex items-center justify-between rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-5 py-4"
                >
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-purple-300/75">
                      {slot.num}
                    </p>
                    <p className="mt-0.5 font-display text-sm font-medium text-slate-200">
                      {slot.label}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                    {slot.meta}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
