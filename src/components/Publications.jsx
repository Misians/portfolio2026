import React, { useEffect, useState } from 'react';
import { publicationsData, personalData } from '../data/content';
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCheck2,
  X
} from 'lucide-react';

const Publications = () => {
  const [selectedPub, setSelectedPub] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const openPub = (pub) => {
    setSelectedPub(pub);
    setActiveSlideIndex(0);
  };

  const closePub = () => {
    setSelectedPub(null);
    setActiveSlideIndex(0);
  };

  const slides = selectedPub?.gallery?.length
    ? selectedPub.gallery
    : selectedPub?.cover
      ? [{ label: selectedPub.shortVenue || selectedPub.venue, src: selectedPub.cover }]
      : [];

  useEffect(() => {
    if (!selectedPub) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closePub();
      } else if (event.key === 'ArrowRight' && slides.length > 1) {
        setActiveSlideIndex((prev) => (prev + 1) % slides.length);
      } else if (event.key === 'ArrowLeft' && slides.length > 1) {
        setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPub, slides.length]);

  return (
    <section id="publicacoes" className="section-band section-publications">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Estante Científica</span>
          <h2 className="section-title">Pesquisa &amp; Publicações</h2>
          <p className="section-subtitle">
            Artigos publicados em periódicos e aceitos em conferências internacionais — clique em qualquer capa para ler os detalhes, DOI e carta de aceite.
          </p>
        </div>

        {/* Vitrine em formato de Livraria / Estante de Periódicos */}
        <div className="bookstore-showcase">
          <div className="bookstore-shelf-grid">
            {publicationsData.map((pub, index) => (
              <div key={index} className="bookstore-slot">
                <button
                  type="button"
                  className="book-volume"
                  onClick={() => openPub(pub)}
                  aria-label={`Abrir detalhes da publicação ${pub.title}`}
                  style={{ '--book-accent': pub.accentColor || '#38bdf8' }}
                >
                  <div className="book-cover-stage">
                    {/* Lombada física simulada na borda esquerda */}
                    <span className="book-spine-crease" aria-hidden="true" />
                    {/* Borda de folhas na lateral direita */}
                    <span className="book-page-edges" aria-hidden="true" />

                    <img
                      src={pub.cover}
                      alt={`Capa de ${pub.title}`}
                      loading="lazy"
                      className="book-cover-img"
                    />

                    {/* Etiqueta discreta no topo (Ano + Revista) */}
                    <span className="book-ribbon">
                      {pub.shortVenue || pub.venue} · {pub.year}
                    </span>

                    {pub.gallery && pub.gallery.length > 1 && (
                      <span className="book-acceptance-pill">
                        <FileCheck2 size={12} /> Aceite
                      </span>
                    )}
                  </div>

                  {/* Prateleira física logo abaixo da capa */}
                  <span className="bookshelf-ledge" aria-hidden="true" />

                  {/* Plaqueta limpa abaixo da estante */}
                  <div className="book-plaque">
                    <span className="book-plaque-status">{pub.status}</span>
                    <h3 className="book-plaque-title">{pub.title}</h3>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.75rem' }}>
          <a
            href={personalData.links.orcid}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <BookOpen size={17} /> Ver Perfil Completo no ORCID (0009-0000-9724-4930)
          </a>
        </div>
      </div>

      {/* Modal de Leitura da Publicação */}
      {selectedPub && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pub-modal-title"
          className="project-modal-backdrop"
          onClick={closePub}
        >
          <div className="project-modal-dialog pub-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="project-modal-header">
              <div className="project-modal-badges">
                <span className="project-modal-cat">
                  <Award size={13} style={{ marginRight: '5px', verticalAlign: '-2px' }} />
                  {selectedPub.venue}
                </span>
                <span className="project-modal-status">{selectedPub.status} · {selectedPub.year}</span>
              </div>
              <button
                type="button"
                className="project-modal-close"
                onClick={closePub}
                aria-label="Fechar detalhes da publicação"
              >
                <X size={20} />
              </button>
            </div>

            <div className="pub-modal-grid">
              {/* Esquerda: Capa / Print da Revista ou Carta de Aceite */}
              <div className="pub-modal-preview">
                <div className="pub-modal-stage">
                  <img
                    src={slides[activeSlideIndex]?.src}
                    alt={`${selectedPub.title} — ${slides[activeSlideIndex]?.label || ''}`}
                    className="pub-modal-img"
                  />

                  {slides.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="gallery-nav-btn prev"
                        onClick={() =>
                          setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)
                        }
                        aria-label="Página anterior"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        type="button"
                        className="gallery-nav-btn next"
                        onClick={() => setActiveSlideIndex((prev) => (prev + 1) % slides.length)}
                        aria-label="Próxima página"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}
                </div>

                {slides.length > 1 && (
                  <div className="pub-slide-tabs" role="tablist" aria-label="Documentos da publicação">
                    {slides.map((slide, idx) => (
                      <button
                        key={slide.src + idx}
                        type="button"
                        role="tab"
                        aria-selected={activeSlideIndex === idx}
                        className={`pub-slide-tab ${activeSlideIndex === idx ? 'active' : ''}`}
                        onClick={() => setActiveSlideIndex(idx)}
                      >
                        {slide.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Direita: Ficha Bibliográfica */}
              <div className="pub-modal-details">
                {selectedPub.doi && <span className="pub-doi-tag">{selectedPub.doi}</span>}
                <h3 id="pub-modal-title" className="project-modal-title">
                  {selectedPub.title}
                </h3>
                <p className="pub-modal-authors">{selectedPub.authors}</p>
                <p className="project-modal-desc">{selectedPub.desc}</p>

                <div className="project-modal-tags">
                  {selectedPub.tags.map((tag, i) => (
                    <span key={i} className="tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-modal-actions">
                  {selectedPub.link && (
                    <a
                      href={selectedPub.link}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary"
                    >
                      <span>Acessar Publicação</span>
                      <ExternalLink size={15} />
                    </a>
                  )}
                  <a
                    href={personalData.links.orcid}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    <span>ORCID</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Publications;
