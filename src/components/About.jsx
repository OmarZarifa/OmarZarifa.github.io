import {
  aboutData,
  educationData,
  experienceData,
  languagesData,
} from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';

export function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-20 sm:py-24 reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index={aboutData.index}
          title={aboutData.title}
          subtitle={aboutData.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative */}
          <div className="lg:col-span-5 space-y-4">
            {aboutData.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {paragraph}
              </p>
            ))}

            {/* Languages compact strip */}
            <div
              className="pt-6 mt-6"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <h3
                className="font-mono text-xs uppercase tracking-wider mb-3"
                style={{ color: 'var(--text-muted)' }}
              >
                Languages
              </h3>
              <ul className="grid grid-cols-2 gap-2.5">
                {languagesData.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between px-3 py-2 rounded-md text-xs"
                    style={{
                      backgroundColor: 'var(--surface)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <span
                      className="font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {lang.name}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>
                      {lang.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Experience & Education */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h3
                className="font-mono text-xs uppercase tracking-wider mb-4"
                style={{ color: 'var(--text-muted)' }}
              >
                Experience
              </h3>
              <div className="space-y-4">
                {experienceData.map((item) => (
                  <article
                    key={`${item.company}-${item.period}`}
                    className="surface-card rounded-lg p-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h4
                        className="text-base font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {item.role}
                      </h4>
                      <span
                        className="font-mono text-xs shrink-0"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {item.period}
                      </span>
                    </div>
                    <p
                      className="text-sm mt-0.5 font-medium"
                      style={{ color: 'var(--accent)' }}
                    >
                      {item.company} · {item.location}
                    </p>
                    <p
                      className="text-sm mt-2.5 leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.summary}
                    </p>
                    <ul className="flex flex-wrap gap-1.5 mt-3.5">
                      {item.stack.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono text-[11px] px-2 py-0.5 rounded"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            color: 'var(--text-secondary)',
                            border: '1px solid var(--border)',
                          }}
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h3
                className="font-mono text-xs uppercase tracking-wider mb-4"
                style={{ color: 'var(--text-muted)' }}
              >
                Education
              </h3>
              <div className="space-y-3">
                {educationData.map((edu) => (
                  <article
                    key={edu.degree}
                    className="surface-card rounded-lg p-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h4
                        className="text-sm font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {edu.degree}
                      </h4>
                      <span
                        className="font-mono text-xs shrink-0"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {edu.period}
                      </span>
                    </div>
                    <p
                      className="text-xs font-medium mt-0.5"
                      style={{ color: 'var(--accent)' }}
                    >
                      {edu.school}
                    </p>
                    <p
                      className="text-xs mt-1.5 leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {edu.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
