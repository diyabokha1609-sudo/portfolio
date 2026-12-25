import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { CONTACT_CONFIG, NAV_LINKS, PERSONAL } from '../data/portfolio';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export default function Footer() {
  const year = new Date().getFullYear();
  const realSocials = CONTACT_CONFIG.socials.filter(
    (s) => typeof s.url === 'string' && s.url.trim().startsWith('https://')
  );

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#030306]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <a
              href="#home"
              className="font-editorial text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
            >
              {PERSONAL.fullName}
              <span className="grad-text-vivid">.</span>
            </a>
            <p className="mt-2 font-mono text-xs tracking-[0.08em] text-slate-400">
              {PERSONAL.subtitle}
            </p>
            <a
              href={`mailto:${PERSONAL.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-purple-300 transition-colors hover:text-sky-300"
            >
              <Mail className="h-4 w-4" />
              {PERSONAL.email}
            </a>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {realSocials.length > 0 && (
              <div className="flex items-center gap-2.5">
                {realSocials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.key] || Mail;
                  return (
                    <a
                      key={social.key}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-slate-300 transition-colors hover:border-purple-400/60 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 font-mono text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {year} {PERSONAL.fullName}. All rights reserved.</p>
          <p>Crafted with curiosity &amp; precision.</p>
        </div>
      </div>
    </footer>
  );
}
