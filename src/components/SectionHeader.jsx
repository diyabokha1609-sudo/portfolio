import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, title, subtitle, align = 'center' }) {
  const isLeft = align === 'left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={isLeft ? 'max-w-2xl text-left' : 'mx-auto max-w-2xl text-center'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3.5 py-1 text-[11px] font-medium tracking-[0.16em] uppercase text-purple-700 dark:border-purple-400/25 dark:bg-purple-500/10 dark:text-purple-300 ${
          isLeft ? '' : 'justify-center'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-purple-500 dark:bg-purple-400" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#111118] dark:text-[#F4F3F8] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-[1.05rem]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
