import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';

export default function CaseStudy({ project }) {
  const [active, setActive] = useState(0);
  const { id, title, kind, shortDescription, technologies, githubUrl, features } = project;

  return (
    <article className="case-study" aria-labelledby={`${id}-title`}>
      <header className="case-head">
        <div>
          <h3 id={`${id}-title`} className="case-title">
            {title}
          </h3>
          <p className="case-kind">{kind}</p>
        </div>
        <div className="case-intro">
          <p>{shortDescription}</p>
          <ul className="project-tech" aria-label="Technologies">
            {technologies.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <Github size={16} aria-hidden="true" />
              <span>View code</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      <div className="case-body">
        <div className="case-screen">
          {features.map((feature, index) => (
            <img
              key={feature.image}
              src={feature.image}
              alt={feature.alt}
              width="1600"
              height="738"
              loading="lazy"
              decoding="async"
              className={index === active ? 'is-active' : undefined}
            />
          ))}
        </div>

        <ul className="case-features" aria-label={`${title} features`}>
          {features.map((feature, index) => (
            <li key={feature.title}>
              <button
                type="button"
                className={`case-feature ${index === active ? 'is-active' : ''}`}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
              >
                <span className="case-feature-title">{feature.title}</span>
                <span className="case-feature-text">{feature.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
