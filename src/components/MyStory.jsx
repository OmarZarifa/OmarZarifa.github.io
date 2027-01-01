import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { storyData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';

const ICONS = {
  HeartHandshake,
  Cpu,
  GraduationCap,
  Code2,
  Layers,
};

const ACCENT_STYLES = {
  emerald: {
    color: 'var(--accent)',
    soft: 'var(--accent-soft)',
    glow: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 72%)',
  },
  sky: {
    color: 'var(--accent-secondary)',
    soft: 'var(--sky-soft)',
    glow: 'radial-gradient(circle, var(--sky-soft) 0%, transparent 72%)',
  },
  amber: {
    color: 'var(--amber)',
    soft: 'var(--amber-soft)',
    glow: 'radial-gradient(circle, var(--amber-soft) 0%, transparent 72%)',
  },
  dual: {
    color: 'var(--accent)',
    soft: 'linear-gradient(135deg, var(--accent-soft), var(--sky-soft))',
    glow: 'radial-gradient(circle, var(--sky-soft) 0%, var(--accent-soft) 45%, transparent 76%)',
  },
};

export function MyStory() {
  const { chapters } = storyData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const { ref, isVisible } = useReveal();

  const total = chapters.length;
  const current = chapters[activeIndex];
  const Icon = ICONS[current.icon] || Layers;
  const accent = ACCENT_STYLES[current.accent] || ACCENT_STYLES.emerald;
  const progressPct = total > 1 ? (activeIndex / (total - 1)) * 100 : 100;
  const isLast = activeIndex === total - 1;

  const goTo = (index) => {
    if (index === activeIndex || index < 0 || index >= total) return;
    setDirection(index > activeIndex ? 'next' : 'prev');
    setActiveIndex(index);
  };

  const handleNext = () => {
    if (isLast) {
      setDirection('prev');
      setActiveIndex(0);
    } else {
      setDirection('next');
      setActiveIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (activeIndex === 0) return;
    setDirection('prev');
    setActiveIndex((prev) => prev - 1);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (!isLast) goTo(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (activeIndex > 0) goTo(activeIndex - 1);
    }
  };

  return (
    <section
      id="story"
      ref={ref}
      onKeyDown={handleKeyDown}
      className={`relative py-20 sm:py-24 overflow-hidden reveal ${
        isVisible ? 'is-visible' : ''
      }`}
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index={storyData.index}
          title={storyData.title}
          subtitle={storyData.subtitle}
        />

        {/* Interactive chapter timeline bar */}
        <div className="relative mb-8 sm:mb-10">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-[19px] left-[10%] right-[10%] h-[2px] rounded-full"
            style={{ backgroundColor: 'var(--border)' }}
          />
          {/* Animated filled track */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-[19px] left-[10%] h-[2px] rounded-full transition-[width] duration-500 ease-out"
            style={{
              width: `calc(80% * ${progressPct / 100})`,
              background:
                'linear-gradient(90deg, var(--accent) 0%, var(--accent-secondary) 100%)',
            }}
          />

          <div
            role="tablist"
            aria-label="Story chapters"
            className="relative grid grid-cols-5 gap-2"
          >
            {chapters.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              const isDone = idx < activeIndex;
              return (
                <button
                  key={chapter.id}
                  id={`story-tab-${chapter.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`story-panel-${chapter.id}`}
                  onClick={() => goTo(idx)}
                  className="flex flex-col items-center gap-2 group cursor-pointer focus-visible:outline-offset-4"
                >
                  <span
                    className="w-10 h-10 rounded-full inline-flex items-center justify-center font-mono text-xs font-medium transition-all duration-300"
                    style={{
                      backgroundColor: isActive
                        ? 'var(--accent)'
                        : isDone
                          ? 'var(--bg-elevated)'
                          : 'var(--surface)',
                      color: isActive
                        ? 'var(--accent-text)'
                        : isDone
                          ? 'var(--accent)'
                          : 'var(--text-muted)',
                      border: isActive
                        ? '2px solid var(--accent)'
                        : isDone
                          ? '1.5px solid var(--accent)'
                          : '1px solid var(--border-strong)',
                      transform: isActive ? 'scale(1.12)' : 'scale(1)',
                      boxShadow: isActive ? '0 0 0 6px var(--accent-soft)' : 'none',
                    }}
                  >
                    {chapter.step}
                  </span>
                  <span
                    className="hidden sm:block text-xs font-medium text-center transition-colors duration-200"
                    style={{
                      color: isActive
                        ? 'var(--text-primary)'
                        : isDone
                          ? 'var(--text-secondary)'
                          : 'var(--text-muted)',
                    }}
                  >
                    {chapter.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active chapter stage */}
        <div className="surface-card rounded-2xl overflow-hidden relative">
          {/* Dynamic chapter glow wash */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -left-24 w-80 h-80 rounded-full pointer-events-none transition-all duration-700"
            style={{ background: accent.glow }}
          />

          <div
            key={current.id}
            id={`story-panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`story-tab-${current.id}`}
            className={`relative p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center ${
              direction === 'next' ? 'story-enter-next' : 'story-enter-prev'
            }`}
          >
            {/* Left chapter photo & caption */}
            <figure className="lg:col-span-5 group">
              <div
                className="relative aspect-[4/3] rounded-xl overflow-hidden"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-strong)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(9, 13, 18, 0.72) 0%, transparent 100%)',
                  }}
                />
                <span
                  className="absolute top-3 left-3 font-mono text-[11px] px-2.5 py-1 rounded-md backdrop-blur-sm"
                  style={{
                    backgroundColor: 'rgba(9, 13, 18, 0.72)',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                    color: '#f1f5f9',
                  }}
                >
                  {current.period}
                </span>
                <span
                  className="absolute bottom-3 left-3 w-8 h-8 rounded-lg inline-flex items-center justify-center backdrop-blur-sm"
                  style={{
                    backgroundColor: 'rgba(9, 13, 18, 0.72)',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                    color: accent.color,
                  }}
                >
                  <Icon size={16} />
                </span>
              </div>
              <figcaption
                className="mt-2.5 text-xs font-medium text-center"
                style={{ color: 'var(--text-secondary)' }}
              >
                {current.imageCaption}
              </figcaption>
            </figure>

            {/* Right chapter narrative */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                <p
                  className="font-mono text-xs uppercase tracking-wider"
                  style={{ color: accent.color }}
                >
                  {current.location}
                </p>
                <span
                  className="font-mono text-[11px]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Chapter {current.step} of 0{total}
                </span>
              </div>

              <h3
                className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug"
                style={{ color: 'var(--text-primary)' }}
              >
                {current.title}
              </h3>

              <p
                className="mt-4 text-sm sm:text-base leading-relaxed max-w-2xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                {current.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                {current.takeaways.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs px-2.5 py-1 rounded-md"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p
                className="mt-5 font-mono text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                {current.highlight}
              </p>
            </div>
          </div>

          {/* Controls footer */}
          <div
            className="relative px-6 sm:px-9 py-4 flex flex-wrap items-center justify-between gap-3"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderTop: '1px solid var(--border)',
            }}
          >
            <button
              id="story-prev-btn"
              type="button"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-150 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <ArrowLeft size={15} />
              Previous
            </button>

            {/* Mobile step dots */}
            <div className="flex sm:hidden items-center gap-1.5" aria-hidden="true">
              {chapters.map((chapter, idx) => (
                <span
                  key={chapter.id}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: idx === activeIndex ? '20px' : '6px',
                    backgroundColor:
                      idx === activeIndex ? 'var(--accent)' : 'var(--border-strong)',
                  }}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              {isLast && (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-opacity hover:opacity-85"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  Say hello
                </a>
              )}

              <button
                id="story-next-btn"
                type="button"
                onClick={handleNext}
                className="cta-primary inline-flex items-center gap-2 px-5 py-2 rounded-md text-sm font-medium cursor-pointer"
              >
                {isLast ? (
                  <>
                    <RotateCcw size={15} />
                    Replay Story
                  </>
                ) : (
                  <>
                    Next Chapter
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
