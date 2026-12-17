// Builds the career-fact sections of the site (skills, experience, education)
// from the canonical JSON in /data, which also feeds the CV generator.
// Edit the facts in /data, not here. Presentation-only copy lives in en.ts / es.ts.
import type { TechKey } from '#/data/tech';
import type { Lang } from '#/i18n/config';
import type { Content } from '#/data/types';
import educationData from '../../../data/education.json';
import experienceData from '../../../data/experience.json';
import labels from '../../../data/labels.json';
import skillsData from '../../../data/skills.json';

type Localised = { en: string; es: string };

const t = (value: Localised, lang: Lang): string => value[lang];

/** "2025-11" -> "Nov 2025" / "Nov. 2025"; null -> "Present" / "Actualidad". */
function monthLabel(value: string | null, lang: Lang): string {
  if (value === null) return labels.present[lang];
  const [year, month] = value.split('-');
  return `${labels.months.site[lang][Number(month) - 1]} ${year}`;
}

const sitePeriod = (start: string, end: string | null, lang: Lang): string =>
  `${monthLabel(start, lang)} — ${monthLabel(end, lang)}`;

export function sharedContent(lang: Lang): Pick<Content, 'skills' | 'experience' | 'education'> {
  const { company, projects } = experienceData;

  return {
    skills: skillsData.groups.map((group) => ({
      id: group.id,
      name: t(group.name, lang),
      items: group.items as TechKey[],
    })),

    experience: {
      company: company.name,
      logo: company.logo,
      location: t(company.location, lang),
      period: sitePeriod(company.start, company.end, lang),
      summary: t(company.summary, lang),
      roles: company.roles.map((role) => ({ title: t(role.title, lang), period: t(role.period, lang) })),
      projects: projects.map((project) => ({
        name: t(project.name, lang),
        domain: t(project.domain, lang),
        period: sitePeriod(project.start, project.end, lang),
        role: t(project.role, lang),
        description: t(project.description, lang),
        highlights: project.bullets
          .filter((bullet) => !('surfaces' in bullet) || (bullet.surfaces as string[]).includes('site'))
          .map((bullet) => t(bullet, lang)),
        tech: project.tech as TechKey[],
      })),
    },

    education: {
      intro: t(educationData.intro, lang),
      degrees: educationData.degrees.map((degree) => ({
        level: t(degree.level, lang),
        title: t(degree.title, lang),
        school: degree.specialty ? `${t(degree.school, lang)} · ${t(degree.specialty, lang)}` : t(degree.school, lang),
        period: `${degree.start} — ${degree.end}`,
        facts: degree.facts.map((fact) => ({
          label: t(fact.label, lang),
          value: t(fact.value, lang),
          ...('url' in fact && fact.url ? { url: fact.url } : {}),
          ...('compact' in fact && fact.compact ? { compact: true } : {}),
        })),
        honours: {
          count: degree.honours.count,
          subjects: degree.honours.subjects[lang],
          ...('note' in degree.honours && degree.honours.note ? { note: t(degree.honours.note, lang) } : {}),
        },
      })),
      award: {
        title: t(educationData.award.title, lang),
        detail: t(educationData.award.detail, lang),
        year: educationData.award.year,
        url: educationData.award.url,
      },
      certifications: educationData.certifications.map((cert) => ({
        name: t(cert.name, lang),
        issuer: cert.issuer,
        year: cert.year,
        icon: cert.icon as TechKey,
      })),
      languages: educationData.languages.map((language) => ({
        name: t(language.name, lang),
        level: t(language.level, lang),
        cefr: language.cefr as 1 | 2 | 3 | 4 | 5 | 6,
        note: t(language.note, lang),
      })),
    },
  };
}
