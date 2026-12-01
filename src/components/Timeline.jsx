import React, { useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import {
  GraduationCap,
  Bot,
  Building2,
  Cpu,
  Eye,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Calendar
} from 'lucide-react';

const MILESTONE_VISUALS = [
  { icon: <GraduationCap size={22} />, color: '#38bdf8', shortLabel: 'UERN • LAR' },
  { icon: <Bot size={22} />, color: '#a855f7', shortLabel: 'RPA & API' },
  { icon: <Building2 size={22} />, color: '#34d399', shortLabel: 'SETHAS / RN' },
  { icon: <Cpu size={22} />, color: '#818cf8', shortLabel: 'UERN • IoT' },
  { icon: <Eye size={22} />, color: '#f59e0b', shortLabel: 'YOLO & UI/UX' }
];

const Timeline = () => {
  const { t, content } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const items = content.timeline;
  const activeItem = items[activeIndex] || items[0];
  const activeVisual = MILESTONE_VISUALS[activeIndex] || MILESTONE_VISUALS[0];

  const handleStep = (delta) => {
    setActiveIndex((prev) => Math.max(0, Math.min(items.length - 1, prev + delta)));
  };

  return (
    <section id="jornada" className="section-band section-timeline section-timeline-compact">
      <div className="container">
        <div className="section-header tech-compact-header">
          <span className="section-eyebrow">{t.timeline.eyebrow}</span>
          <h2 className="section-title">{t.timeline.title}</h2>
          <p className="section-subtitle">{t.timeline.subtitle}</p>
        </div>

        <div className="ctimeline-shell">
          {/* Interactive Icon Rail */}
          <div className="ctimeline-rail" role="tablist" aria-label={t.timeline.milestonesAria}>
            <span className="ctimeline-rail-line" aria-hidden="true" />
            {items.map((item, idx) => {
              const visual = MILESTONE_VISUALS[idx] || MILESTONE_VISUALS[0];
              const isActive = activeIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ctimeline-node ${isActive ? 'active' : ''}`}
                  style={{ '--node-color': visual.color }}
                  onClick={() => setActiveIndex(idx)}
                  title={`${item.year} — ${item.role}`}
                >
                  <span className="ctimeline-node-year">{item.year}</span>
                  <span className="ctimeline-node-icon" aria-hidden="true">
                    {visual.icon}
                  </span>
                  <span className="ctimeline-node-label">{visual.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Compact Spotlight Card for Active Milestone */}
          {activeItem && (
            <div
              key={activeIndex}
              className="ctimeline-detail-card"
              style={{ '--node-color': activeVisual.color }}
              role="tabpanel"
            >
              <div className="ctimeline-detail-top">
                <div className="ctimeline-detail-heading">
                  <div className="ctimeline-detail-badge-icon" aria-hidden="true">
                    {activeVisual.icon}
                  </div>
                  <div>
                    <div className="ctimeline-detail-meta">
                      <span className="ctimeline-type-pill">
                        {activeItem.isWork ? <Briefcase size={12} /> : <GraduationCap size={12} />}
                        {activeItem.type}
                      </span>
                      <span className="ctimeline-year-pill">
                        <Calendar size={12} />
                        {activeItem.year}
                      </span>
                    </div>
                    <h3 className="ctimeline-detail-role">{activeItem.role}</h3>
                    <p className="ctimeline-detail-org">{activeItem.org}</p>
                  </div>
                </div>

                <div className="htimeline-arrows">
                  <button
                    type="button"
                    className="htimeline-arrow-btn"
                    onClick={() => handleStep(-1)}
                    disabled={activeIndex === 0}
                    aria-label={t.timeline.prevMilestone}
                  >
                    <ChevronLeft size={17} />
                  </button>
                  <button
                    type="button"
                    className="htimeline-arrow-btn"
                    onClick={() => handleStep(1)}
                    disabled={activeIndex === items.length - 1}
                    aria-label={t.timeline.nextMilestone}
                  >
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>

              <p className="ctimeline-detail-desc">{activeItem.desc}</p>

              {activeItem.tags && (
                <div className="ctimeline-detail-tags">
                  {activeItem.tags.map((tag, i) => (
                    <span key={i} className="tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
