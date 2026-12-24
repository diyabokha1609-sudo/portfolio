import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';
import { PROJECTS } from '../data/portfolio';

function BuildingIllustration() {
  return (
    <svg
      viewBox="0 0 240 150"
      className="mx-auto mb-7 h-32 w-auto sm:h-36"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="screenGrad" x1="20" y1="20" x2="220" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9333EA" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#C026D3" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="strokeGrad" x1="0" y1="0" x2="240" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#E879F9" />
        </linearGradient>
      </defs>

      {/* Soft back aura */}
      <ellipse cx="120" cy="78" rx="88" ry="44" fill="#9333EA" fillOpacity="0.14" />

      {/* Main editor window */}
      <rect
        x="42"
        y="22"
        width="156"
        height="102"
        rx="14"
        fill="url(#screenGrad)"
        stroke="url(#strokeGrad)"
        strokeOpacity="0.65"
        strokeWidth="1.5"
      />
      {/* Title bar */}
      <line x1="42" y1="42" x2="198" y2="42" stroke="#A855F7" strokeOpacity="0.3" strokeWidth="1" />
      <circle cx="57" cy="32" r="3" fill="#A855F7" />
      <circle cx="67" cy="32" r="3" fill="#C084FC" fillOpacity="0.65" />
      <circle cx="77" cy="32" r="3" fill="#E879F9" fillOpacity="0.5" />

      {/* Abstract code lines */}
      <rect x="58" y="56" width="54" height="6" rx="3" fill="#A855F7" fillOpacity="0.7" />
      <rect x="118" y="56" width="38" height="6" rx="3" fill="#E879F9" fillOpacity="0.45" />
      <rect x="70" y="70" width="84" height="6" rx="3" fill="#C084FC" fillOpacity="0.45" />
      <rect x="70" y="84" width="62" height="6" rx="3" fill="#A855F7" fillOpacity="0.55" />
      <rect x="58" y="98" width="44" height="6" rx="3" fill="#C084FC" fillOpacity="0.35" />

      {/* Floating spark nodes */}
      <circle cx="24" cy="48" r="4" fill="#A855F7" fillOpacity="0.7" />
      <circle cx="218" cy="38" r="3" fill="#E879F9" fillOpacity="0.7" />
      <circle cx="214" cy="112" r="4.5" fill="#9333EA" fillOpacity="0.6" />
      <path d="M26 108l3-7 3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#C084FC" fillOpacity="0.65" />
      <path d="M188 12l2-4.5 2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#E879F9" fillOpacity="0.7" />
    </svg>
  );
}

export default function Projects() {
  const hasProjects = PROJECTS.length > 0;

  return (
    <section
      id="projects"
      className="relative border-y border-purple-500/10 bg-white/40 py-24 dark:border-purple-400/10 dark:bg-[#0B0B12]/70 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Showcase"
          title="My Projects"
          subtitle="A growing space where upcoming web development, Python, and AI/ML projects will live."
        />

        {hasProjects ? (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id || project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-14 max-w-3xl"
          >
            <div className="relative rounded-[2rem] bg-gradient-to-br from-purple-500/35 via-violet-500/15 to-fuchsia-500/35 p-[1.5px]">
              <div className="relative overflow-hidden rounded-[calc(2rem-1.5px)] bg-white/95 px-6 py-14 text-center backdrop-blur-xl dark:bg-[#0E0E18]/95 sm:px-12 sm:py-16">
                <div
                  className="pointer-events-none absolute -top-20 left-1/2 -z-0 h-52 w-80 -translate-x-1/2 rounded-full bg-purple-600/15 blur-3xl dark:bg-purple-600/25"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <BuildingIllustration />

                  <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-purple-700 dark:border-purple-400/25 dark:text-purple-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-500 dark:bg-fuchsia-400" />
                    Coming Soon
                  </span>

                  <h3 className="mx-auto max-w-lg font-display text-2xl font-bold tracking-tight text-[#111118] dark:text-[#F4F3F8] sm:text-3xl">
                    Great things are being built! My projects will be showcased here soon.
                  </h3>

                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                    I am currently sharpening my skills in Python, SQL, web development, and AI/ML.
                    New builds will appear right here as soon as they are completed.
                  </p>

                  <div className="mt-8">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(147,51,234,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(168,85,247,0.75)]"
                    >
                      <Mail className="h-4 w-4" />
                      Get in Touch
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
