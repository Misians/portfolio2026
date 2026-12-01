import React, { useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import { TECH_ITEMS, CATEGORY_SHORT_ICONS } from './TechIcons';
import { MousePointerClick } from 'lucide-react';

const TechStack = () => {
  const { t, content } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedTechId, setSelectedTechId] = useState(null);

  const visibleTechs =
    activeCategory === 'all'
      ? TECH_ITEMS
      : TECH_ITEMS.filter((item) => item.categoryIndex === activeCategory);

  const selectedTech = TECH_ITEMS.find((item) => item.id === selectedTechId) || null;
  const activeSkill =
    selectedTech !== null
      ? content.skills[selectedTech.categoryIndex]
      : activeCategory !== 'all'
        ? content.skills[activeCategory]
        : null;

  const handleCategoryClick = (catIdx) => {
    setActiveCategory(catIdx);
    if (catIdx !== 'all' && selectedTech && selectedTech.categoryIndex !== catIdx) {
      setSelectedTechId(null);
    }
  };

  const handleTechClick = (tech) => {
    setSelectedTechId((prev) => (prev === tech.id ? null : tech.id));
  };

  return (
    <section id="tech" className="section-band section-tech section-tech-compact">
      <div className="container">
        <div className="section-header tech-compact-header">
          <span className="section-eyebrow">{t.tech.eyebrow}</span>
          <h2 className="section-title">{t.tech.title}</h2>
          <p className="section-subtitle">{t.tech.subtitle}</p>
        </div>

        {/* Compact Category Filter Pills */}
        <div className="tech-cat-tabs" role="tablist" aria-label={t.tech.eyebrow}>
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={`tech-cat-pill ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => handleCategoryClick('all')}
          >
            <span>{t.tech.allTab}</span>
          </button>

          {content.skills.map((skill, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={activeCategory === idx}
              className={`tech-cat-pill ${activeCategory === idx ? 'active' : ''}`}
              onClick={() => handleCategoryClick(idx)}
            >
              <span className="tech-cat-icon">{CATEGORY_SHORT_ICONS[idx]}</span>
              <span>{skill.category.split('&')[0].trim()}</span>
            </button>
          ))}
        </div>

        {/* Compact Interactive Icon Dock */}
        <div className="tech-dock-surface">
          <div className="tech-icon-grid">
            {visibleTechs.map((tech) => {
              const isSelected = selectedTechId === tech.id;
              return (
                <button
                  key={tech.id}
                  type="button"
                  className={`tech-icon-tile ${isSelected ? 'selected' : ''}`}
                  style={{ '--tech-color': tech.color }}
                  onClick={() => handleTechClick(tech)}
                  aria-pressed={isSelected}
                  aria-label={tech.name}
                  title={tech.name}
                >
                  <span className="tech-tile-svg" aria-hidden="true">
                    {tech.svg}
                  </span>
                  {isSelected && <span className="tech-tile-name">{tech.name}</span>}
                </button>
              );
            })}
          </div>

          {/* Sleek Single-Bar Inspector */}
          <div className={`tech-spotlight-bar ${activeSkill ? 'has-selection' : ''}`} aria-live="polite">
            {activeSkill ? (
              <>
                <div className="tech-spotlight-main">
                  {selectedTech && (
                    <span
                      className="tech-spotlight-badge"
                      style={{ '--tech-color': selectedTech.color }}
                    >
                      <span className="tech-spotlight-icon">{selectedTech.svg}</span>
                      <strong>{selectedTech.name}</strong>
                    </span>
                  )}
                  <span className="tech-spotlight-cat">{activeSkill.category}</span>
                  <span className="tech-spotlight-level">{activeSkill.level}</span>
                </div>
                <p className="tech-spotlight-desc">{activeSkill.description}</p>
                <div className="tech-spotlight-chips">
                  {activeSkill.items.map((item, i) => (
                    <span key={i} className="tech-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <div className="tech-spotlight-hint">
                <MousePointerClick size={15} />
                <span>{t.tech.clickHint}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
