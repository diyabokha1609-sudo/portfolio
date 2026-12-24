import { motion } from 'framer-motion';
import { Code2, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import TechIcon from './TechIcon';
import { CORE_SKILLS, LEARNING_TECHNOLOGIES } from '../data/portfolio';

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative border-y border-purple-500/10 bg-white/40 py-24 dark:border-purple-400/10 dark:bg-[#0B0B12]/70 sm:py-32"
    >
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[26rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/[0.08] blur-[120px] dark:bg-purple-600/[0.12]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Tech Stack"
          title="Skills & Technologies"
          subtitle="Core programming and web technologies I am developing, clearly separated from emerging areas I am actively learning."
        />

        {/* Core Skills Group */}
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-2.5">
            <Code2 className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            <h3 className="font-display text-lg font-semibold text-[#111118] dark:text-[#F4F3F8]">
              Programming &amp; Web Skills
            </h3>
            <span className="h-px flex-1 bg-gradient-to-r from-purple-500/30 to-transparent" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_SKILLS.map((skill, idx) => (
              <motion.article
                key={skill.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-3xl bg-gradient-to-br from-purple-500/20 via-transparent to-fuchsia-500/20 p-[1px] transition-all duration-300 hover:-translate-y-1 hover:from-purple-500/60 hover:via-violet-500/35 hover:to-fuchsia-500/60"
              >
                <div className="glass-card flex h-full flex-col rounded-[calc(1.5rem-1px)] p-6">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-700 transition-colors group-hover:bg-purple-600 group-hover:text-white dark:border-purple-400/25 dark:bg-purple-500/15 dark:text-purple-300">
                      <TechIcon iconKey={skill.iconKey} className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-purple-500/20 bg-purple-500/[0.06] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-purple-700 dark:border-purple-400/20 dark:text-purple-300">
                      {skill.category}
                    </span>
                  </div>

                  <h4 className="font-display text-xl font-semibold text-[#111118] dark:text-[#F4F3F8]">
                    {skill.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {skill.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Currently Learning Group */}
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-fuchsia-600 dark:text-fuchsia-400" />
            <h3 className="font-display text-lg font-semibold text-[#111118] dark:text-[#F4F3F8]">
              Currently Learning
            </h3>
            <span className="h-px flex-1 bg-gradient-to-r from-fuchsia-500/35 to-transparent" />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {LEARNING_TECHNOLOGIES.map((item, idx) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-3xl bg-gradient-to-r from-purple-600/35 via-violet-500/25 to-fuchsia-600/35 p-[1.25px] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex h-full items-start gap-5 rounded-[calc(1.5rem-1.25px)] bg-white/95 p-6 backdrop-blur-xl dark:bg-[#10101A]/95 sm:p-7">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white shadow-[0_8px_22px_-6px_rgba(147,51,234,0.65)]">
                    <TechIcon iconKey={item.iconKey} className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h4 className="font-display text-xl font-semibold text-[#111118] dark:text-[#F4F3F8]">
                        {item.name}
                      </h4>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-600/15 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-purple-700 ring-1 ring-purple-500/25 dark:bg-purple-500/20 dark:text-purple-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-500 dark:bg-fuchsia-400" />
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
