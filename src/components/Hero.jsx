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

        {/* Right visual: gently floating architectural system diagram */}
        <div className="lg:col-span-5 hero-stagger hero-stagger-4">
          <div
            className="surface-card hero-float-card rounded-xl p-6 sm:p-7"
            aria-hidden="true"
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className="font-mono text-[11px] uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                System Snapshot
              </span>
              <span
                className="font-mono text-[11px]"
                style={{ color: 'var(--accent)' }}
              >
                lund · se
              </span>
            </div>

            <svg
              viewBox="0 0 360 250"
              className="w-full h-auto"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Connecting paths */}
              <path
                d="M78 62 L180 125 L282 62"
                stroke="var(--border-strong)"
                strokeWidth="1.25"
              />
              <path
                d="M78 188 L180 125 L282 188"
                stroke="var(--border-strong)"
                strokeWidth="1.25"
              />
              <path
                d="M78 62 L180 125 L282 188"
                stroke="var(--accent)"
                strokeWidth="1.6"
                strokeOpacity="0.75"
                className="hero-flow"
              />
              <path
                d="M282 62 L180 125 L78 188"
                stroke="var(--accent-secondary)"
                strokeWidth="1.6"
                strokeOpacity="0.7"
                className="hero-flow"
              />

              {/* Subtle pulsing hub ring */}
              <rect
                x="124"
                y="96"
                width="112"
                height="58"
                rx="12"
                stroke="var(--accent)"
                strokeWidth="1"
                className="pulse-dot"
              />

              {/* Outer nodes */}
              <g>
                <rect
                  x="16"
                  y="38"
                  width="124"
                  height="46"
                  rx="8"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                />
                <text
                  x="78"
                  y="58"
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Kotlin / Flutter
                </text>
                <text
                  x="78"
                  y="73"
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="9"
                  fontFamily="Inter, sans-serif"
                >
                  Android · SQLite
                </text>
              </g>

              <g>
                <rect
                  x="220"
                  y="38"
                  width="124"
                  height="46"
                  rx="8"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                />
                <text
                  x="282"
                  y="58"
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  React / Web
                </text>
                <text
                  x="282"
                  y="73"
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="9"
                  fontFamily="Inter, sans-serif"
                >
                  TypeScript · UI
                </text>
              </g>

              <g>
                <rect
                  x="16"
                  y="166"
                  width="124"
                  height="46"
                  rx="8"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                />
                <text
                  x="78"
                  y="186"
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Linux / Docker
                </text>
                <text
                  x="78"
                  y="201"
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="9"
                  fontFamily="Inter, sans-serif"
                >
                  APIs · Security
                </text>
              </g>

              <g>
                <rect
                  x="220"
                  y="166"
                  width="124"
                  height="46"
                  rx="8"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                />
                <text
                  x="282"
                  y="186"
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Welfare Tech
                </text>
                <text
                  x="282"
                  y="201"
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="9"
                  fontFamily="Inter, sans-serif"
                >
                  Alarms · Care IT
                </text>
              </g>

              {/* Center hub */}
              <g>
                <rect
                  x="128"
                  y="100"
                  width="104"
                  height="50"
                  rx="10"
                  fill="var(--surface)"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                />
                <text
                  x="180"
                  y="122"
                  textAnchor="middle"
                  fill="var(--accent)"
                  fontSize="11"
                  fontWeight="500"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Omar Zarifa
                </text>
                <text
                  x="180"
                  y="138"
                  textAnchor="middle"
                  fill="var(--text-secondary)"
                  fontSize="9"
                  fontFamily="Inter, sans-serif"
                >
                  Reliable Systems
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
