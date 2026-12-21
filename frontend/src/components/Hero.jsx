import { memo } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import '../styles/Hero.css';

function Hero({ personal }) {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content reveal is-visible">
          <div className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{personal.availability}</span>
          </div>

          <p className="hero__greeting">{personal.greeting}</p>
          <h1 className="hero__name">{personal.name}</h1>
          <h2 className="hero__title">{personal.title}</h2>
          <p className="hero__intro" style={{ whiteSpace: 'pre-line' }}>
            {personal.heroIntro}
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              <span>View My Work</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              className="btn btn-secondary"
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero__socials" aria-label="Social links">
            <span className="hero__socials-label">Connect:</span>
            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
            <a
              href={personal.social.github}
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Github size={18} aria-hidden="true" />
            </a>
            <a
              href={personal.social.email}
              className="hero__social-link"
              aria-label="Send email"
              title="Email"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero__visual reveal is-visible">
          <div className="hero__backdrop-glow" aria-hidden="true" />
          <div className="hero__orbit">
            <div className="hero__image-frame">
              <img
                src={personal.profileImage}
                alt={`${personal.name} portrait`}
                className="hero__image"
                width="680"
                height="680"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="hero__badge">
              <Sparkles size={14} className="hero__badge-icon" aria-hidden="true" />
              <span>Full Stack • Mobile Apps</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Hero);
