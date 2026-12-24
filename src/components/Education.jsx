import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { EDUCATION_TIMELINE } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Academic Path"
          title="Education"
          subtitle="Building a strong academic foundation in computer applications and programming."
        />

        <div className="mx-auto mt-14 max-w-3xl">
          <div className="relative pl-11 sm:pl-16 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-[2px] before:bg-gradient-to-b before:from-purple-500 before:via-violet-500/50 before:to-transparent sm:before:left-[19px]">
            {EDUCATION_TIMELINE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.52, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Glowing Timeline Node */}
                <span
                  className="absolute top-6 -left-11 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white shadow-[0_0_24px_-2px_rgba(147,51,234,0.8)] ring-4 ring-[#F7F6FB] dark:ring-[#07070B] sm:-left-16 sm:h-10 sm:w-10"
                  aria-hidden="true"
                >
                  <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>

                <div className="glass-card rounded-3xl p-7 sm:p-9">
                  <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3.5 py-1 font-mono text-[11px] font-medium text-purple-700 dark:border-purple-400/25 dark:text-purple-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-500 dark:bg-purple-400" />
                    {item.status}
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#111118] dark:text-[#F4F3F8] sm:text-[1.75rem]">
                    {item.degree}
                  </h3>

                  <div className="mt-4 inline-flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
                    <BookOpen className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    <span>
                      Field: <strong className="font-semibold text-[#111118] dark:text-white">{item.field}</strong>
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
