import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileClock, Mail, X } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolio';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-purple-500/30 bg-white p-6 shadow-2xl dark:bg-[#10101A] sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume notice"
              className="absolute top-4 right-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-purple-500/10 hover:text-purple-600 dark:text-neutral-400 dark:hover:text-purple-300"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600/20 to-fuchsia-600/20 text-purple-600 dark:text-purple-300">
              <FileClock className="h-6 w-6" strokeWidth={1.75} />
            </div>

            <h3
              id="resume-modal-title"
              className="font-display text-xl font-bold text-[#111118] dark:text-[#F4F3F8]"
            >
              Resume Not Added Yet
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              No resume PDF file is connected yet. Once ready, save your PDF inside the path below
              to enable instant downloads automatically.
            </p>

            <div className="mt-4 rounded-xl border border-purple-500/20 bg-purple-500/[0.06] px-3.5 py-2.5 font-mono text-[11px] text-neutral-600 dark:text-neutral-300">
              Path:{' '}
              <span className="font-medium text-purple-700 dark:text-purple-300">
                public{RESUME_CONFIG.filePath}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Resume%20Request%20-%20Diya%20Vijay%20Bhai%20Bokha`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                <Mail className="h-4 w-4" />
                Request via Email
              </a>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border border-purple-500/25 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-purple-500/10 dark:text-neutral-200"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
