import { Coffee, Compass, HardDrive, Languages, Wrench } from 'lucide-react';

const ICONS = {
  HardDrive,
  Languages,
  Wrench,
  Coffee,
  Compass,
};

export function HobbyCard({ hobby }) {
  const Icon = ICONS[hobby.icon] || Compass;

  return (
    <article className="surface-card rounded-lg p-5 sm:p-6 flex items-start gap-4 h-full">
      <span
        className="w-10 h-10 rounded-md inline-flex items-center justify-center shrink-0 mt-0.5"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border)',
          color: 'var(--accent)',
        }}
      >
        <Icon size={18} />
      </span>
      <div>
        <h3
          className="text-base font-semibold"
          style={{ color: 'var(--text-primary)' }}
        >
          {hobby.name}
        </h3>
        <p
          className="text-sm leading-relaxed mt-1.5"
          style={{ color: 'var(--text-secondary)' }}
        >
          {hobby.description}
        </p>
      </div>
    </article>
  );
}
