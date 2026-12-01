import React from 'react';
import {
  Cpu,
  Radio,
  Eye,
  Volume2,
  Bot,
  Sparkles,
  Layers,
  Database,
  Smartphone,
  Terminal,
  Server
} from 'lucide-react';

export const TECH_ITEMS = [
  // 0: Front-End & Web
  {
    id: 'react',
    name: 'React 19',
    categoryIndex: 0,
    color: '#61DAFB',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4.1" />
        <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)" />
      </svg>
    )
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    categoryIndex: 0,
    color: '#3178C6',
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.6" />
        <path d="M6.5 11h5M9 11v7M17.5 12.2c-.5-.7-1.3-1.1-2.2-1.1-1.3 0-2.1.7-2.1 1.7 0 2.2 4.3 1.2 4.3 3.6 0 1.2-1 2-2.5 2-1.2 0-2.1-.5-2.6-1.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    id: 'nextjs',
    name: 'Next.js / Nuxt',
    categoryIndex: 0,
    color: '#F8FAFC',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M8.5 16V8.5L17 19" />
        <path d="M15.5 8.5v4.5" />
      </svg>
    )
  },
  {
    id: 'vue',
    name: 'Vue.js & Angular',
    categoryIndex: 0,
    color: '#42B883',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M2.5 4.5h4.2L12 13.8l5.3-9.3h4.2L12 20.5 2.5 4.5z" fill="currentColor" fillOpacity="0.16" />
        <path d="M7.5 4.5L12 12.2l4.5-7.7" />
      </svg>
    )
  },
  {
    id: 'tailwind',
    name: 'Tailwind & Chakra UI',
    categoryIndex: 0,
    color: '#38BDF8',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
      </svg>
    )
  },

  // 1: Back-End, APIs & RPA
  {
    id: 'python',
    name: 'Python',
    categoryIndex: 1,
    color: '#FFD43B',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c-3.5 0-4 1.5-4 3.5V9h5v1H6.5C4.5 10 3 11.2 3 13.5S4.5 17 6.5 17H8v-2.2C8 13 9.5 12 11.5 12h4c1.5 0 2.5-1 2.5-2.5v-3C18 4.5 16.5 3 12 3z" fill="#3776AB" fillOpacity="0.28" stroke="#38BDF8" />
        <path d="M12 21c3.5 0 4-1.5 4-3.5V15h-5v-1h6.5c2 0 3.5-1.2 3.5-3.5S19.5 7 17.5 7H16v2.2C16 11 14.5 12 12.5 12h-4C7 12 6 13 6 14.5v3C6 19.5 7.5 21 12 21z" fill="currentColor" fillOpacity="0.22" />
        <circle cx="9.8" cy="6.2" r="0.8" fill="#38BDF8" stroke="none" />
        <circle cx="14.2" cy="17.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    categoryIndex: 1,
    color: '#10B981',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9.5" fill="currentColor" fillOpacity="0.16" />
        <path d="M13 6.5L8.2 13h3.6l-.8 4.5 4.8-6.5h-3.6l.8-4.5z" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    id: 'django',
    name: 'Django & Laravel',
    categoryIndex: 1,
    color: '#44B78B',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" fillOpacity="0.14" />
        <path d="M10.5 7v9.5c-1 .2-2.2.2-3-.3-.9-.6-1.3-1.5-1.3-2.7 0-1.5 1-2.5 2.6-2.5.6 0 1.2.1 1.7.4" />
        <path d="M14.8 11v5.2c0 1.3-.5 2.1-1.6 2.6" />
        <circle cx="14.8" cy="8.2" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    id: 'nodejs',
    name: 'Node.js & Express',
    categoryIndex: 1,
    color: '#68A063',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M12 2.5L20.2 7.2v9.6L12 21.5 3.8 16.8V7.2L12 2.5z" fill="currentColor" fillOpacity="0.16" />
        <path d="M9.5 15V9l5 6V9" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'playwright',
    name: 'Playwright, Selenium & Skyvern RPA',
    categoryIndex: 1,
    color: '#34D399',
    svg: <Bot size={22} />
  },

  // 2: Mobile
  {
    id: 'flutter',
    name: 'Flutter & Dart',
    categoryIndex: 2,
    color: '#54C5F8',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M14.3 2L4 12.3l3.1 3.1L20.5 2h-6.2zm0 9.4l-5.6 5.6 5.6 5h6.2l-5.6-5.5 5.6-5.1h-6.2z" />
      </svg>
    )
  },
  {
    id: 'mobile-caa',
    name: 'React Native & BLE / CAA',
    categoryIndex: 2,
    color: '#818CF8',
    svg: <Smartphone size={22} />
  },

  // 3: Social Robotics & IoT
  {
    id: 'esp32',
    name: 'ESP32 & C/C++',
    categoryIndex: 3,
    color: '#FB7185',
    svg: <Cpu size={22} />
  },
  {
    id: 'arduino',
    name: 'Arduino',
    categoryIndex: 3,
    color: '#00B4B8',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M7.5 15.5a3.5 3.5 0 1 1 2.6-5.8l3.8 4.6a3.5 3.5 0 1 0 2.6-5.8 3.5 3.5 0 0 0-2.6 1.2l-3.8 4.6a3.5 3.5 0 0 1-2.6 1.2z" />
        <path d="M6.2 12h2.4M15.4 12h2.4M16.6 10.8v2.4" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    id: 'raspberry',
    name: 'Raspberry Pi',
    categoryIndex: 3,
    color: '#E11D48',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5.5C9.5 3.8 11 3.2 12 4.5c1-1.3 2.5-.7 3 1" stroke="#34D399" />
        <circle cx="12" cy="13.5" r="6.8" fill="currentColor" fillOpacity="0.18" />
        <circle cx="9.8" cy="11.5" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="14.2" cy="11.5" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="12" cy="15.2" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    id: 'mqtt',
    name: 'MQTT & HRI Telemetry',
    categoryIndex: 3,
    color: '#C084FC',
    svg: <Radio size={22} />
  },

  // 4: AI, Computer Vision & Deep Learning
  {
    id: 'pytorch',
    name: 'PyTorch & Transformers',
    categoryIndex: 4,
    color: '#F97316',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <path d="M16.8 7.2A6.8 6.8 0 1 1 7.2 16.8 6.8 6.8 0 0 1 12 5.2V3" />
        <circle cx="15.4" cy="5.6" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    id: 'yolo',
    name: 'YOLO Computer Vision',
    categoryIndex: 4,
    color: '#38BDF8',
    svg: <Eye size={22} />
  },
  {
    id: 'ollama',
    name: 'Ollama & Google GenAI',
    categoryIndex: 4,
    color: '#E2E8F0',
    svg: <Sparkles size={22} />
  },
  {
    id: 'piper',
    name: 'Piper TTS (ONNX)',
    categoryIndex: 4,
    color: '#A855F7',
    svg: <Volume2 size={22} />
  },

  // 5: Databases, Cloud & UI/UX
  {
    id: 'postgresql',
    name: 'PostgreSQL, MySQL & Redis',
    categoryIndex: 5,
    color: '#60A5FA',
    svg: <Database size={22} />
  },
  {
    id: 'firebase',
    name: 'Firebase & Firestore',
    categoryIndex: 5,
    color: '#FBBF24',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M5.5 18.2L8 4.5l4 7.5 3.6-4.2L18.5 18.2 12 21.5l-6.5-3.3z" fill="currentColor" fillOpacity="0.2" />
      </svg>
    )
  },
  {
    id: 'docker',
    name: 'Docker & S3 Cloud',
    categoryIndex: 5,
    color: '#2496ED',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 13.5h15.5c1.2 0 2.5-.7 2.8-2-.9-.5-2-.4-2.8.1-.2-1-.9-1.7-1.7-2.1-.6.8-.8 2-.4 2.9H3c.2 3.7 2.8 6.1 7.2 6.1 4.2 0 7.5-2 8.8-5" fill="currentColor" fillOpacity="0.16" />
        <rect x="6" y="9.5" width="2.5" height="2.2" />
        <rect x="9.5" y="9.5" width="2.5" height="2.2" />
        <rect x="13" y="9.5" width="2.5" height="2.2" />
        <rect x="9.5" y="6.3" width="2.5" height="2.2" />
      </svg>
    )
  },
  {
    id: 'figma',
    name: 'Figma & UI/UX Design',
    categoryIndex: 5,
    color: '#F472B6',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9.5 3.5h2.5v5H9.5a2.5 2.5 0 0 1 0-5z" fill="#F24E1E" fillOpacity="0.28" />
        <path d="M12 3.5h2.5a2.5 2.5 0 0 1 0 5H12v-5z" fill="#FF7262" fillOpacity="0.28" />
        <path d="M9.5 8.5H12v5H9.5a2.5 2.5 0 0 1 0-5z" fill="#A259FF" fillOpacity="0.28" />
        <circle cx="14.5" cy="11" r="2.5" fill="#1ABCFE" fillOpacity="0.28" />
        <path d="M9.5 13.5H12V16a2.5 2.5 0 1 1-2.5-2.5z" fill="#0ACF83" fillOpacity="0.28" />
      </svg>
    )
  }
];

export const CATEGORY_SHORT_ICONS = [
  <Terminal size={14} key="fe" />,
  <Server size={14} key="be" />,
  <Smartphone size={14} key="mob" />,
  <Cpu size={14} key="iot" />,
  <Sparkles size={14} key="ai" />,
  <Layers size={14} key="db" />
];
