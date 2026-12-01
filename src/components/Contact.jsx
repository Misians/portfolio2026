import React from 'react';
import GlassCard from './GlassCard';
import { personalData } from '../data/content';
import { Mail, BookOpen, ExternalLink } from 'lucide-react';

const Contact = () => {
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
        <span className="section-eyebrow">Vamos Conversar?</span>
        <h2 className="section-title" style={{ marginBottom: '1rem' }}>
          Aberta a Projetos, Pesquisa & Oportunidades
        </h2>
        <p
          style={{
            color: '#94a3b8',
            maxWidth: '620px',
            margin: '0 auto 2rem',
            fontSize: '1.05rem'
          }}
        >
          Seja para desenvolvimento Full Stack, automação inteligente com IA/RPA ou parcerias em pesquisa acadêmica e IoT, entre em contato!
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <a href={personalData.links.email} className="btn-primary">
            <Mail size={18} /> Enviar E-mail
          </a>
          <a
            href={personalData.links.github}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            GitHub (@Misians) <ExternalLink size={14} />
          </a>
          <a
            href={personalData.links.gitlab}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            GitLab (@artemisiakmds) <ExternalLink size={14} />
          </a>
          <a
            href={personalData.links.researchgate}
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
