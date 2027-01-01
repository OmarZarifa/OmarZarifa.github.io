import { useState } from 'react';
import { projectCategories, projectsData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { ref, isVisible } = useReveal();

  const filtered =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  const [leadProject, ...restProjects] = filtered;
  const showLeadLayout = selectedCategory === 'All' && leadProject?.featured;

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-20 sm:py-24 reveal ${isVisible ? 'is-visible' : ''}`}
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="[&>div]:mb-0">
            <SectionHeading
              index="03"
              title="Projects"
              subtitle="Selected software, mobile, and data projects from GitHub and university work."
            />
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150 cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                    color: active ? 'var(--accent-text)' : 'var(--text-secondary)',
                    border: active ? '1px solid var(--accent)' : '1px solid var(--border)',
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {showLeadLayout ? (
          <div className="space-y-6">
            <div className="stagger-item" style={{ '--stagger-index': 0 }}>
              <ProjectCard project={leadProject} featuredLayout />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {restProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className="stagger-item h-full"
                  style={{ '--stagger-index': idx + 1 }}
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((project, idx) => (
              <div
                key={project.id}
                className="stagger-item h-full"
                style={{ '--stagger-index': idx }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
