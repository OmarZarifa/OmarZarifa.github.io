import { Code2, Database, Server, Smartphone } from 'lucide-react';

const ICONS = {
  Code2,
  Smartphone,
  Database,
  Server,
};

export function SkillCard({ category }) {
  const Icon = ICONS[category.icon] || Code2;

  return (
    <article className="surface-card rounded-lg p-6 flex flex-col h-full">
      <div className="flex items-center gap-3 mb-3">
        <span
          className="w-9 h-9 rounded-md inline-flex items-center justify-center shrink-0"
          style={{
            backgroundColor: 'var(--accent-soft)',
            color: 'var(--accent)',
          }}
        >
          <Icon size={18} />
        </span>
        <h3
          className="text-base font-semibold"
          style={{ color: 'var(--text-primary)' }}
        >
          {category.title}
        </h3>
      </div>

      <p
        className="text-sm leading-relaxed mb-5"
        style={{ color: 'var(--text-secondary)' }}
      >
        {category.description}
      </p>

      <ul className="flex flex-wrap gap-2 mt-auto">
        {category.items.map((skill) => (
          <li
            key={skill}
            className="font-mono text-xs px-2.5 py-1 rounded-md"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}
