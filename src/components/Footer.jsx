import { ArrowUp, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { CONTACT_CONFIG, NAV_LINKS, PERSONAL_INFO } from '../data/portfolio';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  email: Mail,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-purple-500/15 bg-white/70 backdrop-blur-md dark:border-purple-400/15 dark:bg-[#06060A]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-violet-700 font-display text-xs font-bold text-white shadow-[0_0_18px_-4px_rgba(147,51,234,0.6)]">
                {PERSONAL_INFO.initials}
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-[#111118] dark:text-[#F4F3F8]">
                {PERSONAL_INFO.fullName}
              </span>
            </a>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              BCA Student &amp; aspiring developer exploring Python, web development, and Artificial
              Intelligence.
            </p>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-purple-600 transition-opacity hover:opacity-80 dark:text-purple-300"
            >
              <Mail className="h-4 w-4" />
              {PERSONAL_INFO.email}
            </a>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
              Quick Links
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-neutral-600 transition-colors hover:text-purple-600 dark:text-neutral-400 dark:hover:text-purple-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#interests"
                  className="text-neutral-600 transition-colors hover:text-purple-600 dark:text-neutral-400 dark:hover:text-purple-300"
                >
                  Interests
                </a>
              </li>
            </ul>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex flex-col items-start gap-5 md:col-span-3 md:items-end">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/[0.06] px-4 py-2 text-xs font-semibold text-purple-700 transition-all hover:-translate-y-0.5 hover:border-purple-500/50 dark:border-purple-400/25 dark:text-purple-200"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>

            <div className="flex items-center gap-2.5">
              {CONTACT_CONFIG.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.key] || Mail;
                const isLive =
                  typeof social.url === 'string' &&
                  (social.url.startsWith('http') || social.url.startsWith('mailto:'));

                if (isLive) {
                  return (
                    <a
                      key={social.key}
                      href={social.url}
                      target={social.url.startsWith('http') ? '_blank' : undefined}
                      rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={social.name}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-purple-500/20 text-neutral-600 transition-colors hover:border-purple-500/60 hover:bg-purple-500/15 hover:text-purple-700 dark:border-purple-400/20 dark:text-neutral-400 dark:hover:text-purple-200"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                }

                return (
                  <a
                    key={social.key}
                    href="#contact"
                    aria-label={`${social.name} (placeholder — see Contact section)`}
                    title={`${social.name} link coming soon`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-dashed border-purple-500/25 text-neutral-400 transition-colors hover:border-purple-500/50 hover:text-purple-500 dark:border-purple-400/25 dark:text-neutral-500 dark:hover:text-purple-300"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-purple-500/15 pt-6 text-xs text-neutral-500 dark:border-purple-400/15 dark:text-neutral-400 sm:flex-row">
          <p>Designed &amp; Built by {PERSONAL_INFO.fullName}</p>
          <p>&copy; {currentYear} {PERSONAL_INFO.fullName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
