import React from 'react';
import GlassCard from './GlassCard';
import AvatarReaction from './AvatarReaction';
import { useLanguage } from '../i18n/useLanguage';
import { Mail, BookOpen, ExternalLink } from 'lucide-react';

const Contact = () => {
  const { t, content } = useLanguage();
  const links = content.personal.links;

  return (
    <section id="contato" className="section-band section-contact">
      <div className="container">
        <GlassCard
          style={{
            textAlign: 'center',
            padding: '3.5rem 2rem',
            background:
              'linear-gradient(135deg, rgba(56, 189, 248, 0.08) 0%, rgba(168, 85, 247, 0.08) 100%)',
            borderColor: 'rgba(56, 189, 248, 0.25)'
          }}
        >
          <div className="contact-avatar-crest">
            <AvatarReaction
              variant="heart"
              layout="crest"
              align="center"
              size="lg"
              accent="pink"
              tag={t.contact.avatarTag}
              messages={t.contact.avatarMessages}
            />
          </div>

          <span className="section-eyebrow">{t.contact.eyebrow}</span>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            {t.contact.title}
          </h2>
          <p
            style={{
              color: '#94a3b8',
              maxWidth: '620px',
              margin: '0 auto 2rem',
              fontSize: '1.05rem'
            }}
          >
            {t.contact.subtitle}
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <a href={links.email} className="btn-primary">
              <Mail size={18} /> {t.contact.sendEmail}
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              GitHub (@Misians) <ExternalLink size={14} />
            </a>
            <a
              href={links.gitlab}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              GitLab (@artemisiakmds) <ExternalLink size={14} />
            </a>
            <a
              href={links.researchgate}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <BookOpen size={18} /> ResearchGate <ExternalLink size={14} />
            </a>
          </div>
        </GlassCard>
      </div>
    </section>
  );
};

export default Contact;
