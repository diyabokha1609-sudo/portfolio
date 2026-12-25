import { ArrowUpRight, Github, Image as ImageIcon } from 'lucide-react';
import TiltCard from './TiltCard';

/**
 * Reusable ProjectCard component for future real projects.
 * Add entries to `PROJECTS` inside `src/data/portfolio.js`.
 */
export default function ProjectCard({ project }) {
  const { title, description, technologies = [], image, githubUrl, liveUrl } = project;

  return (
    <TiltCard
      maxTilt={5}
      glowColor="rgba(168, 85, 247, 0.25)"
      className="lux-glass flex h-full flex-col rounded-[2rem] transition-colors hover:border-purple-400/40"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#060916]">
        {image ? (
          <img
            src={image}
            alt={`${title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-purple-300/45">
            <ImageIcon className="h-9 w-9" strokeWidth={1.3} aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-editorial text-2xl font-bold text-white">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300/80">{description}</p>

        {technologies.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-purple-200"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {(githubUrl || liveUrl) && (
          <div className="mt-6 flex items-center gap-5 border-t border-white/10 pt-5">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 transition-opacity hover:opacity-80"
              >
                Live Demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <Github className="h-4 w-4" />
                Source
              </a>
            )}
          </div>
        )}
      </div>
    </TiltCard>
  );
}
