import {
  SiCss,
  SiExpress,
  SiFlutter,
  SiHtml5,
  SiHubspot,
  SiJavascript,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
} from 'react-icons/si';
import '../styles/Skills.css';

const SKILL_ICONS = {
  html5: SiHtml5,
  css3: SiCss,
  javascript: SiJavascript,
  react: SiReact,
  flutter: SiFlutter,
  nodejs: SiNodedotjs,
  express: SiExpress,
  nextjs: SiNextdotjs,
  postgresql: SiPostgresql,
  n8n: SiN8N,
  hubspot: SiHubspot,
};

function SkillCard({ item }) {
  const Icon = SKILL_ICONS[item.iconKey] || SiJavascript;

  return (
    <li className="skills__card">
      <span
        className="skills__card-logo"
        style={{ color: item.brandColor }}
        aria-hidden="true"
      >
        <Icon />
      </span>
      <div className="skills__card-text">
        <span className="skills__card-name">{item.name}</span>
        <span className="skills__card-role">{item.role}</span>
      </div>
    </li>
  );
}

function Skills({ skills }) {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow skills-section__eyebrow">{skills.eyebrow}</span>
          <h2 className="section-title skills-section__title">{skills.heading}</h2>
          <p className="section-subtitle skills-section__subtitle">{skills.subtitle}</p>
        </div>

        <div className="skills__wrapper">
          <ul className="skills__cards">
            {skills.items.map((item) => (
              <SkillCard key={item.name} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;
