import { memo, useCallback, useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import '../styles/Navbar.css';

function Navbar({ personal, navLinks, activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = null;
    const updateScroll = () => {
      rafId = null;
      const scrolled = window.scrollY > 18;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__logo" onClick={handleLinkClick}>
          <span className="navbar__logo-mark" aria-hidden="true">
            {personal.initials}
          </span>
          <span className="navbar__logo-text">{personal.name}</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="navbar__menu">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a
            href={personal.resumeUrl}
            download={personal.resumeFileName}
            className="btn btn-primary navbar__resume-btn"
          >
            <Download size={16} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`navbar__mobile ${mobileOpen ? 'navbar__mobile--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        {navLinks.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          );
        })}
        <a
          href={personal.resumeUrl}
          download={personal.resumeFileName}
          className="btn btn-primary navbar__mobile-cta"
          onClick={handleLinkClick}
        >
          <Download size={16} aria-hidden="true" />
          <span>Download Resume</span>
        </a>
      </div>
    </header>
  );
}

export default memo(Navbar);
