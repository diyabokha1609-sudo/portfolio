import { motion } from 'framer-motion';
import { BrainCircuit, Cpu, Database, Globe, Rocket, Terminal } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { INTERESTS } from '../data/portfolio';

const ICON_MAP = {
  brain: BrainCircuit,
  cpu: Cpu,
  globe: Globe,
  terminal: Terminal,
  database: Database,
  rocket: Rocket,
};

export default function Interests() {
  return (
    <section id="interests" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="What Excites Me"
          title="My Interests"
          subtitle="Technologies and problem domains that inspire my curiosity and shape my learning journey."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INTERESTS.map((interest, idx) => {
            const Icon = ICON_MAP[interest.icon] || Rocket;
            return (
              <motion.article
                key={interest.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.46, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card group rounded-3xl p-7 hover:-translate-y-1"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-600/15 to-fuchsia-600/15 text-purple-600 transition-all duration-300 group-hover:scale-105 group-hover:from-purple-600 group-hover:to-fuchsia-600 group-hover:text-white group-hover:shadow-[0_8px_22px_-6px_rgba(147,51,234,0.65)] dark:border-purple-400/25 dark:text-purple-300">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>

                <h3 className="font-display text-lg font-semibold text-[#111118] transition-colors group-hover:text-purple-700 dark:text-[#F4F3F8] dark:group-hover:text-purple-300">
                  {interest.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {interest.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
