import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Compass, GraduationCap } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ABOUT_INFO_CARDS, PERSONAL_INFO } from '../data/portfolio';

const ICON_MAP = {
  graduationCap: GraduationCap,
  compass: Compass,
  brainCircuit: BrainCircuit,
  code2: Code2,
};

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Introduction"
          title="About Me"
          subtitle="A curious learner focused on programming fundamentals, modern web technologies, and the future of Artificial Intelligence."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Narrative Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-[1.82] text-neutral-600 dark:text-neutral-300/90 sm:text-[1.05rem]">
              {PERSONAL_INFO.aboutParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-display text-lg font-medium leading-relaxed text-[#111118] dark:text-[#F4F3F8] sm:text-xl'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.div>

          {/* 4 Information Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {ABOUT_INFO_CARDS.map((card, idx) => {
              const Icon = ICON_MAP[card.icon] || GraduationCap;
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card group rounded-3xl p-6 hover:-translate-y-1"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600/15 to-fuchsia-600/15 text-purple-600 ring-1 ring-purple-500/20 transition-transform duration-300 group-hover:scale-105 dark:text-purple-300 dark:ring-purple-400/25">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
                    {card.label}
                  </p>
                  <p className="mt-1.5 font-display text-base font-semibold text-[#111118] dark:text-[#F4F3F8]">
                    {card.value}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
