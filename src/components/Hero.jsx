import { ArrowDownRight, Github, Linkedin, MessageSquare } from 'lucide-react';
import { heroData, siteConfig } from '../data/portfolioData';

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden"
    >
      {/* Ambient teal & sky washes */}
      <div
        className="ambient-orb ambient-orb-teal"
        style={{ top: '-120px', left: '-120px' }}
        aria-hidden="true"
      />
      <div
        className="ambient-orb ambient-orb-sky"
        style={{ top: '40px', right: '-140px' }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left copy */}
        <div className="lg:col-span-7">
          <p
            className="hero-stagger hero-stagger-1 font-mono text-xs tracking-wider uppercase mb-5"
            style={{ color: 'var(--accent)' }}
          >
            {heroData.eyebrow}
          </p>

          <h1
            className="hero-stagger hero-stagger-2 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]"
            style={{ color: 'var(--text-primary)' }}
          >
            {heroData.name}
          </h1>

          <p
            className="hero-stagger hero-stagger-3 mt-3 text-xl sm:text-2xl font-medium tracking-tight"
            style={{ color: 'var(--accent-secondary)' }}
          >
            {heroData.title}
          </p>

          <p
            className="hero-stagger hero-stagger-4 mt-6 text-base sm:text-lg leading-relaxed max-w-2xl"
            style={{ color: 'var(--text-secondary)' }}
          >
            {heroData.intro}
          </p>

          <div className="hero-stagger hero-stagger-5 mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={heroData.primaryCta.href}
              className="cta-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium"
            >
              {heroData.primaryCta.label}
              <ArrowDownRight size={16} />
            </a>

            <a
              href={heroData.secondaryCta.href}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              {heroData.secondaryCta.label}
            </a>

            <div className="flex items-center gap-2 ml-1">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <Github size={17} />
              </a>
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <Linkedin size={17} />
              </a>
              <a
                href="#contact"
                aria-label="Jump to contact form"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <MessageSquare size={17} />
              </a>
            </div>
          </div>

          <dl
            className="hero-stagger hero-stagger-5 mt-12 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-5"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            {heroData.highlights.map((item) => (
              <div key={item.label}>
                <dt
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {item.label}
                </dt>
                <dd
                  className="mt-1 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right visual: editorial portrait showcase */}
        <div className="lg:col-span-5 hero-stagger hero-stagger-4">
          <div className="relative max-w-[360px] sm:max-w-[380px] mx-auto lg:ml-auto group">
            {/* Subtle architectural offset accent frame */}
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 inset-0 rounded-2xl pointer-events-none transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1"
              style={{
                border: '1px solid var(--border-strong)',
                background: 'linear-gradient(145deg, var(--accent-soft), var(--sky-soft))',
              }}
            />

            <div
              className="relative surface-card aspect-[4/5] rounded-2xl overflow-hidden"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <img
                src={heroData.portrait}
                alt={heroData.portraitAlt}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle bottom scrim for crisp caption legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(9, 13, 18, 0.82) 0%, rgba(9, 13, 18, 0.25) 55%, transparent 100%)',
                }}
              />

              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#f1f5f9] leading-tight">
                    {siteConfig.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#cbd5e1] mt-0.5">
                    {siteConfig.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
