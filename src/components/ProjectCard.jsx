import { ArrowUpRight, Github } from 'lucide-react';

export function ProjectCard({ project, featuredLayout = false }) {
  return (
    <article
      className={`surface-card rounded-xl overflow-hidden flex flex-col group ${
        featuredLayout ? 'md:grid md:grid-cols-12 md:gap-0' : 'h-full'
      }`}
    >
      {/* Preview image */}
      <div
        className={`relative overflow-hidden ${
          featuredLayout ? 'md:col-span-7 aspect-video md:aspect-auto' : 'aspect-video'
        }`}
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderBottom: featuredLayout ? undefined : '1px solid var(--border)',
        }}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      {/* Content */}
      <div
        className={`p-5 sm:p-6 flex flex-col ${
          featuredLayout ? 'md:col-span-5 md:justify-between md:border-l' : 'flex-1'
        }`}
        style={featuredLayout ? { borderColor: 'var(--border)' } : undefined}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span
              className="font-mono text-[11px]"
              style={{ color: 'var(--text-muted)' }}
            >
              {project.period}
            </span>
            {project.featured && (
              <span
                className="font-mono text-[11px] px-2 py-0.5 rounded"
                style={{
                  backgroundColor: 'var(--amber-soft)',
                  color: 'var(--amber)',
                }}
              >
                Featured
              </span>
            )}
          </div>

          <h3
            className="text-lg sm:text-xl font-semibold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {project.title}
          </h3>
          <p
            className="text-xs font-medium mt-0.5"
            style={{ color: 'var(--accent)' }}
          >
            {project.subtitle}
          </p>

          <p
            className="text-sm leading-relaxed mt-3"
            style={{ color: 'var(--text-secondary)' }}
          >
            {project.description}
          </p>
        </div>

        <div className="mt-5 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
          <ul className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map((item) => (
              <li
                key={item}
                className="font-mono text-[11px] px-2 py-0.5 rounded"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-80"
                style={{ color: 'var(--text-primary)' }}
              >
                <Github size={15} />
                Source Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium transition-colors hover:opacity-80"
                style={{ color: 'var(--accent)' }}
              >
                Live Demo
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
