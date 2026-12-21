import { memo, useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import '../styles/Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a short subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }

  return errors;
}

function Contact({ contact, personal }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    const subject = encodeURIComponent(formData.subject.trim());
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );

    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setErrors({});
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">{contact.eyebrow}</span>
          <h2 className="section-title">{contact.heading}</h2>
          <p className="section-subtitle">{contact.subtitle}</p>
        </div>

        <div className="contact__layout">
          <aside className="glass-card contact__info reveal">
            <div>
              <h3 className="contact__info-title">Direct Channels</h3>
              <p className="contact__info-desc">
                Reach out directly via email or connect on LinkedIn and GitHub to discuss
                frontend development or data analytics opportunities.
              </p>
            </div>

            <div className="contact__channels">
              <a href={personal.social.email} className="contact__channel">
                <span className="contact__channel-icon" aria-hidden="true">
                  <Mail size={19} />
                </span>
                <div>
                  <span className="contact__channel-label">Email</span>
                  <span className="contact__channel-value">{personal.email}</span>
                </div>
              </a>

              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact__channel"
              >
                <span className="contact__channel-icon" aria-hidden="true">
                  <Linkedin size={19} />
                </span>
                <div>
                  <span className="contact__channel-label">LinkedIn</span>
                  <span className="contact__channel-value">
                    {personal.social.linkedin.replace(/^https?:\/\//, '')}
                  </span>
                </div>
              </a>

              <a
                href={personal.social.github}
                target="_blank"
                rel="noreferrer"
                className="contact__channel"
              >
                <span className="contact__channel-icon" aria-hidden="true">
                  <Github size={19} />
                </span>
                <div>
                  <span className="contact__channel-label">GitHub</span>
                  <span className="contact__channel-value">
                    {personal.social.github.replace(/^https?:\/\//, '')}
                  </span>
                </div>
              </a>
            </div>

            <p className="contact__note">{contact.note}</p>
          </aside>

          <div className="glass-card contact__form-card reveal">
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__row">
                <div className="contact__field">
                  <label htmlFor="contact-name" className="contact__label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <span id="error-name" className="contact__error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-email" className="contact__label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`contact__input ${errors.email ? 'contact__input--error' : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <span id="error-email" className="contact__error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-subject" className="contact__label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry or opportunity"
                  className={`contact__input ${errors.subject ? 'contact__input--error' : ''}`}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && (
                  <span id="error-subject" className="contact__error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message" className="contact__label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className={`contact__textarea ${errors.message ? 'contact__input--error' : ''}`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <span id="error-message" className="contact__error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {submitted && (
                <div className="contact__feedback" role="status">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>
                    Validation passed! Your default email client has been opened with your message.
                  </span>
                </div>
              )}

              <button type="submit" className="btn btn-primary contact__submit">
                <Send size={16} aria-hidden="true" />
                <span>Send via Email</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Contact);
