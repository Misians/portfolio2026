import { personalData, skills, timelineData, publicationsData, projectsData } from '../data/content';
import en from './locales/en';
import pt from './locales/pt';
import fr from './locales/fr';
import de from './locales/de';
import es from './locales/es';
import zh from './locales/zh';

const LOCALE_MAP = { en, pt, fr, de, es, zh };

const PROJECT_CATEGORY_KEYS = [
  'iot',
  'web',
  'web',
  'web',
  'iot',
  'web',
  'web',
  'web',
  'web',
  'web',
  'web',
  'backend',
  'backend',
  'web'
];

const TIMELINE_IS_WORK = [false, true, true, false, false];

export function getLocalizedContent(lang = 'en') {
  const pack = LOCALE_MAP[lang] || LOCALE_MAP.en;

  return {
    personal: {
      ...personalData,
      ...pack.personal
    },
    skills: skills.map((base, idx) => ({
      ...base,
      ...(pack.skills[idx] || {})
    })),
    timeline: timelineData.map((base, idx) => ({
      ...base,
      ...(pack.timeline[idx] || {}),
      isWork: TIMELINE_IS_WORK[idx] ?? false
    })),
    publications: publicationsData.map((base, idx) => {
      const loc = pack.publications[idx] || {};
      const gallery = base.gallery
        ? base.gallery.map((slide, sIdx) => ({
            ...slide,
            label: loc.galleryLabels?.[sIdx] || slide.label
          }))
        : undefined;
      return {
        ...base,
        status: loc.status || base.status,
        authors: loc.authors || base.authors,
        desc: loc.desc || base.desc,
        gallery
      };
    }),
    projectCategories: pack.projectCategories,
    projects: projectsData.map((base, idx) => {
      const loc = pack.projects[idx] || {};
      const categoryKey = PROJECT_CATEGORY_KEYS[idx] || 'web';
      const gallery = base.gallery
        ? base.gallery.map((slide, sIdx) => ({
            ...slide,
            label: loc.galleryLabels?.[sIdx] || slide.label
          }))
        : undefined;
      return {
        ...base,
        categoryKey,
        category: pack.projectCategories[categoryKey] || base.category,
        title: loc.title || base.title,
        status: loc.status || base.status,
        desc: loc.desc || base.desc,
        highlights: loc.highlights || base.highlights,
        gallery
      };
    })
  };
}
