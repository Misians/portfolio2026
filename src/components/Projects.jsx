import React, { useEffect, useState } from 'react';
import { projectsData } from '../data/content';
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

const Projects = () => {
  const categories = ['Todos', ...Array.from(new Set(projectsData.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [activeProject, setActiveProject] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const filteredProjects =
    selectedCategory === 'Todos'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const openProjectModal = (project) => {
    setActiveProject(project);
    setActiveSlideIndex(0);
  };

  const closeProjectModal = () => {
    setActiveProject(null);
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
          <span className="section-eyebrow">Portfólio Visual</span>
          <h2 className="section-title">Projetos em Destaque</h2>
          <p className="section-subtitle">
            Clique em qualquer projeto para abrir a galeria de telas, arquitetura e detalhes completos.
          </p>
        </div>

        {/* Filtro por categoria */}
        <div className="filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards minimalistas: apenas capa visual + título */}
        <div className="projects-minimal-grid">
          {filteredProjects.map((project, index) => {
            const slides = getProjectSlides(project);
            const coverSrc = slides[0]?.src;

            return (
              <button
                key={`${project.title}-${index}`}
                type="button"
                className="project-minimal-card"
                onClick={() => openProjectModal(project)}
                aria-label={`Abrir detalhes do projeto ${project.title}`}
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
                      {slides.length} fotos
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

      {/* Modal Completo com Galeria Multi-fotos */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="project-modal-backdrop"
          onClick={closeProjectModal}
        >
          <div className="project-modal-dialog" onClick={(e) => e.stopPropagation()}>
            {/* Cabeçalho do Modal */}
            <div className="project-modal-header">
              <div className="project-modal-badges">
                <span className="project-modal-cat">{activeProject.category}</span>
                <span className="project-modal-status">{activeProject.status}</span>
              </div>
              <button
                type="button"
                className="project-modal-close"
                onClick={closeProjectModal}
                aria-label="Fechar modal do projeto"
              >
                <X size={20} />
              </button>
            </div>

            <div className="project-modal-body">
              {/* Galeria de Várias Fotos */}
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
                          aria-label="Foto anterior"
                        >
                          <ChevronLeft size={22} />
                        </button>
                        <button
                          type="button"
                          className="gallery-nav-btn next"
                          onClick={goNextSlide}
                          aria-label="Próxima foto"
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

                  {/* Miniaturas clicáveis quando há múltiplas fotos */}
                  {activeSlides.length > 1 && (
                    <div className="gallery-thumbs" role="tablist" aria-label="Fotos do projeto">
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

              {/* Detalhes do Projeto */}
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
                        <span>Demo Online</span>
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
                        <span>Ver Repositório</span>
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
