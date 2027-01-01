import { hobbiesData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { HobbyCard } from './HobbyCard';
import { SectionHeading } from './SectionHeading';

export function Hobbies() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="hobbies"
      ref={ref}
      className={`py-20 sm:py-24 reveal ${isVisible ? 'is-visible' : ''}`}
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="04"
          title="Hobbies & Interests"
          subtitle="A few things I spend time on outside regular work and coursework."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {hobbiesData.map((hobby, idx) => (
            <div
              key={hobby.id}
              className="stagger-item h-full"
              style={{ '--stagger-index': idx }}
            >
              <HobbyCard hobby={hobby} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
