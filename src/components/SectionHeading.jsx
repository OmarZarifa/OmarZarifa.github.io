export function SectionHeading({ index, title, subtitle }) {
  return (
    <div className="mb-10 sm:mb-12">
      <p
        className="font-mono text-xs uppercase tracking-wider mb-2.5"
        style={{ color: 'var(--accent)' }}
      >
        {index} / {title}
      </p>
      <h2
        className="text-2xl sm:text-3xl font-semibold tracking-tight"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-2.5 text-base max-w-2xl leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
