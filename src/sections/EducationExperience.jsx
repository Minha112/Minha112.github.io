import { BookOpen, Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EDUCATION, EXPERIENCE, PROFILE, TRAINING } from '../data/profile';

export default function EducationExperience() {
  return (
    <section
      id="education-experience"
      className="section section-alt"
      aria-labelledby="background-heading"
    >
      <div className="container">
        <SectionHeading
          id="background-heading"
          eyebrow="Education & Experience"
          title="Background & Training"
          subtitle="Academic foundation, internship experience and structured training."
        />

        <div className="background-layout">
          <figure className="illustration-card" style={{ margin: 0 }}>
            <img
              src={PROFILE.illustration.src}
              alt={PROFILE.illustration.alt}
              loading="lazy"
              width="600"
              height="720"
            />
            <figcaption className="illustration-caption">
              <Sparkles size={15} aria-hidden="true" />
              Always learning, always building
            </figcaption>
          </figure>

          <div className="background-columns">
            <div>
              <h3 className="bg-group-title">
                <GraduationCap size={20} aria-hidden="true" />
                Education
              </h3>
              <div className="info-stack">
                {EDUCATION.map((item) => (
                  <article key={item.degree} className="info-card">
                    <div className="info-card-top">
                      <h4>{item.degree}</h4>
                      <span className="chip">{item.period}</span>
                    </div>
                    <p className="info-card-org">{item.institution}</p>
                    <span className="chip chip-accent">{item.highlight}</span>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h3 className="bg-group-title">
                <Briefcase size={20} aria-hidden="true" />
                Experience
              </h3>
              <div className="info-stack">
                {EXPERIENCE.map((item) => (
                  <article key={`${item.role}-${item.company}`} className="info-card">
                    <div className="info-card-top">
                      <h4>{item.role}</h4>
                      <span className="chip">{item.period}</span>
                    </div>
                    <p className="info-card-org">{item.company}</p>
                    {item.note && <p className="info-card-note">{item.note}</p>}
                    <ul className="info-card-list">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h3 className="bg-group-title">
                <BookOpen size={20} aria-hidden="true" />
                Training
              </h3>
              <div className="info-stack">
                {TRAINING.map((item) => (
                  <article key={item.title} className="info-card">
                    <div className="info-card-top">
                      <h4>{item.title}</h4>
                      <span className="chip">{item.period}</span>
                    </div>
                    <p className="info-card-org">{item.program}</p>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      {item.provider}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
