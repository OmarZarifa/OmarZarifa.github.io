import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { contactData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';

const SOCIAL_ICONS = {
  Github,
  Linkedin,
};

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { ref, isVisible } = useReveal();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-20 sm:py-24 reveal ${isVisible ? 'is-visible' : ''}`}
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index={contactData.index}
          title={contactData.title}
          subtitle={contactData.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 surface-card rounded-xl p-6 sm:p-8">
            <p
              className="text-sm sm:text-base leading-relaxed max-w-xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              {contactData.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contactData.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-text)',
                }}
              >
                <Mail size={16} />
                {contactData.email}
              </a>

              <button
                id="copy-email-btn"
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                {copied ? <Check size={15} style={{ color: 'var(--accent)' }} /> : <Copy size={15} />}
                <span>{copied ? 'Copied' : 'Copy email'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            {contactData.links.map((link) => {
              const Icon = SOCIAL_ICONS[link.icon] || ArrowUpRight;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card rounded-lg p-5 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="w-10 h-10 rounded-md inline-flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        color: 'var(--accent)',
                      }}
                    >
                      <Icon size={18} />
                    </span>
                    <div>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {link.label}
                      </p>
                      <p
                        className="font-mono text-xs mt-0.5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {link.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: 'var(--text-muted)' }}
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
