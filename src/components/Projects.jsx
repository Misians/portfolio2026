import React, { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Images,
  Layers,
  X
} from 'lucide-react';

function getProjectSlides(project) {
  if (project.gallery && project.gallery.length > 0) {
    return project.gallery;
  }
  if (project.image) {
    return [{ label: project.title, src: project.image }];
  }
  return [];
}

const CATEGORY_KEYS = ['all', 'iot', 'web', 'backend'];

const Projects = () => {
  const { t, content } = useLanguage();
  const [selectedCategoryKey, setSelectedCategoryKey] = useState('all');
  const [activeProjectIndex, setActiveProjectIndex] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const projectsWithIndex = content.projects.map((p, idx) => ({ ...p, _idx: idx }));
  const filteredProjects =
    selectedCategoryKey === 'all'
      ? projectsWithIndex
      : projectsWithIndex.filter((p) => p.categoryKey === selectedCategoryKey);

  const activeProject =
    activeProjectIndex !== null ? content.projects[activeProjectIndex] || null : null;

  const openProjectModal = (idx) => {
    setActiveProjectIndex(idx);
    setActiveSlideIndex(0);
  };

  const closeProjectModal = () => {
    setActiveProjectIndex(null);
    setActiveSlideIndex(0);
  };

  const activeSlides = activeProject ? getProjectSlides(activeProject) : [];

  useEffect(() => {
    if (!activeProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeProjectModal();
      } else if (event.key === 'ArrowRight' && activeSlides.length > 1) {
        setActiveSlideIndex((prev) => (prev + 1) % activeSlides.length);
      } else if (event.key === 'ArrowLeft' && activeSlides.length > 1) {
        setActiveSlideIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject, activeSlides.length]);

  const goPrevSlide = () => {
    if (activeSlides.length <= 1) return;
    setActiveSlideIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  };

  const goNextSlide = () => {
    if (activeSlides.length <= 1) return;
    setActiveSlideIndex((prev) => (prev + 1) % activeSlides.length);
  };

  return (
    <section id="projects" className="section-band section-projects">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.projects.eyebrow}</span>
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="section-subtitle">{t.projects.subtitle}</p>
        </div>

        {/* Category filter */}
        <div className="filter-tabs">
          {CATEGORY_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className={`filter-btn ${selectedCategoryKey === key ? 'active' : ''}`}
              onClick={() => setSelectedCategoryKey(key)}
            >
              {content.projectCategories[key]}
            </button>
          ))}
        </div>

        {/* Minimalist cards */}
        <div className="projects-minimal-grid">
          {filteredProjects.map((project) => {
            const slides = getProjectSlides(project);
            const coverSrc = slides[0]?.src;

            return (
              <button
                key={project._idx}
                type="button"
                className="project-minimal-card"
                onClick={() => openProjectModal(project._idx)}
                aria-label={t.projects.openDetails(project.title)}
              >
                <div className="project-minimal-media">
                  {coverSrc ? (
                    <img
                      src={coverSrc}
                      alt={project.title}
                      loading="lazy"
                      className="project-minimal-img"
                    />
                  ) : (
                    <div className="project-minimal-placeholder">
                      <Layers size={28} />
                      <span>{project.category}</span>
                    </div>
                  )}

                  {slides.length > 1 && (
                    <span className="project-photo-count">
                      <Images size={13} />
                      {t.projects.photosCount(slides.length)}
                    </span>
                  )}

                  <span className="project-hover-cue" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                <div className="project-minimal-footer">
                  <h3 className="project-minimal-title">{project.title}</h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Multi-photo modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="project-modal-backdrop"
          onClick={closeProjectModal}
        >
          <div className="project-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="project-modal-header">
              <div className="project-modal-badges">
                <span className="project-modal-cat">{activeProject.category}</span>
                <span className="project-modal-status">{activeProject.status}</span>
              </div>
              <button
                type="button"
                className="project-modal-close"
                onClick={closeProjectModal}
                aria-label={t.projects.closeModal}
              >
                <X size={20} />
              </button>
            </div>

            <div className="project-modal-body">
              {activeSlides.length > 0 && (
                <div className="project-modal-gallery">
                  <div className="project-modal-stage">
                    <img
                      src={activeSlides[activeSlideIndex]?.src}
                      alt={`${activeProject.title} — ${activeSlides[activeSlideIndex]?.label || ''}`}
                      className="project-modal-main-img"
                    />

                    {activeSlides.length > 1 && (
                      <>
                        <button
                          type="button"
                          className="gallery-nav-btn prev"
                          onClick={goPrevSlide}
                          aria-label={t.projects.prevPhoto}
                        >
                          <ChevronLeft size={22} />
                        </button>
                        <button
                          type="button"
                          className="gallery-nav-btn next"
                          onClick={goNextSlide}
                          aria-label={t.projects.nextPhoto}
                        >
                          <ChevronRight size={22} />
                        </button>
                      </>
                    )}

                    <div className="gallery-caption-bar">
                      <span className="gallery-caption-label">
                        {activeSlides[activeSlideIndex]?.label || activeProject.title}
                      </span>
                      {activeSlides.length > 1 && (
                        <span className="gallery-caption-counter">
                          {activeSlideIndex + 1} / {activeSlides.length}
                        </span>
                      )}
                    </div>
                  </div>

                  {activeSlides.length > 1 && (
                    <div className="gallery-thumbs" role="tablist" aria-label={t.projects.galleryAria}>
                      {activeSlides.map((slide, idx) => (
                        <button
                          key={slide.src + idx}
                          type="button"
                          role="tab"
                          aria-selected={activeSlideIndex === idx}
                          className={`gallery-thumb-btn ${activeSlideIndex === idx ? 'active' : ''}`}
                          onClick={() => setActiveSlideIndex(idx)}
                        >
                          <img src={slide.src} alt={slide.label} />
                          <span>{slide.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="project-modal-info">
                <h3 id="project-modal-title" className="project-modal-title">
                  {activeProject.title}
                </h3>

                <p className="project-modal-desc">{activeProject.desc}</p>

                {activeProject.highlights && activeProject.highlights.length > 0 && (
                  <ul className="project-modal-highlights">
                    {activeProject.highlights.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} className="project-highlight-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="project-modal-tags">
                  {activeProject.tags.map((tag, i) => (
                    <span key={i} className="tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                {(activeProject.liveUrl || activeProject.link) && (
                  <div className="project-modal-actions">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary"
                      >
                        <span>{t.projects.liveDemo}</span>
                        <ExternalLink size={15} />
                      </a>
                    )}
                    {activeProject.link && (
                      <a
                        href={activeProject.link}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary"
                      >
                        <span>{t.projects.viewRepo}</span>
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
