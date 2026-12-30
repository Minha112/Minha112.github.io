import { Award, Database, Download, GraduationCap, MapPin, MonitorSmartphone, Server, User } from 'lucide-react';
import ContactIcons from '../components/ContactIcons';
import SectionHeading from '../components/SectionHeading';
import { EXPERIENCE, PROFILE } from '../data/profile';
import { SKILL_CATEGORIES } from '../data/skills';

const CURRENT_ROLE = EXPERIENCE.find((job) => job.period.endsWith('Present'));

const STATS = [
  { value: PROFILE.githubProjects, label: 'Projects on GitHub' },
  {
    value: new Set(SKILL_CATEGORIES.flatMap(({ items }) => items.map((item) => item.name))).size,
    label: 'Technologies',
  },
];

const FOCUS_AREAS = [
  {
    title: 'Backend',
    icon: Server,
    color: 'var(--accent-primary)',
    text: 'Django applications with authentication, clean data models and REST APIs.',
  },
  {
    title: 'Frontend',
    icon: MonitorSmartphone,
    color: 'var(--accent-secondary)',
    text: 'Responsive React interfaces built on solid HTML, CSS and JavaScript.',
  },
  {
    title: 'Data',
    icon: Database,
    color: 'var(--accent-highlight)',
    text: 'Relational databases with MySQL and PostgreSQL, connected through the Django ORM.',
  },
];

export default function About({ onDownloadCv }) {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeading
          id="about-heading"
          eyebrow="About"
          title="Developer Profile"
          subtitle="A quick overview of my background, education and focus areas."
        />

        <div className="about-grid">
          <div className="id-card-wrapper">
            <div className="id-lanyard-clip" aria-hidden="true" />
            <aside className="id-card" aria-label="Developer identity card">
              <div className="id-card-top">
                <span>Developer ID</span>
                <span>KE · IN</span>
              </div>

              <div className="id-card-avatar">
                <img
                  src={PROFILE.portrait.src}
                  alt={PROFILE.portrait.alt}
                  loading="lazy"
                  width="112"
                  height="112"
                />
              </div>

              <h3 className="id-card-name">{PROFILE.name}</h3>
              <p className="id-card-role">{PROFILE.role}</p>

              <dl className="id-card-fields">
                <div className="id-field">
                  <dt>
                    <User size={13} aria-hidden="true" />
                    Name
                  </dt>
                  <dd>{PROFILE.name}</dd>
                </div>
                <div className="id-field">
                  <dt>
                    <MapPin size={13} aria-hidden="true" />
                    Location
                  </dt>
                  <dd>{PROFILE.location}</dd>
                </div>
                <div className="id-field">
                  <dt>
                    <GraduationCap size={13} aria-hidden="true" />
                    Education
                  </dt>
                  <dd>{PROFILE.educationShort}</dd>
                </div>
                <div className="id-field">
                  <dt>
                    <Award size={13} aria-hidden="true" />
                    CGPA
                  </dt>
                  <dd className="id-field-cgpa">{PROFILE.cgpa}</dd>
                </div>
              </dl>

              <div className="id-card-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={onDownloadCv}
                >
                  <Download size={15} aria-hidden="true" />
                  <span>{PROFILE.cv.label}</span>
                </button>
                <ContactIcons />
              </div>
            </aside>
          </div>

          <div className="about-content">
            {CURRENT_ROLE && (
              <p className="about-current">
                <span className="about-current-dot" aria-hidden="true" />
                <span>
                  Currently <strong>{CURRENT_ROLE.role}</strong> at {CURRENT_ROLE.company}
                </span>
              </p>
            )}

            <h3 className="about-headline">
              {PROFILE.about.headline} <span>{PROFILE.about.headlineAccent}</span>
            </h3>

            {PROFILE.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="about-summary">
                {paragraph}
              </p>
            ))}

            <dl className="about-stats">
              {STATS.map(({ value, label }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <ul className="about-focus-grid" aria-label="What I do">
              {FOCUS_AREAS.map(({ title, icon: Icon, color, text }) => (
                <li key={title} className="about-focus-card" style={{ '--focus-color': color }}>
                  <span className="about-focus-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
