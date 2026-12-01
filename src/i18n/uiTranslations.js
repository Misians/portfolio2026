export const LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English', htmlLang: 'en' },
  { code: 'pt', short: 'PT', label: 'Português', htmlLang: 'pt-BR' },
  { code: 'fr', short: 'FR', label: 'Français', htmlLang: 'fr' },
  { code: 'de', short: 'DE', label: 'Deutsch', htmlLang: 'de' },
  { code: 'es', short: 'ES', label: 'Español', htmlLang: 'es' },
  { code: 'zh', short: 'ZH', label: '中文', htmlLang: 'zh-CN' }
];

export const uiTranslations = {
  en: {
    pageTitle: 'Artemísia Kimberlly | Full Stack, IoT & AI',
    brandSub: 'Full Stack • IoT • AI',
    langLabel: 'Language',
    nav: {
      sobre: 'About',
      tech: 'Stack',
      projects: 'Projects',
      github: 'GitHub',
      jornada: 'Journey',
      publicacoes: 'Papers',
      contato: 'Contact',
      mobileContact: 'Get in Touch',
      openMenu: 'Open menu'
    },
    hero: {
      statusPill: 'M.Sc. Candidate in Computer Science • UERN',
      greeting: "Hi, I'm",
      exploreProjects: 'Explore Projects',
      orcidPapers: 'ORCID / Papers',
      saveCv: 'Save CV',
      saveCvTitle: 'Print or save PDF version',
      badgeTopTitle: 'Social Robotics & IoT',
      badgeTopSub: 'Researcher LAR / UERN',
      badgeBottomTitle: 'Full Stack & RPA',
      badgeBottomSub: 'SETHAS/RN • Private Company',
      photoLabel: 'Photo:',
      photoSwitchAria: 'Switch profile photo',
      viewPhoto: 'View',
      photoNames: ['Profile 1', 'Profile 2', 'Profile 3', 'Avatar'],
      avatarTag: 'hi! welcome',
      avatarMessages: [
        'Hi! Great to see you here — feel free to explore my projects and research!',
        'Tip: switch between my photos and avatar in the frame above!',
        'Full Stack, Social Robotics, IoT & AI all in one place.'
      ]
    },
    tech: {
      eyebrow: 'Stack & Skills',
      title: 'Technologies & Tools',
      subtitle:
        'Click any icon to reveal the technology name and its stack details.',
      allTab: 'All',
      clickHint: 'Click an icon above to see the technology name and stack details'
    },
    projects: {
      eyebrow: 'Visual Portfolio',
      title: 'Featured Projects',
      subtitle:
        'Click any project to open the full screen gallery, architecture, and technical highlights.',
      photosCount: (n) => `${n} photos`,
      openDetails: (title) => `Open details for ${title}`,
      closeModal: 'Close project modal',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      galleryAria: 'Project photos',
      liveDemo: 'Live Demo',
      viewRepo: 'View Repository'
    },
    github: {
      eyebrow: 'Open Source & Code',
      title: 'GitHub Activity',
      subtitlePrefix: 'Real-time contribution graph synced directly with',
      contributionsCount: (n) => `${n} contributions in the last year`,
      contributionsFallback: 'Contribution Wall (@Misians)',
      publicRepos: (n) => `${n} public repositories • Automatically updated via GitHub API`,
      publicReposFallback: 'Commits, Pull Requests, and public projects on GitHub',
      viewProfile: 'View Profile',
      loading: 'Loading GitHub contribution wall...',
      fallbackImgAlt: 'GitHub contributions chart for Misians',
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      noContrib: 'No contributions',
      contribWord: (n) => (n === 1 ? 'contribution' : 'contributions'),
      onDate: 'on',
      hoverHint: 'Hover over the squares to see daily contribution details',
      less: 'Less',
      more: 'More',
      recentReposTitle: 'Recent Public Repositories on @Misians',
      repoFallbackDesc: 'Public GitHub repository by Artemísia Kimberlly.'
    },
    timeline: {
      eyebrow: 'Journey',
      title: 'Experience & Education',
      subtitle:
        'Academic and professional evolution across software engineering, scientific research, and embedded systems.',
      milestonesAria: 'Timeline milestones',
      prevMilestone: 'Previous milestone',
      nextMilestone: 'Next milestone'
    },
    publications: {
      eyebrow: 'Scientific Bookshelf',
      title: 'Research & Publications',
      subtitle:
        'Journal articles and accepted international conference papers — click any cover to view details, DOI, and acceptance letter.',
      openDetails: (title) => `Open publication details for ${title}`,
      coverAlt: (title) => `Cover of ${title}`,
      acceptedBadge: 'Accepted',
      orcidBtn: 'View Full Profile on ORCID (0009-0000-9724-4930)',
      closeModal: 'Close publication details',
      prevPage: 'Previous page',
      nextPage: 'Next page',
      docsAria: 'Publication documents',
      accessPub: 'Access Publication'
    },
    contact: {
      avatarTag: 'thanks for visiting!',
      avatarMessages: [
        'Liked what you saw? Say hi and let us talk!',
        'Open to Full Stack, AI/RPA automation, and research collaborations!',
        'It would be a pleasure to build something amazing together!'
      ],
      eyebrow: "Let's Talk?",
      title: 'Open to Projects, Research & Opportunities',
      subtitle:
        'Whether for Full Stack development, intelligent AI/RPA automation, or academic research & IoT partnerships, feel free to reach out!',
      sendEmail: 'Send Email'
    },
    footer: {
      builtWith: 'Built with React & Vite.'
    },
    avatarClickAria: (alt) => `${alt}. Click to switch reaction`,
    avatarClickTitle: 'Click for another reaction'
  },

  pt: {
    pageTitle: 'Artemísia Kimberlly | Full Stack, IoT & IA',
    brandSub: 'Full Stack • IoT • IA',
    langLabel: 'Idioma',
    nav: {
      sobre: 'Sobre',
      tech: 'Stack',
      projects: 'Projetos',
      github: 'GitHub',
      jornada: 'Jornada',
      publicacoes: 'Artigos',
      contato: 'Contato',
      mobileContact: 'Entrar em Contato',
      openMenu: 'Abrir menu'
    },
    hero: {
      statusPill: 'Mestranda em Ciência da Computação • UERN',
      greeting: 'Olá, eu sou',
      exploreProjects: 'Explorar Projetos',
      orcidPapers: 'ORCID / Artigos',
      saveCv: 'Salvar CV',
      saveCvTitle: 'Imprimir ou salvar versão em PDF',
      badgeTopTitle: 'Robótica Social & IoT',
      badgeTopSub: 'Pesquisadora LAR / UERN',
      badgeBottomTitle: 'Full Stack & RPA',
      badgeBottomSub: 'SETHAS/RN • Empresa Privada',
      photoLabel: 'Foto:',
      photoSwitchAria: 'Alternar foto de perfil',
      viewPhoto: 'Visualizar',
      photoNames: ['Perfil 1', 'Perfil 2', 'Perfil 3', 'Avatar'],
      avatarTag: 'oi! bem-vindo(a)',
      avatarMessages: [
        'Oi! Que bom te ver por aqui — explora meus projetos e pesquisas!',
        'Dica: você pode alternar entre minhas fotos e o avatar na moldura acima!',
        'Full Stack, Robótica Social, IoT e IA em um só lugar.'
      ]
    },
    tech: {
      eyebrow: 'Stack & Competências',
      title: 'Tecnologias & Ferramentas',
      subtitle:
        'Clique em qualquer ícone para revelar o nome da tecnologia e detalhes da stack.',
      allTab: 'Todas',
      clickHint: 'Clique em um ícone acima para ver o nome da tecnologia e sua área'
    },
    projects: {
      eyebrow: 'Portfólio Visual',
      title: 'Projetos em Destaque',
      subtitle:
        'Clique em qualquer projeto para abrir a galeria de telas, arquitetura e detalhes completos.',
      photosCount: (n) => `${n} fotos`,
      openDetails: (title) => `Abrir detalhes do projeto ${title}`,
      closeModal: 'Fechar modal do projeto',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Próxima foto',
      galleryAria: 'Fotos do projeto',
      liveDemo: 'Demo Online',
      viewRepo: 'Ver Repositório'
    },
    github: {
      eyebrow: 'Open Source & Código',
      title: 'Atividade no GitHub',
      subtitlePrefix: 'Mural de contribuições em tempo real sincronizado diretamente com',
      contributionsCount: (n) => `${n} contribuições no último ano`,
      contributionsFallback: 'Mural de Contribuições (@Misians)',
      publicRepos: (n) => `${n} repositórios públicos • Atualizado automaticamente via GitHub API`,
      publicReposFallback: 'Commits, Pull Requests e projetos públicos no GitHub',
      viewProfile: 'Ver Perfil',
      loading: 'Carregando mural de contribuições do GitHub...',
      fallbackImgAlt: 'Gráfico de contribuições do GitHub de Misians',
      months: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
      noContrib: 'Nenhuma contribuição',
      contribWord: (n) => (n === 1 ? 'contribuição' : 'contribuições'),
      onDate: 'em',
      hoverHint: 'Passe o mouse sobre os quadradinhos para ver os detalhes de cada dia',
      less: 'Menos',
      more: 'Mais',
      recentReposTitle: 'Repositórios Públicos Recentes em @Misians',
      repoFallbackDesc: 'Repositório público no GitHub de Artemísia Kimberlly.'
    },
    timeline: {
      eyebrow: 'Trajetória',
      title: 'Experiência & Formação',
      subtitle:
        'Evolução acadêmica e profissional entre desenvolvimento de software, pesquisa científica e sistemas embarcados.',
      milestonesAria: 'Marcos da linha do tempo',
      prevMilestone: 'Marco anterior',
      nextMilestone: 'Próximo marco'
    },
    publications: {
      eyebrow: 'Estante Científica',
      title: 'Pesquisa & Publicações',
      subtitle:
        'Artigos publicados em periódicos e aceitos em conferências internacionais — clique em qualquer capa para ler os detalhes, DOI e carta de aceite.',
      openDetails: (title) => `Abrir detalhes da publicação ${title}`,
      coverAlt: (title) => `Capa de ${title}`,
      acceptedBadge: 'Aceite',
      orcidBtn: 'Ver Perfil Completo no ORCID (0009-0000-9724-4930)',
      closeModal: 'Fechar detalhes da publicação',
      prevPage: 'Página anterior',
      nextPage: 'Próxima página',
      docsAria: 'Documentos da publicação',
      accessPub: 'Acessar Publicação'
    },
    contact: {
      avatarTag: 'obrigada pela visita!',
      avatarMessages: [
        'Gostou do que viu? Manda um oi para conversarmos!',
        'Aberta a projetos Full Stack, automação com IA/RPA e parcerias científicas!',
        'Vai ser um prazer construir algo incrível com você!'
      ],
      eyebrow: 'Vamos Conversar?',
      title: 'Aberta a Projetos, Pesquisa & Oportunidades',
      subtitle:
        'Seja para desenvolvimento Full Stack, automação inteligente com IA/RPA ou parcerias em pesquisa acadêmica e IoT, entre em contato!',
      sendEmail: 'Enviar E-mail'
    },
    footer: {
      builtWith: 'Desenvolvido com React & Vite.'
    },
    avatarClickAria: (alt) => `${alt}. Clique para trocar a reação`,
    avatarClickTitle: 'Clique para outra reação'
  },

  fr: {
    pageTitle: 'Artemísia Kimberlly | Full Stack, IoT & IA',
    brandSub: 'Full Stack • IoT • IA',
    langLabel: 'Langue',
    nav: {
      sobre: 'À propos',
      tech: 'Stack',
      projects: 'Projets',
      github: 'GitHub',
      jornada: 'Parcours',
      publicacoes: 'Articles',
      contato: 'Contact',
      mobileContact: 'Prendre Contact',
      openMenu: 'Ouvrir le menu'
    },
    hero: {
      statusPill: 'Étudiante en Master Informatique • UERN',
      greeting: 'Bonjour, je suis',
      exploreProjects: 'Explorer les Projets',
      orcidPapers: 'ORCID / Articles',
      saveCv: 'Enregistrer le CV',
      saveCvTitle: 'Imprimer ou enregistrer en PDF',
      badgeTopTitle: 'Robotique Sociale & IoT',
      badgeTopSub: 'Chercheuse LAR / UERN',
      badgeBottomTitle: 'Full Stack & RPA',
      badgeBottomSub: 'SETHAS/RN • Entreprise Privée',
      photoLabel: 'Photo :',
      photoSwitchAria: 'Changer la photo de profil',
      viewPhoto: 'Afficher',
      photoNames: ['Profil 1', 'Profil 2', 'Profil 3', 'Avatar'],
      avatarTag: 'salut ! bienvenue',
      avatarMessages: [
        'Salut ! Ravie de vous voir ici — découvrez mes projets et recherches !',
        'Astuce : alternez entre mes photos et mon avatar dans le cadre ci-dessus !',
        'Full Stack, Robotique Sociale, IoT et IA réunis au même endroit.'
      ]
    },
    tech: {
      eyebrow: 'Stack & Compétences',
      title: 'Technologies & Outils',
      subtitle:
        'Cliquez sur une icône pour afficher le nom de la technologie et les détails.',
      allTab: 'Toutes',
      clickHint: 'Cliquez sur une icône ci-dessus pour voir le nom de la technologie'
    },
    projects: {
      eyebrow: 'Portfolio Visuel',
      title: 'Projets Phares',
      subtitle:
        'Cliquez sur un projet pour ouvrir la galerie d’écrans, l’architecture et tous les détails.',
      photosCount: (n) => `${n} photos`,
      openDetails: (title) => `Ouvrir les détails du projet ${title}`,
      closeModal: 'Fermer la fenêtre du projet',
      prevPhoto: 'Photo précédente',
      nextPhoto: 'Photo suivante',
      galleryAria: 'Photos du projet',
      liveDemo: 'Démo en Ligne',
      viewRepo: 'Voir le Dépôt'
    },
    github: {
      eyebrow: 'Open Source & Code',
      title: 'Activité sur GitHub',
      subtitlePrefix: 'Graphique de contributions en temps réel synchronisé avec',
      contributionsCount: (n) => `${n} contributions au cours de la dernière année`,
      contributionsFallback: 'Mur de Contributions (@Misians)',
      publicRepos: (n) => `${n} dépôts publics • Mis à jour automatiquement via l’API GitHub`,
      publicReposFallback: 'Commits, Pull Requests et projets publics sur GitHub',
      viewProfile: 'Voir le Profil',
      loading: 'Chargement du mur de contributions GitHub...',
      fallbackImgAlt: 'Graphique des contributions GitHub de Misians',
      months: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
      noContrib: 'Aucune contribution',
      contribWord: (n) => (n === 1 ? 'contribution' : 'contributions'),
      onDate: 'le',
      hoverHint: 'Survolez les carrés pour voir les détails de chaque jour',
      less: 'Moins',
      more: 'Plus',
      recentReposTitle: 'Dépôts Publics Récents sur @Misians',
      repoFallbackDesc: 'Dépôt public sur GitHub par Artemísia Kimberlly.'
    },
    timeline: {
      eyebrow: 'Parcours',
      title: 'Expérience & Formation',
      subtitle:
        'Évolution académique et professionnelle entre développement logiciel, recherche scientifique et systèmes embarqués.',
      milestonesAria: 'Étapes de la chronologie',
      prevMilestone: 'Étape précédente',
      nextMilestone: 'Étape suivante'
    },
    publications: {
      eyebrow: 'Bibliothèque Scientifique',
      title: 'Recherche & Publications',
      subtitle:
        'Articles publiés en revues et acceptés en conférences internationales — cliquez sur une couverture pour voir le DOI et la lettre d’acceptation.',
      openDetails: (title) => `Ouvrir les détails de la publication ${title}`,
      coverAlt: (title) => `Couverture de ${title}`,
      acceptedBadge: 'Accepté',
      orcidBtn: 'Voir le Profil Complet sur ORCID (0009-0000-9724-4930)',
      closeModal: 'Fermer les détails de la publication',
      prevPage: 'Page précédente',
      nextPage: 'Page suivante',
      docsAria: 'Documents de la publication',
      accessPub: 'Accéder à la Publication'
    },
    contact: {
      avatarTag: 'merci de votre visite !',
      avatarMessages: [
        'Vous aimez mon travail ? Envoyez un message pour discuter !',
        'Ouverte aux projets Full Stack, automatisation IA/RPA et partenariats scientifiques !',
        'Ce sera un plaisir de construire quelque chose d’exceptionnel ensemble !'
      ],
      eyebrow: 'Discutons ?',
      title: 'Ouverte aux Projets, Recherches & Opportunités',
      subtitle:
        'Que ce soit pour du développement Full Stack, de l’automatisation intelligente IA/RPA ou des collaborations en recherche académique et IoT, contactez-moi !',
      sendEmail: 'Envoyer un E-mail'
    },
    footer: {
      builtWith: 'Développé avec React & Vite.'
    },
    avatarClickAria: (alt) => `${alt}. Cliquez pour changer de réaction`,
    avatarClickTitle: 'Cliquez pour une autre réaction'
  },

  de: {
    pageTitle: 'Artemísia Kimberlly | Full Stack, IoT & KI',
    brandSub: 'Full Stack • IoT • KI',
    langLabel: 'Sprache',
    nav: {
      sobre: 'Über mich',
      tech: 'Stack',
      projects: 'Projekte',
      github: 'GitHub',
      jornada: 'Werdegang',
      publicacoes: 'Artikel',
      contato: 'Kontakt',
      mobileContact: 'Kontakt aufnehmen',
      openMenu: 'Menü öffnen'
    },
    hero: {
      statusPill: 'M.Sc.-Studentin der Informatik • UERN',
      greeting: 'Hallo, ich bin',
      exploreProjects: 'Projekte entdecken',
      orcidPapers: 'ORCID / Artikel',
      saveCv: 'Lebenslauf speichern',
      saveCvTitle: 'Drucken oder als PDF speichern',
      badgeTopTitle: 'Soziale Robotik & IoT',
      badgeTopSub: 'Forscherin LAR / UERN',
      badgeBottomTitle: 'Full Stack & RPA',
      badgeBottomSub: 'SETHAS/RN • Privatunternehmen',
      photoLabel: 'Foto:',
      photoSwitchAria: 'Profilfoto wechseln',
      viewPhoto: 'Ansehen',
      photoNames: ['Profil 1', 'Profil 2', 'Profil 3', 'Avatar'],
      avatarTag: 'hallo! willkommen',
      avatarMessages: [
        'Hallo! Schön, dass du hier bist — entdecke meine Projekte und Forschung!',
        'Tipp: Im Rahmen oben kannst du zwischen meinen Fotos und dem Avatar wechseln!',
        'Full Stack, Soziale Robotik, IoT und KI an einem Ort.'
      ]
    },
    tech: {
      eyebrow: 'Stack & Kompetenzen',
      title: 'Technologien & Werkzeuge',
      subtitle:
        'Klicke auf ein Symbol, um den Namen der Technologie und Details anzuzeigen.',
      allTab: 'Alle',
      clickHint: 'Klicke oben auf ein Symbol, um Name und Bereich der Technologie zu sehen'
    },
    projects: {
      eyebrow: 'Visuelles Portfolio',
      title: 'Ausgewählte Projekte',
      subtitle:
        'Klicke auf ein Projekt, um die vollständige Galerie, Architektur und Details zu öffnen.',
      photosCount: (n) => `${n} Fotos`,
      openDetails: (title) => `Projektdetails zu ${title} öffnen`,
      closeModal: 'Projektfenster schließen',
      prevPhoto: 'Vorheriges Foto',
      nextPhoto: 'Nächstes Foto',
      galleryAria: 'Projektfotos',
      liveDemo: 'Live-Demo',
      viewRepo: 'Repository ansehen'
    },
    github: {
      eyebrow: 'Open Source & Code',
      title: 'GitHub-Aktivität',
      subtitlePrefix: 'Echtzeit-Beitragsübersicht direkt synchronisiert mit',
      contributionsCount: (n) => `${n} Beiträge im letzten Jahr`,
      contributionsFallback: 'Beitragsübersicht (@Misians)',
      publicRepos: (n) => `${n} öffentliche Repositories • Automatisch über GitHub-API aktualisiert`,
      publicReposFallback: 'Commits, Pull Requests und öffentliche Projekte auf GitHub',
      viewProfile: 'Profil ansehen',
      loading: 'GitHub-Beitragsübersicht wird geladen...',
      fallbackImgAlt: 'GitHub-Beitragsdiagramm von Misians',
      months: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
      noContrib: 'Keine Beiträge',
      contribWord: (n) => (n === 1 ? 'Beitrag' : 'Beiträge'),
      onDate: 'am',
      hoverHint: 'Fahre über die Felder, um Details zu jedem Tag anzuzeigen',
      less: 'Weniger',
      more: 'Mehr',
      recentReposTitle: 'Aktuelle öffentliche Repositories auf @Misians',
      repoFallbackDesc: 'Öffentliches GitHub-Repository von Artemísia Kimberlly.'
    },
    timeline: {
      eyebrow: 'Werdegang',
      title: 'Erfahrung & Ausbildung',
      subtitle:
        'Akademische und berufliche Entwicklung zwischen Softwareentwicklung, wissenschaftlicher Forschung und eingebetteten Systemen.',
      milestonesAria: 'Meilensteine der Zeitachse',
      prevMilestone: 'Vorheriger Meilenstein',
      nextMilestone: 'Nächster Meilenstein'
    },
    publications: {
      eyebrow: 'Wissenschaftliches Regal',
      title: 'Forschung & Publikationen',
      subtitle:
        'Veröffentlichte Fachartikel und angenommene internationale Konferenzbeiträge — klicke auf ein Cover für Details, DOI und Annahmeschreiben.',
      openDetails: (title) => `Publikationsdetails zu ${title} öffnen`,
      coverAlt: (title) => `Cover von ${title}`,
      acceptedBadge: 'Angenommen',
      orcidBtn: 'Vollständiges Profil auf ORCID ansehen (0009-0000-9724-4930)',
      closeModal: 'Publikationsdetails schließen',
      prevPage: 'Vorherige Seite',
      nextPage: 'Nächste Seite',
      docsAria: 'Publikationsdokumente',
      accessPub: 'Publikation öffnen'
    },
    contact: {
      avatarTag: 'danke für den besuch!',
      avatarMessages: [
        'Gefällt dir mein Portfolio? Schreib mir gerne eine Nachricht!',
        'Offen für Full-Stack-Projekte, KI/RPA-Automatisierung und Forschungskooperationen!',
        'Ich freue mich darauf, gemeinsam etwas Großartiges zu bauen!'
      ],
      eyebrow: 'Lass uns sprechen?',
      title: 'Offen für Projekte, Forschung & Chancen',
      subtitle:
        'Ob für Full-Stack-Entwicklung, intelligente KI/RPA-Automatisierung oder Partnerschaften in Forschung und IoT — melde dich gerne!',
      sendEmail: 'E-Mail senden'
    },
    footer: {
      builtWith: 'Entwickelt mit React & Vite.'
    },
    avatarClickAria: (alt) => `${alt}. Klicken, um die Reaktion zu wechseln`,
    avatarClickTitle: 'Für eine weitere Reaktion klicken'
  },

  es: {
    pageTitle: 'Artemísia Kimberlly | Full Stack, IoT e IA',
    brandSub: 'Full Stack • IoT • IA',
    langLabel: 'Idioma',
    nav: {
      sobre: 'Sobre mí',
      tech: 'Stack',
      projects: 'Proyectos',
      github: 'GitHub',
      jornada: 'Trayectoria',
      publicacoes: 'Artículos',
      contato: 'Contacto',
      mobileContact: 'Ponerse en Contacto',
      openMenu: 'Abrir menú'
    },
    hero: {
      statusPill: 'Estudiante de Maestría en Ciencias de la Computación • UERN',
      greeting: 'Hola, soy',
      exploreProjects: 'Explorar Proyectos',
      orcidPapers: 'ORCID / Artículos',
      saveCv: 'Guardar CV',
      saveCvTitle: 'Imprimir o guardar versión en PDF',
      badgeTopTitle: 'Robótica Social e IoT',
      badgeTopSub: 'Investigadora LAR / UERN',
      badgeBottomTitle: 'Full Stack y RPA',
      badgeBottomSub: 'SETHAS/RN • Empresa Privada',
      photoLabel: 'Foto:',
      photoSwitchAria: 'Cambiar foto de perfil',
      viewPhoto: 'Ver',
      photoNames: ['Perfil 1', 'Perfil 2', 'Perfil 3', 'Avatar'],
      avatarTag: '¡hola! bienvenido(a)',
      avatarMessages: [
        '¡Hola! Qué gusto verte por aquí — explora mis proyectos e investigaciones.',
        'Consejo: ¡puedes alternar entre mis fotos y mi avatar en el marco de arriba!',
        'Full Stack, Robótica Social, IoT e IA en un solo lugar.'
      ]
    },
    tech: {
      eyebrow: 'Stack y Competencias',
      title: 'Tecnologías y Herramientas',
      subtitle:
        'Haz clic en cualquier ícono para ver el nombre de la tecnología y sus detalles.',
      allTab: 'Todas',
      clickHint: 'Haz clic en un ícono arriba para ver el nombre y área de la tecnología'
    },
    projects: {
      eyebrow: 'Portafolio Visual',
      title: 'Proyectos Destacados',
      subtitle:
        'Haz clic en cualquier proyecto para abrir la galería de pantallas, arquitectura y detalles completos.',
      photosCount: (n) => `${n} fotos`,
      openDetails: (title) => `Abrir detalles del proyecto ${title}`,
      closeModal: 'Cerrar ventana del proyecto',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
      galleryAria: 'Fotos del proyecto',
      liveDemo: 'Demo en Vivo',
      viewRepo: 'Ver Repositorio'
    },
    github: {
      eyebrow: 'Open Source y Código',
      title: 'Actividad en GitHub',
      subtitlePrefix: 'Mural de contribuciones en tiempo real sincronizado directamente con',
      contributionsCount: (n) => `${n} contribuciones en el último año`,
      contributionsFallback: 'Mural de Contribuciones (@Misians)',
      publicRepos: (n) => `${n} repositorios públicos • Actualizado automáticamente vía GitHub API`,
      publicReposFallback: 'Commits, Pull Requests y proyectos públicos en GitHub',
      viewProfile: 'Ver Perfil',
      loading: 'Cargando mural de contribuciones de GitHub...',
      fallbackImgAlt: 'Gráfico de contribuciones de GitHub de Misians',
      months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
      noContrib: 'Sin contribuciones',
      contribWord: (n) => (n === 1 ? 'contribución' : 'contribuciones'),
      onDate: 'el',
      hoverHint: 'Pasa el cursor por los cuadros para ver el detalle de cada día',
      less: 'Menos',
      more: 'Más',
      recentReposTitle: 'Repositorios Públicos Recientes en @Misians',
      repoFallbackDesc: 'Repositorio público en GitHub de Artemísia Kimberlly.'
    },
    timeline: {
      eyebrow: 'Trayectoria',
      title: 'Experiencia y Formación',
      subtitle:
        'Evolución académica y profesional entre desarrollo de software, investigación científica y sistemas embebidos.',
      milestonesAria: 'Hitos de la línea de tiempo',
      prevMilestone: 'Hito anterior',
      nextMilestone: 'Siguiente hito'
    },
    publications: {
      eyebrow: 'Estantería Científica',
      title: 'Investigación y Publicaciones',
      subtitle:
        'Artículos publicados en revistas y aceptados en conferencias internacionales — haz clic en cualquier portada para ver el DOI y la carta de aceptación.',
      openDetails: (title) => `Abrir detalles de la publicación ${title}`,
      coverAlt: (title) => `Portada de ${title}`,
      acceptedBadge: 'Aceptado',
      orcidBtn: 'Ver Perfil Completo en ORCID (0009-0000-9724-4930)',
      closeModal: 'Cerrar detalles de la publicación',
      prevPage: 'Página anterior',
      nextPage: 'Página siguiente',
      docsAria: 'Documentos de la publicación',
      accessPub: 'Acceder a la Publicación'
    },
    contact: {
      avatarTag: '¡gracias por visitar!',
      avatarMessages: [
        '¿Te gustó lo que viste? ¡Envíame un saludo para conversar!',
        '¡Abierta a proyectos Full Stack, automatización con IA/RPA y alianzas científicas!',
        '¡Será un placer construir algo increíble contigo!'
      ],
      eyebrow: '¿Hablamos?',
      title: 'Abierta a Proyectos, Investigación y Oportunidades',
      subtitle:
        'Ya sea para desarrollo Full Stack, automatización inteligente con IA/RPA o colaboraciones en investigación académica e IoT, ¡contáctame!',
      sendEmail: 'Enviar Correo'
    },
    footer: {
      builtWith: 'Desarrollado con React y Vite.'
    },
    avatarClickAria: (alt) => `${alt}. Haz clic para cambiar la reacción`,
    avatarClickTitle: 'Haz clic para otra reacción'
  },

  zh: {
    pageTitle: 'Artemísia Kimberlly | 全栈开发、物联网与人工智能',
    brandSub: '全栈 • IoT • AI',
    langLabel: '语言',
    nav: {
      sobre: '关于我',
      tech: '技术栈',
      projects: '项目',
      github: 'GitHub',
      jornada: '经历',
      publicacoes: '论文',
      contato: '联系',
      mobileContact: '联系我',
      openMenu: '打开菜单'
    },
    hero: {
      statusPill: '计算机科学硕士研究生 • UERN',
      greeting: '你好，我是',
      exploreProjects: '浏览项目',
      orcidPapers: 'ORCID / 论文',
      saveCv: '保存简历',
      saveCvTitle: '打印或保存为 PDF',
      badgeTopTitle: '社交机器人与物联网',
      badgeTopSub: 'LAR / UERN 研究员',
      badgeBottomTitle: '全栈开发与 RPA',
      badgeBottomSub: 'SETHAS/RN • 私营企业',
      photoLabel: '照片：',
      photoSwitchAria: '切换个人头像照片',
      viewPhoto: '查看',
      photoNames: ['照片 1', '照片 2', '照片 3', '虚拟形象'],
      avatarTag: '你好！欢迎光临',
      avatarMessages: [
        '你好！很高兴见到你——欢迎浏览我的项目与研究成果！',
        '小提示：点击上方相框下方的小圆点可以切换真实照片和虚拟形象！',
        '将全栈开发、社交机器人、物联网与人工智能融为一体。'
      ]
    },
    tech: {
      eyebrow: '技术栈与能力',
      title: '技术与工具',
      subtitle: '点击任意图标即可展开技术名称与所属技术栈详情。',
      allTab: '全部',
      clickHint: '点击上方任意图标查看技术名称与详情'
    },
    projects: {
      eyebrow: '视觉作品集',
      title: '精选项目',
      subtitle: '点击任意项目卡片即可查看完整界面图库、系统架构与技术亮点。',
      photosCount: (n) => `${n} 张截图`,
      openDetails: (title) => `打开项目详情：${title}`,
      closeModal: '关闭项目弹窗',
      prevPhoto: '上一张截图',
      nextPhoto: '下一张截图',
      galleryAria: '项目截图',
      liveDemo: '在线演示',
      viewRepo: '查看代码仓库'
    },
    github: {
      eyebrow: '开源与代码',
      title: 'GitHub 活跃度',
      subtitlePrefix: '实时贡献热力图，直接同步自',
      contributionsCount: (n) => `过去一年共 ${n} 次贡献`,
      contributionsFallback: '代码贡献墙 (@Misians)',
      publicRepos: (n) => `${n} 个公开仓库 • 通过 GitHub API 自动更新`,
      publicReposFallback: 'GitHub 上的提交、Pull Request 与开源项目',
      viewProfile: '访问主页',
      loading: '正在加载 GitHub 贡献热力图...',
      fallbackImgAlt: 'Misians 的 GitHub 贡献图表',
      months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      noContrib: '无贡献',
      contribWord: () => '次贡献',
      onDate: '于',
      hoverHint: '将鼠标悬停在方块上可查看每日贡献详情',
      less: '少',
      more: '多',
      recentReposTitle: '@Misians 最近更新的公开仓库',
      repoFallbackDesc: 'Artemísia Kimberlly 的 GitHub 公开仓库。'
    },
    timeline: {
      eyebrow: '成长轨迹',
      title: '工作经历与教育背景',
      subtitle: '横跨软件工程、科学研究与嵌入式系统开发的学术与职业历程。',
      milestonesAria: '时间轴里程碑',
      prevMilestone: '上一个阶段',
      nextMilestone: '下一个阶段'
    },
    publications: {
      eyebrow: '学术书架',
      title: '科研与学术论文',
      subtitle: '已发表的期刊论文及国际会议录用论文——点击任意封面查看详情、DOI 与录用通知。',
      openDetails: (title) => `查看论文详情：${title}`,
      coverAlt: (title) => `${title} 封面`,
      acceptedBadge: '已录用',
      orcidBtn: '查看完整 ORCID 学术档案 (0009-0000-9724-4930)',
      closeModal: '关闭论文详情',
      prevPage: '上一页',
      nextPage: '下一页',
      docsAria: '论文文档',
      accessPub: '访问论文'
    },
    contact: {
      avatarTag: '感谢来访！',
      avatarMessages: [
        '喜欢这些作品吗？欢迎发消息和我聊聊！',
        '欢迎全栈开发、AI/RPA 自动化及科研合作机会！',
        '期待与你一起打造出色的项目！'
      ],
      eyebrow: '聊聊吗？',
      title: '开放项目合作、科研与职业机会',
      subtitle: '无论是全栈软件开发、智能 AI/RPA 自动化，还是学术研究与物联网合作，都欢迎随时联系我！',
      sendEmail: '发送邮件'
    },
    footer: {
      builtWith: '使用 React 与 Vite 构建。'
    },
    avatarClickAria: (alt) => `${alt}。点击切换回应`,
    avatarClickTitle: '点击查看另一条回应'
  }
};
