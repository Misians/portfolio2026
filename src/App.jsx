import { useState, useEffect, useRef } from 'react';
import './styles/global.css';
import NeuralBackground from './components/NeuralBackground';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import GithubActivity from './components/GithubActivity';
import Timeline from './components/Timeline';
import Publications from './components/Publications';
import Contact from './components/Contact';
import { useLanguage } from './i18n/useLanguage';
import { Github, Globe, ChevronDown, Check, Menu, X } from 'lucide-react';

function App() {
  const { lang, setLang, languages, t, content } = useLanguage();
  const [activeSection, setActiveSection] = useState('sobre');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef(null);

  const currentLangMeta = languages.find((l) => l.code === lang) || languages[0];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['sobre', 'tech', 'projects', 'github', 'jornada', 'publicacoes', 'contato'];
      const scrollPos = window.scrollY + 240;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!langMenuOpen) return undefined;

    const handleClickOutside = (event) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setLangMenuOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [langMenuOpen]);

  const navItems = [
    { id: 'sobre', label: t.nav.sobre },
    { id: 'tech', label: t.nav.tech },
    { id: 'projects', label: t.nav.projects },
    { id: 'github', label: t.nav.github },
    { id: 'jornada', label: t.nav.jornada },
    { id: 'publicacoes', label: t.nav.publicacoes }
  ];

  const handleSelectLanguage = (code) => {
    setLang(code);
    setLangMenuOpen(false);
  };

  return (
    <>
      <NeuralBackground />

      <header className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <nav className="navbar">
            <a href="#sobre" className="brand-logo">
              <div className="brand-monogram brand-avatar-logo">
                <img src="favicon.png" alt="Artemísia Kimberlly" />
              </div>
              <div className="brand-text-group">
                <span className="brand-name">
                  Artemísia<span className="brand-accent">.dev</span>
                </span>
                <span className="brand-sub">{t.brandSub}</span>
              </div>
            </a>

            <div className="nav-dock">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-pill ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => setActiveSection(item.id)}
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </div>

            <div className="nav-actions">
              {/* Language Switcher Dropdown */}
              <div className="lang-switcher" ref={langDropdownRef}>
                <button
                  type="button"
                  className={`lang-trigger-btn ${langMenuOpen ? 'open' : ''}`}
                  onClick={() => setLangMenuOpen((prev) => !prev)}
                  aria-haspopup="listbox"
                  aria-expanded={langMenuOpen}
                  aria-label={`${t.langLabel}: ${currentLangMeta.label}`}
                  title={t.langLabel}
                >
                  <Globe size={15} />
                  <span>{currentLangMeta.short}</span>
                  <ChevronDown size={14} className="lang-chevron" />
                </button>

                {langMenuOpen && (
                  <div className="lang-dropdown" role="listbox" aria-label={t.langLabel}>
                    {languages.map((item) => {
                      const isSelected = item.code === lang;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          className={`lang-option ${isSelected ? 'active' : ''}`}
                          onClick={() => handleSelectLanguage(item.code)}
                        >
                          <span className="lang-option-code">{item.short}</span>
                          <span className="lang-option-label">{item.label}</span>
                          {isSelected && <Check size={14} className="lang-check" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <a
                href={content.personal.links.github}
                target="_blank"
                rel="noreferrer"
                className="nav-icon-btn"
                title="GitHub (@Misians)"
                aria-label="GitHub (@Misians)"
              >
                <Github size={18} />
              </a>
              <a href="#contato" className="nav-cta-btn">
                <span>{t.nav.contato}</span>
              </a>
              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={t.nav.openMenu}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>

          {mobileMenuOpen && (
            <div className="mobile-nav-dropdown">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                >
                  <span>{item.label}</span>
                </a>
              ))}

              <div className="mobile-lang-grid" aria-label={t.langLabel}>
                {languages.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    className={`mobile-lang-pill ${item.code === lang ? 'active' : ''}`}
                    onClick={() => {
                      setLang(item.code);
                      setMobileMenuOpen(false);
                    }}
                  >
                    <span>{item.short}</span>
                    <small>{item.label}</small>
                  </button>
                ))}
              </div>

              <a
                href="#contato"
                className="mobile-nav-link highlight"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>{t.nav.mobileContact}</span>
              </a>
            </div>
          )}
        </div>
      </header>

      <main>
        <Hero />
        <TechStack />
        <Projects />
        <GithubActivity />
        <Timeline />
        <Publications />
        <Contact />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="footer-avatar-badge" aria-hidden="true">
            <img src="avatars/avatar-base.png" alt="" loading="lazy" />
          </span>
          <p>
            © {new Date().getFullYear()} {content.personal.fullName} (@{content.personal.handle}). {t.footer.builtWith}
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
