import React, { useRef, useState } from 'react';
import GlassCard from './GlassCard';
import { timelineData } from '../data/content';
import { Briefcase, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';

const Timeline = () => {
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToMilestone = (index) => {
    const clamped = Math.max(0, Math.min(timelineData.length - 1, index));
    setActiveIndex(clamped);
    const targetCard = cardRefs.current[clamped];
    if (targetCard && trackRef.current) {
      const container = trackRef.current;
      const targetLeft =
        targetCard.offsetLeft - Math.max(0, (container.clientWidth - targetCard.clientWidth) / 2);
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  };

  const handleScrollBy = (direction) => {
    scrollToMilestone(activeIndex + direction);
  };

  return (
    <section id="jornada" className="section-band section-timeline">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Trajetória</span>
          <h2 className="section-title">Experiência &amp; Formação</h2>
          <p className="section-subtitle">
            Evolução acadêmica e profissional entre desenvolvimento de software, pesquisa científica e sistemas embarcados.
          </p>
        </div>

        {/* Barra de navegação horizontal da linha do tempo */}
        <div className="htimeline-controls">
          <div className="htimeline-pills" role="tablist" aria-label="Marcos da linha do tempo">
            {timelineData.map((item, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                className={`htimeline-pill ${activeIndex === idx ? 'active' : ''}`}
                onClick={() => scrollToMilestone(idx)}
              >
                <span className="htimeline-pill-num">0{idx + 1}</span>
                <span>{item.year}</span>
              </button>
            ))}
          </div>

          <div className="htimeline-arrows">
            <button
              type="button"
              className="htimeline-arrow-btn"
              onClick={() => handleScrollBy(-1)}
              disabled={activeIndex === 0}
              aria-label="Marco anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="htimeline-arrow-btn"
              onClick={() => handleScrollBy(1)}
              disabled={activeIndex === timelineData.length - 1}
              aria-label="Próximo marco"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Trilho horizontal com linha contínua, nós e cards */}
        <div className="htimeline-scroll" ref={trackRef}>
          <div className="htimeline-track">
            {timelineData.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <div
                  key={index}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`htimeline-node-col ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                >
                  {/* Ano acima da linha horizontal */}
                  <div className="htimeline-year-row">
                    <span className="htimeline-year">{item.year}</span>
                  </div>

                  {/* Linha horizontal + ponto luminoso */}
                  <div className="htimeline-axis">
                    <span className="htimeline-dot" />
                  </div>

                  {/* Conector vertical até o card */}
                  <div className="htimeline-stem" />

                  <GlassCard
                    className="htimeline-card"
                    style={{
                      borderColor: isActive
                        ? 'rgba(56, 189, 248, 0.45)'
                        : 'rgba(255, 255, 255, 0.08)',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      padding: '1.5rem'
                    }}
                  >
                    <div>
                      <div className="htimeline-card-meta">
                        <span className="htimeline-type-badge">
                          {item.type.includes('Profissional') || item.type.includes('Freelancer') ? (
                            <Briefcase size={13} />
                          ) : (
                            <GraduationCap size={13} />
                          )}
                          {item.type}
                        </span>
                      </div>

                      <h3 className="htimeline-role">{item.role}</h3>
                      <p className="htimeline-org">{item.org}</p>
                      <p className="htimeline-desc">{item.desc}</p>
                    </div>

                    {item.tags && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1rem' }}>
                        {item.tags.map((tag, i) => (
                          <span key={i} className="tech-chip">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </GlassCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
