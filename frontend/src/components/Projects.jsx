import { memo } from 'react';
import { Check, ExternalLink, Github } from 'lucide-react';
import '../styles/Projects.css';

function Projects({ projects }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">{projects.eyebrow}</span>
          <h2 className="section-title">{projects.heading}</h2>
          <p className="section-subtitle">{projects.subtitle}</p>
        </div>

        <div className="projects__grid">
          {projects.items.map((project) => (
            <article key={project.id} className="glass-card project-card reveal">
              <div className="project-card__media">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="project-card__image"
                  width="896"
                  height="504"
                  loading="lazy"
                  decoding="async"
                />
                <span className="project-card__category">{project.category}</span>
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                <ul className="project-card__highlights">
                  {project.highlights.map((point) => (
                    <li key={point} className="project-card__highlight">
                      <Check size={15} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-card__tech" aria-label="Technologies used">
                  {project.tech.map((badge) => (
                    <span key={badge} className="project-card__badge">
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Projects);
