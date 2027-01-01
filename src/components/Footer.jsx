import { ArrowUp, Github, Linkedin, MessageSquare } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';

export function Footer() {
  return (
    <footer
      className="py-10"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            © {siteConfig.copyrightYear} {siteConfig.name}
          </p>
          <p
            className="font-mono text-xs mt-0.5"
            style={{ color: 'var(--text-muted)' }}
          >
            {siteConfig.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-md transition-colors hover:opacity-80"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Github size={16} />
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-md transition-colors hover:opacity-80"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Linkedin size={16} />
          </a>
          <a
            href="#contact"
            aria-label="Contact form"
            className="p-2 rounded-md transition-colors hover:opacity-80"
            style={{ color: 'var(--text-secondary)' }}
          >
            <MessageSquare size={16} />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md font-mono text-xs transition-colors"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
            }}
          >
            Top
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
