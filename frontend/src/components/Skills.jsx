import { memo, useCallback, useMemo, useState } from 'react';
import {
  SiCss,
  SiExpress,
  SiFlutter,
  SiHtml5,
  SiHubspot,
  SiJavascript,
  SiMongodb,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
} from 'react-icons/si';
import '../styles/Skills.css';

const SKILL_ICONS = {
  react: SiReact,
  flutter: SiFlutter,
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  nodejs: SiNodedotjs,
  nextjs: SiNextdotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  n8n: SiN8N,
  hubspot: SiHubspot,
};

const OrbitRing = memo(function OrbitRing({ items, ringType, onSelectSkill, activeSkillName }) {
  return (
    <div className={`skills-orbit__ring skills-orbit__ring--${ringType}`}>
      {items.map((item, index) => {
        const Icon = SKILL_ICONS[item.iconKey] || SiJavascript;
        const angle = `${(360 / items.length) * index}deg`;
        const isActive = activeSkillName === item.name;

        return (
          <div
            key={`${ringType}-${item.name}`}
            className="skills-orbit__node"
            style={{ '--angle': angle }}
          >
            <button
              type="button"
              className={`skills-orbit__badge ${isActive ? 'skills-orbit__badge--active' : ''}`}
              style={{ '--brand-color': item.brandColor }}
              aria-label={`${item.name} (${item.categoryTitle})`}
              onMouseEnter={() => onSelectSkill(item)}
              onFocus={() => onSelectSkill(item)}
              onClick={() => onSelectSkill(item)}
            >
              <Icon aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
});

const SkillItem = memo(function SkillItem({ item, isHighlighted, onSelect }) {
  const Icon = SKILL_ICONS[item.iconKey] || SiJavascript;

  return (
    <li
      className={`skills__item ${isHighlighted ? 'skills__item--active' : ''}`}
      onMouseEnter={() => onSelect(item)}
    >
      <span
        className="skills__item-logo"
        style={{ color: item.brandColor }}
        aria-hidden="true"
      >
        <Icon />
      </span>
      <span className="skills__item-name">{item.name}</span>
    </li>
  );
});

function Skills({ skills }) {
  const [activeSkill, setActiveSkill] = useState(null);

  const handleClearSkill = useCallback(() => {
    setActiveSkill(null);
  }, []);

  const { innerItems, outerItems } = useMemo(() => {
    const tagged = skills.categories.flatMap((category) =>
      category.items.map((item) => ({
        ...item,
        categoryTitle: category.title,
      }))
    );

    const frontendCount = skills.categories[0]?.items.length || 5;
    return {
      innerItems: tagged.slice(0, frontendCount),
      outerItems: tagged.slice(frontendCount),
    };
  }, [skills.categories]);

  const ActiveIcon = activeSkill ? SKILL_ICONS[activeSkill.iconKey] || SiReact : SiReact;

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow skills-section__eyebrow">{skills.eyebrow}</span>
          <h2 className="section-title skills-section__title">{skills.heading}</h2>
          <p className="section-subtitle skills-section__subtitle">{skills.subtitle}</p>
        </div>

        <div className="skills__showcase">
          <div
            className="skills-orbit"
            onMouseLeave={handleClearSkill}
            aria-label="Orbiting technology icons"
          >
            <div className="skills-orbit__glow" aria-hidden="true" />

            <OrbitRing
              items={outerItems}
              ringType="outer"
              onSelectSkill={setActiveSkill}
              activeSkillName={activeSkill?.name}
            />
            <OrbitRing
              items={innerItems}
              ringType="inner"
              onSelectSkill={setActiveSkill}
              activeSkillName={activeSkill?.name}
            />

            <div className="skills-orbit__core">
              {activeSkill ? (
                <>
                  <span
                    className="skills-orbit__core-icon"
                    style={{ color: activeSkill.brandColor }}
                    aria-hidden="true"
                  >
                    <ActiveIcon />
                  </span>
                  <span className="skills-orbit__core-name">{activeSkill.name}</span>
                  <span className="skills-orbit__core-cat">{activeSkill.categoryTitle}</span>
                </>
              ) : (
                <>
                  <span className="skills-orbit__core-label">TECH</span>
                  <span className="skills-orbit__core-name">Stack</span>
                  <span className="skills-orbit__core-cat">Hover icon</span>
                </>
              )}
            </div>
          </div>

          <div
            className="skills__grid"
            onMouseLeave={handleClearSkill}
          >
            {skills.categories.map((category) => (
              <article key={category.id} className="skills__category">
                <div className="skills__category-header">
                  <h3 className="skills__category-title">{category.title}</h3>
                </div>

                <ul className="skills__items">
                  {category.items.map((item) => (
                    <SkillItem
                      key={`${category.id}-${item.name}`}
                      item={{ ...item, categoryTitle: category.title }}
                      isHighlighted={activeSkill?.name === item.name}
                      onSelect={setActiveSkill}
                    />
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Skills);
