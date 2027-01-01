import { skillCategories } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';
import { SkillCard } from './SkillCard';

export function Skills() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-20 sm:py-24 reveal ${isVisible ? 'is-visible' : ''}`}
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="02"
          title="Skills"
          subtitle="Technologies and care-IT platforms I've worked with across development roles, university projects, and Lunds kommun."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillCategories.map((category, idx) => (
            <div
              key={category.id}
              className="stagger-item h-full"
              style={{ '--stagger-index': idx }}
            >
              <SkillCard category={category} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
