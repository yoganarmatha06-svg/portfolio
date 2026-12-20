import { Code2, GraduationCap, Lightbulb, TrendingUp } from 'lucide-react';
import '../styles/About.css';

const PILLAR_ICONS = {
  GraduationCap,
  Code2,
  Lightbulb,
  TrendingUp,
};

function About({ about }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">{about.eyebrow}</span>
          <h2 className="section-title">{about.heading}</h2>
        </div>

        <div className="about__layout">
          <article className="glass-card about__story reveal">
            <p className="about__lead">{about.summary}</p>
            <p className="about__body">{about.secondarySummary}</p>

            <div className="about__meta">
              <span className="about__meta-pill">
                <GraduationCap size={16} aria-hidden="true" />
                <span>MCA • Kalasalingam University</span>
              </span>
              <span className="about__meta-pill">
                <Code2 size={16} aria-hidden="true" />
                <span>Web Dev &amp; Data Analytics</span>
              </span>
            </div>
          </article>

          <div className="about__pillars">
            {about.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.iconName] || Code2;
              return (
                <article key={pillar.id} className="glass-card about__pillar reveal">
                  <div className="about__pillar-icon" aria-hidden="true">
                    <Icon size={21} />
                  </div>
                  <h3 className="about__pillar-title">{pillar.title}</h3>
                  <p className="about__pillar-desc">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
