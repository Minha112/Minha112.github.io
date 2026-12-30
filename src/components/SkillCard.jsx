import { useState } from 'react';
import { Code2, Database, Globe, Server, Wrench } from 'lucide-react';

const ICONS = { Code2, Database, Globe, Server, Wrench };

export default function SkillCard({ category }) {
  const [activeName, setActiveName] = useState(null);
  const active = category.items.find((item) => item.name === activeName);
  const Icon = ICONS[category.icon] || Code2;

  return (
    <article className="skill-card" style={{ '--card-accent': category.accent }}>
      <div className="skill-card-head">
        <div className="skill-icon-box" aria-hidden="true">
          <Icon size={20} />
        </div>
        <h3>{category.title}</h3>
      </div>

      <ul className="tech-grid" aria-label={`${category.title} skills`}>
        {category.items.map((item) => (
          <li key={item.name}>
            <button
              type="button"
              className={`tech-tile ${item.name === activeName ? 'is-active' : ''}`}
              style={{ '--tech-color': item.color }}
              onMouseEnter={() => setActiveName(item.name)}
              onMouseLeave={() => setActiveName(null)}
              onFocus={() => setActiveName(item.name)}
              onBlur={() => setActiveName(null)}
              onClick={() => setActiveName(item.name)}
            >
              <span className="tech-logo">
                <img src={item.logo} alt="" width="40" height="40" loading="lazy" />
              </span>
              <span className="tech-name">{item.name}</span>
            </button>
          </li>
        ))}
      </ul>

      <p className="skill-card-note" aria-live="polite">
        {active ? (
          <>
            <strong>{active.name}:</strong> {active.note}
          </>
        ) : (
          category.description
        )}
      </p>
    </article>
  );
}
