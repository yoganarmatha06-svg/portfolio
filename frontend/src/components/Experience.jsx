import { memo } from 'react';
import { BarChart3, Blocks, Cpu, Layout, Smartphone } from 'lucide-react';
import '../styles/Experience.css';

const SERVICE_ICONS = {
  Layout,
  Smartphone,
  Blocks,
  BarChart3,
  Cpu,
};

function Experience({ experience }) {
  return (
    <section id="what-i-do" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">{experience.eyebrow}</span>
          <h2 className="section-title">{experience.heading}</h2>
          <p className="section-subtitle">{experience.subtitle}</p>
        </div>

        <div className="experience__grid">
          {experience.services.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName] || Layout;
            return (
              <article key={service.id} className="glass-card experience__card reveal">
                <div className="experience__icon" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <h3 className="experience__title">{service.title}</h3>
                <p className="experience__desc">{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(Experience);
