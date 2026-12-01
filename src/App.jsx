import { useState, useEffect } from 'react';
import './styles/global.css';
import NeuralBackground from './components/NeuralBackground';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import GithubActivity from './components/GithubActivity';
import Timeline from './components/Timeline';
import Publications from './components/Publications';
import Contact from './components/Contact';
import { personalData } from './data/content';
import { Github, Menu, X } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('sobre');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const navItems = [
    { id: 'sobre', label: 'Sobre' },
    { id: 'tech', label: 'Stack' },
    { id: 'projects', label: 'Projetos' },
    { id: 'github', label: 'GitHub' },
    { id: 'jornada', label: 'Jornada' },
    { id: 'publicacoes', label: 'Artigos' }
  ];

  return (
    <>
      {/* Fundo Animado de Rede Neural / Grafo */}
      <NeuralBackground />

      {/* Navbar Limpa: apenas texto nos links + ícone único do GitHub */}
      <header className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <nav className="navbar">
            <a href="#sobre" className="brand-logo">
              <div className="brand-monogram">
                <span>AK</span>
              </div>
              <div className="brand-text-group">
                <span className="brand-name">
                  Artemísia<span className="brand-accent">.dev</span>
                </span>
                <span className="brand-sub">Full Stack • IoT • IA</span>
              </div>
            </a>

            {/* Links Centrais sem ícones nem emojis */}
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

            {/* Ações à Direita: apenas o ícone do GitHub + CTA limpo */}
            <div className="nav-actions">
              <a
                href={personalData.links.github}
                target="_blank"
                rel="noreferrer"
                className="nav-icon-btn"
                title="GitHub (@Misians)"
                aria-label="GitHub (@Misians)"
              >
                <Github size={18} />
              </a>
              <a href="#contato" className="nav-cta-btn">
                <span>Contato</span>
              </a>
              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Abrir menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>

          {/* Menu Mobile Dropdown */}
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
              <a
                href="#contato"
                className="mobile-nav-link highlight"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Entrar em Contato</span>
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
        <div className="container">
          <p>
            © {new Date().getFullYear()} {personalData.fullName} (@{personalData.handle}). Desenvolvido com React &amp; Vite.
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
