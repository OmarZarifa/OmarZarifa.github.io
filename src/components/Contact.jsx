import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Send,
} from 'lucide-react';
import { contactData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';

const SOCIAL_ICONS = {
  Github,
  Linkedin,
};

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', botcheck: false });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const { ref, isVisible } = useReveal();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botcheck) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(contactData.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: contactData.web3formsKey,
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          subject: `Portfolio message from ${form.name.trim()}`,
          from_name: 'omarzarifa.github.io',
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Could not send message. Please try again.');
      }

      setStatus('success');
      setForm({ name: '', email: '', message: '', botcheck: false });
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Something went wrong while sending your message. Please try again.'
      );
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`relative py-20 sm:py-24 overflow-hidden reveal ${
        isVisible ? 'is-visible' : ''
      }`}
      style={{ borderTop: '1px solid var(--border)' }}
    >
      {/* Subtle ambient background wash */}
      <div
        className="ambient-orb ambient-orb-teal"
        style={{ bottom: '-140px', right: '-80px' }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index={contactData.index}
          title={contactData.title}
          subtitle={contactData.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 surface-card rounded-xl p-6 sm:p-8">
            <p
              className="text-sm sm:text-base leading-relaxed mb-6"
              style={{ color: 'var(--text-secondary)' }}
            >
              {contactData.description}
            </p>

            {status === 'success' ? (
              <div
                className="rounded-lg p-6 text-center"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  border: '1px solid var(--accent)',
                }}
              >
                <CheckCircle2
                  size={28}
                  className="mx-auto mb-3"
                  style={{ color: 'var(--accent)' }}
                />
                <h3
                  className="text-base font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Message sent
                </h3>
                <p
                  className="text-sm mt-1.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Thanks for reaching out. I will get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-5 px-4 py-2 rounded-md text-xs font-medium cursor-pointer transition-opacity hover:opacity-85"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot spam protection */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={form.botcheck}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider mb-1.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="form-input w-full rounded-md px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider mb-1.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="form-input w-full rounded-md px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider mb-1.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="form-input w-full rounded-md px-3.5 py-2.5 text-sm resize-y min-h-[120px]"
                  />
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-md px-3.5 py-2.5 text-xs"
                    style={{
                      backgroundColor: 'var(--amber-soft)',
                      border: '1px solid var(--amber)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <AlertCircle size={15} className="shrink-0 mt-0.5" style={{ color: 'var(--amber)' }} />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="pt-1">
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={status === 'submitting'}
                    className="cta-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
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
                      className="w-10 h-10 rounded-md inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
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
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
