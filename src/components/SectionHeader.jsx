import { motion } from 'framer-motion';

export default function SectionHeader({ indexLabel, eyebrow, title, subtitle, align = 'left' }) {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'}
    >
      <div
        className={`mb-5 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-purple-300/90 ${
          centered ? 'justify-center' : ''
        }`}
      >
        {indexLabel && <span className="text-sky-400">{indexLabel}</span>}
        <span
          className="h-px w-8 bg-gradient-to-r from-purple-400 to-sky-400"
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-editorial text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.65rem]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300/80 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
