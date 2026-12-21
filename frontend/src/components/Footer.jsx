import { memo } from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import '../styles/Footer.css';

function Footer({ personal, navLinks, footer }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              <span className="footer__logo-mark" aria-hidden="true">
                {personal.initials}
              </span>
              <span>{personal.name}</span>
            </a>
            <p className="footer__tagline">{footer.tagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="footer__nav">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="footer__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer__socials" aria-label="Footer social links">
            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="footer__social-btn"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} aria-hidden="true" />
            </a>
            <a
              href={personal.social.github}
              target="_blank"
              rel="noreferrer"
              className="footer__social-btn"
              aria-label="GitHub"
            >
              <Github size={17} aria-hidden="true" />
            </a>
            <a
              href={personal.social.email}
              className="footer__social-btn"
              aria-label="Email"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {currentYear} {footer.copyrightName}. All rights reserved.
          </p>

          <button type="button" onClick={scrollToTop} className="footer__top-btn">
            <ArrowUp size={15} aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
