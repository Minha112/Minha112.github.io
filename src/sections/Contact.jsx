import { useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PROFILE } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedDraft, setSubmittedDraft] = useState(null);

  const validate = (values) => {
    const next = {};
    if (!values.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) {
      next.subject = 'Please add a subject.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedDraft(null);
      return;
    }

    setErrors({});
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    )}`;

    setSubmittedDraft({
      name: form.name.trim(),
      mailtoHref,
    });
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section section-alt" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Get in Touch"
          subtitle="Reach out directly via email, LinkedIn or GitHub, or prepare a message below."
        />

        <div className="contact-grid">
          <div className="contact-info-card">
            <h3>Contact Information</h3>
            <p>
              Feel free to connect for full-stack development opportunities, project discussions
              or collaboration.
            </p>

            <div className="contact-detail-list">
              <a href={`mailto:${PROFILE.email}`} className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <span>
                  <span className="contact-detail-label">Email</span>
                  <span className="contact-detail-value">{PROFILE.email}</span>
                </span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-detail-item"
              >
                <span className="contact-detail-icon" aria-hidden="true">
                  <Linkedin size={18} />
                </span>
                <span>
                  <span className="contact-detail-label">LinkedIn</span>
                  <span className="contact-detail-value">
                    linkedin.com/in/minha-tv-a54576372
                  </span>
                </span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-detail-item"
              >
                <span className="contact-detail-icon" aria-hidden="true">
                  <Github size={18} />
                </span>
                <span>
                  <span className="contact-detail-label">GitHub</span>
                  <span className="contact-detail-value">github.com/Minha112</span>
                </span>
              </a>

              <div className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <span>
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">{PROFILE.location}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <span id="contact-name-error" className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && (
                    <span id="contact-email-error" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What is this regarding?"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                />
                {errors.subject && (
                  <span id="contact-subject-error" className="form-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <span id="contact-message-error" className="form-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={16} aria-hidden="true" />
                <span>Prepare Email</span>
              </button>

              {submittedDraft && (
                <div className="form-status form-status--success" role="status">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600 }}>
                    <CheckCircle2 size={18} color="var(--accent-primary)" aria-hidden="true" />
                    <span>Thanks, {submittedDraft.name} — your email is ready.</span>
                  </div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Open it in your email app and press send.
                  </span>
                  <div>
                    <a href={submittedDraft.mailtoHref} className="btn btn-secondary btn-sm">
                      <Mail size={15} aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
