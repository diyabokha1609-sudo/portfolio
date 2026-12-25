import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';
import TechIcon from './TechIcon';
import { SKILLS } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section-obsidian relative overflow-hidden py-28 sm:py-36">
      <div className="glow-divider absolute top-0 left-0" aria-hidden="true" />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-6 select-none font-editorial text-[9rem] font-extrabold leading-none tracking-tighter text-white/[0.025] sm:text-[15rem]"
      >
        03
      </span>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          indexLabel="03"
          eyebrow="Capabilities"
          title={
            <>
              Core <span className="grad-text">Skills</span>
            </>
          }
          subtitle="Focused foundations in web structure, programming logic, relational data, and interactive scripting."
          align="center"
        />

        {/* Interactive 3D Tilt Spotlight Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {SKILLS.map((skill, idx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard
                glowColor={skill.glow}
                maxTilt={7}
                className="lux-glass h-full rounded-[2rem] p-8 transition-colors duration-300 hover:border-purple-400/40 sm:p-10"
              >
                {/* Top Meta Row */}
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${skill.accent} p-[1.5px] shadow-[0_12px_32px_-8px_rgba(124,58,237,0.55)]`}
                  >
                    <div className="flex h-full w-full items-center justify-center rounded-[calc(1rem-1.5px)] bg-[#060914]/90 text-white transition-transform duration-300 group-hover:scale-105">
                      <TechIcon iconKey={skill.id} className="h-7 w-7" />
                    </div>
                  </div>

                  <span className="font-mono text-xs tracking-[0.2em] text-slate-500 transition-colors group-hover:text-sky-400">
                    {skill.index}
                  </span>
                </div>

                {/* Title & Editorial Subtitle */}
                <div className="mt-9">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-purple-300/80">
                    {skill.domain}
                  </p>
                  <h3 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {skill.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {skill.tagline}
                  </p>
                </div>

                {/* Animated Bottom Laser Line */}
                <div className="mt-8 h-px w-full overflow-hidden bg-white/[0.08]">
                  <div
                    className={`h-full w-0 bg-gradient-to-r ${skill.accent} transition-all duration-500 group-hover:w-full`}
                  />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
