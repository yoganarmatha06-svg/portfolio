import { memo } from 'react';
import { Code2, GraduationCap, Smartphone, Workflow } from 'lucide-react';
import '../styles/About.css';

const HIGHLIGHT_ICONS = {
  GraduationCap,
  Code2,
  Smartphone,
  Workflow,
};

function About({ about }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">{about.eyebrow}</span>
          <h2 className="section-title">{about.heading}</h2>
        </div>

        <div className="about__grid">
          <article className="glass-card about__card reveal">
            <p className="about__lead">{about.summary}</p>

            <ul className="about__highlights">
              {about.highlights.map((item) => {
                const Icon = HIGHLIGHT_ICONS[item.iconName] || Code2;
                return (
                  <li key={item.id} className="about__highlight-pill">
                    <Icon size={16} aria-hidden="true" />
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </article>

          <div className="about__media reveal">
            <div className="about__image-wrap">
              <img
                src={about.image}
                alt="Full Stack Web and Mobile App Development"
                className="about__image"
                width="761"
                height="748"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(About);
