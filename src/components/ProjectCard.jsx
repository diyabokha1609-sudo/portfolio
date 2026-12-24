import { ArrowUpRight, Github, Image as ImageIcon } from 'lucide-react';

/**
 * Reusable ProjectCard component for future projects added to
 * `PROJECTS` in `src/data/portfolio.js`.
 */
export default function ProjectCard({ project }) {
  const {
    title,
    description,
    technologies = [],
    image,
    githubUrl,
    liveUrl,
    category,
    status,
  } = project;

  return (
    <article className="glass-card group flex h-full flex-col overflow-hidden rounded-3xl hover:-translate-y-1">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-purple-500/15 bg-purple-950/10 dark:bg-[#0D0D16]">
        {image ? (
          <img
            src={image}
            alt={`${title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-purple-400/60">
            <ImageIcon className="h-9 w-9" strokeWidth={1.4} aria-hidden="true" />
          </div>
        )}

        {(category || status) && (
          <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
            {category && (
              <span className="rounded-full border border-white/20 bg-black/60 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-md">
                {category}
              </span>
            )}
            {status && (
              <span className="rounded-full bg-purple-600 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white">
                {status}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-[#111118] dark:text-[#F4F3F8]">
          {title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {description}
        </p>

        {technologies.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-purple-500/20 bg-purple-500/[0.07] px-2.5 py-1 font-mono text-[11px] text-purple-700 dark:border-purple-400/25 dark:text-purple-200"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {(githubUrl || liveUrl) && (
          <div className="mt-6 flex items-center gap-4 border-t border-purple-500/15 pt-4">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-600 transition-opacity hover:opacity-80 dark:text-purple-300"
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
                className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-[#111118] dark:text-neutral-400 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
                Source Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
