import React, { useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import {
  ArrowRight,
  Printer,
  BookOpen,
  Mail,
  MapPin,
  Cpu,
  Bot,
  Code2,
  BrainCircuit,
  Sparkles,
  Award,
  Layers,
  ExternalLink
} from 'lucide-react';
import profile3 from '../assets/profile3.jpg';
import profile1 from '../assets/profile.jpg';
import profile2 from '../assets/profile2.jpg';
import AvatarReaction from './AvatarReaction';

const pillarIcons = [
  <Code2 size={20} key="code" />,
  <Bot size={20} key="bot" />,
  <BrainCircuit size={20} key="brain" />
];

const statIcons = [
  <Layers size={20} key="layers" />,
  <Award size={20} key="award" />,
  <Sparkles size={20} key="sparkles" />,
  <Cpu size={20} key="cpu" />
];

const Hero = () => {
  const { t, content } = useLanguage();
  const [activePhoto, setActivePhoto] = useState(0);
  const personal = content.personal;

  const photos = [
    { src: profile3, label: t.hero.photoNames[0] },
    { src: profile1, label: t.hero.photoNames[1] },
    { src: profile2, label: t.hero.photoNames[2] },
    { src: 'avatars/avatar-base.png', label: t.hero.photoNames[3], isAvatar: true }
  ];

  return (
    <section className="section-band section-hero hero-section" id="sobre">
      <div className="container">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-eyebrow-row">
              <div className="status-pill">
                <span className="status-dot" />
                <span>{t.hero.statusPill}</span>
              </div>
              <span className="terminal-tag">~/misians</span>
            </div>

            <h1 className="hero-headline">
              {t.hero.greeting} <br />
              <span className="gradient-text">{personal.name}</span>
            </h1>

            <div className="hero-role-box">
              <span className="role-indicator" />
              <p className="hero-role">{personal.role}</p>
            </div>

            <p className="hero-bio">{personal.bio}</p>

            <div className="about-pillars-grid">
              {personal.aboutPillars.map((pillar, idx) => (
                <div key={idx} className="about-pillar-card">
                  <div className="about-pillar-header">
                    <span className="about-pillar-icon">{pillarIcons[idx]}</span>
                    <h4>{pillar.title}</h4>
                  </div>
                  <p>{pillar.desc}</p>
                </div>
              ))}
            </div>

            <div className="cta-buttons">
              <a href="#projects" className="btn-primary">
                <span>{t.hero.exploreProjects}</span>
                <ArrowRight size={18} />
              </a>
              <a
                href={personal.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <span>GitHub</span>
                <ExternalLink size={15} />
              </a>
              <a
                href={personal.links.orcid}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <BookOpen size={18} />
                <span>{t.hero.orcidPapers}</span>
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-secondary"
                title={t.hero.saveCvTitle}
              >
                <Printer size={18} />
                <span>{t.hero.saveCv}</span>
              </button>
            </div>

            <div className="hero-meta-bar">
              <span className="hero-meta-item">
                <MapPin size={15} color="#ec4899" />
                {personal.location}
              </span>
              <span className="hero-meta-divider">•</span>
              <a href={personal.links.email} className="hero-meta-item link">
                <Mail size={15} color="#a855f7" />
                {personal.email}
              </a>
            </div>
          </div>

          <div className="image-wrapper">
            <div className="blob-glow" />
            <div className="orbital-ring ring-1" />
            <div className="orbital-ring ring-2" />

            <div className="profile-showcase">
              <div className="floating-badge badge-top-right">
                <div className="floating-badge-icon cyan">
                  <Bot size={18} />
                </div>
                <div>
                  <div className="floating-badge-title">{t.hero.badgeTopTitle}</div>
                  <div className="floating-badge-sub">{t.hero.badgeTopSub}</div>
                </div>
              </div>

              <div className="profile-frame">
                <img
                  src={photos[activePhoto].src}
                  alt={personal.name}
                  className={`profile-pic ${photos[activePhoto].isAvatar ? 'is-avatar-mode' : ''}`}
                  onError={(e) => {
                    e.target.src =
                      'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=400&h=400';
                  }}
                />
              </div>

              <div className="floating-badge badge-bottom-left">
                <div className="floating-badge-icon purple">
                  <Code2 size={18} />
                </div>
                <div>
                  <div className="floating-badge-title">{t.hero.badgeBottomTitle}</div>
                  <div className="floating-badge-sub">{t.hero.badgeBottomSub}</div>
                </div>
              </div>
            </div>

            <div className="photo-switcher" aria-label={t.hero.photoSwitchAria}>
              <span className="photo-switcher-label">{t.hero.photoLabel}</span>
              {photos.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`photo-dot ${activePhoto === idx ? 'active' : ''} ${photo.isAvatar ? 'is-avatar-dot' : ''}`}
                  onClick={() => setActivePhoto(idx)}
                  title={`${t.hero.viewPhoto} ${photo.label}`}
                >
                  <img src={photo.src} alt={photo.label} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Welcome waving avatar above highlights strip */}
        <div className="hero-avatar-strip">
          <AvatarReaction
            variant="wave"
            align="right"
            size="md"
            accent="cyan"
            tag={t.hero.avatarTag}
            messages={t.hero.avatarMessages}
          />
        </div>

        <div className="stats-grid">
          {personal.highlights.map((item, idx) => (
            <div key={idx} className="stat-card">
              <div className="stat-card-top">
                <div className="stat-value">{item.value}</div>
                <div className="stat-icon">{statIcons[idx]}</div>
              </div>
              <div className="stat-label">{item.label}</div>
              <div className="stat-detail">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
