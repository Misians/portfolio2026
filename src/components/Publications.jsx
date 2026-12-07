import React, { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';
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
  const { t, content } = useLanguage();
  const [selectedPubIndex, setSelectedPubIndex] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const selectedPub =
    selectedPubIndex !== null ? content.publications[selectedPubIndex] || null : null;

  const openPub = (idx) => {
    setSelectedPubIndex(idx);
    setActiveSlideIndex(0);
  };

  const closePub = () => {
    setSelectedPubIndex(null);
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
          <span className="section-eyebrow">{t.publications.eyebrow}</span>
          <h2 className="section-title">{t.publications.title}</h2>
          <p className="section-subtitle">{t.publications.subtitle}</p>
        </div>

        <div className="bookstore-showcase">
          <div className="bookstore-shelf-grid">
            {content.publications.map((pub, index) => (
              <div key={index} className="bookstore-slot">
                <button
                  type="button"
                  className="book-volume"
                  onClick={() => openPub(index)}
                  aria-label={t.publications.openDetails(pub.title)}
                  style={{ '--book-accent': pub.accentColor || '#ec4899' }}
                >
                  <div className="book-cover-stage">
                    <span className="book-spine-crease" aria-hidden="true" />
                    <span className="book-page-edges" aria-hidden="true" />

                    <img
                      src={pub.cover}
                      alt={t.publications.coverAlt(pub.title)}
                      loading="lazy"
                      className="book-cover-img"
                    />

                    <span className="book-ribbon">
                      {pub.shortVenue || pub.venue} · {pub.year}
                    </span>

                    {pub.gallery && pub.gallery.length > 1 && (
                      <span className="book-acceptance-pill">
                        <FileCheck2 size={12} /> {t.publications.acceptedBadge}
                      </span>
                    )}
                  </div>

                  <span className="bookshelf-ledge" aria-hidden="true" />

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
            href={content.personal.links.orcid}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <BookOpen size={17} /> {t.publications.orcidBtn}
          </a>
        </div>
      </div>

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
                <span className="project-modal-status">
                  {selectedPub.status} · {selectedPub.year}
                </span>
              </div>
              <button
                type="button"
                className="project-modal-close"
                onClick={closePub}
                aria-label={t.publications.closeModal}
              >
                <X size={20} />
              </button>
            </div>

            <div className="pub-modal-grid">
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
                        aria-label={t.publications.prevPage}
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        type="button"
                        className="gallery-nav-btn next"
                        onClick={() => setActiveSlideIndex((prev) => (prev + 1) % slides.length)}
                        aria-label={t.publications.nextPage}
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}
                </div>

                {slides.length > 1 && (
                  <div className="pub-slide-tabs" role="tablist" aria-label={t.publications.docsAria}>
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
                      <span>{t.publications.accessPub}</span>
                      <ExternalLink size={15} />
                    </a>
                  )}
                  <a
                    href={content.personal.links.orcid}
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
