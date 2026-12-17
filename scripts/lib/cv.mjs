// Renders the LaTeX CV body from the canonical data in /data.
// Pure functions: no file writes, no LaTeX needed. Used by build-cv.mjs and,
// via the CLI in render-cv.mjs, by the ai-job-search workspace.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const FILES = ['profile', 'labels', 'skills', 'education', 'projects', 'experience'];

export async function loadCvData(dataDir) {
  const entries = await Promise.all(
    FILES.map(async (name) => [name, JSON.parse(await readFile(join(dataDir, `${name}.json`), 'utf8'))]),
  );
  return Object.fromEntries(entries);
}

/** Escapes LaTeX specials; "×" becomes a math times sign. */
export function esc(text) {
  return text
    .replace(/([&%$#_])/g, '\\$1')
    .replace(/×/g, '$\\times$');
}

const pick = (value, lang) => (typeof value === 'string' ? value : value[lang]);

/** "2025-11" -> "November 2025" / "Noviembre 2025"; null -> Present / Actualidad. */
function cvMonth(value, lang, labels) {
  if (value === null) return labels.present[lang];
  const [year, month] = value.split('-');
  return `${labels.months.cv[lang][Number(month) - 1]} ${year}`;
}

const cvPeriod = (start, end, lang, labels) => `${cvMonth(start, lang, labels)} -- ${cvMonth(end, lang, labels)}`;

const onCv = (bullet) => !bullet.surfaces || bullet.surfaces.includes('cv');
const cvText = (bullet, lang) => (bullet.cv?.[lang] ?? bullet[lang]);

const itemize = (items, indent = '') =>
  [`\\begin{itemize}`, ...items.map((item) => `${indent}\\item ${item}`), `\\end{itemize}`].join('\n');

function renderHeader({ profile }, lang) {
  const { cv } = profile;
  const highlights = cv.highlights.map((h) => esc(h[lang])).join(' \\textbullet{} ');
  return [
    '\\begin{center}',
    `    \\textbf{\\LARGE ${esc(`${profile.name.first} ${profile.name.last}`)}}\\\\[2pt]`,
    `    \\textbf{${esc(cv.role[lang])}} \\textbullet{} ${highlights}\\\\[2pt]`,
    `    ${esc(cv.location[lang])} \\textbullet{} \\href{${cv.website.url}}{${cv.website.label}} \\textbullet{} \\href{mailto:${profile.email}}{${profile.email}} \\textbullet{} \\href{tel:${profile.phone.tel}}{${profile.phone.display}}\\\\`,
    `    LinkedIn: \\href{${profile.linkedin.cvUrl}}{${profile.linkedin.cvLabel}} \\textbullet{} GitHub: \\href{${profile.github.cvUrl}}{${profile.github.cvLabel}}`,
    '\\end{center}',
  ].join('\n');
}

function section(key, { labels }, lang, body) {
  return [`\\cvsection{${esc(labels.cv.sections[key][lang])}}`, '', body].join('\n');
}

function renderExperience(data, lang) {
  const { experience, labels } = data;
  const { company } = experience;
  const head = `\\textbf{${esc(company.cv.title[lang])}} \\textbar{} \\textbf{${esc(company.legalName)}} \\textbar{} ${esc(company.location[lang])} \\hfill ${cvPeriod(company.start, company.end, lang, labels)}`;

  const blocks = experience.projects.map((project) => {
    const bullets = project.bullets.filter(onCv).map((b) => esc(cvText(b, lang)));
    const subtitle = project.cv.subtitle ? ` -- ${esc(project.cv.subtitle[lang])}` : '';
    return [
      `\\textbf{${esc(project.cv.name[lang])}}${subtitle} \\hfill ${cvPeriod(project.start, project.end, lang, labels)}`,
      itemize(bullets),
    ].join('\n');
  });

  return [
    head,
    '',
    esc(company.cv.intro[lang]),
    '',
    '\\vspace{1pt}',
    `\\textit{${esc(labels.cv.projectsAt[lang])}}`,
    '\\begin{cvprojects}',
    blocks.join('\n\n'),
    '\\end{cvprojects}',
  ].join('\n');
}

function renderPersonalProjects(data, lang) {
  return data.projects.personal
    .map((project) => {
      const href = `\\href{${project.link.url}}{${project.link.label}}`;
      const bullets = project.bullets.filter(onCv).map((b) =>
        cvText(b, lang).split('{link}').map(esc).join(href),
      );
      return [`\\textbf{${esc(project.cvTitle[lang])}} -- ${esc(project.org[lang])}`, itemize(bullets, '    ')].join('\n');
    })
    .join('\n\n');
}

function renderSkills(data, lang) {
  return data.skills.cvGroups
    .map((group) => `\\textbf{${esc(group.name[lang])}:} ${group.items.map((item) => esc(pick(item, lang))).join(', ')}`)
    .join('\n\n');
}

function renderEducation(data, lang) {
  return data.education.degrees
    .map((degree) => {
      const specialty = degree.specialty ? ` (${esc(degree.specialty[lang])})` : '';
      return [
        `\\textbf{${esc(degree.title[lang])}${specialty}} -- ${esc(degree.school[lang])} \\hfill ${degree.start} -- ${degree.end}`,
        itemize(degree.cvBullets.map((b) => esc(b[lang])), '    '),
      ].join('\n');
    })
    .join('\n\n');
}

function renderCertifications(data, lang) {
  const { labels, education } = data;
  const certs = education.certifications.map((c) => esc(c.cvName[lang])).join(', ');
  const langs = education.languages.map((l) => `${esc(l.name[lang])} (${esc(l.cvLevel[lang])})`).join(', ');
  return `\\textbf{${esc(labels.cv.certification[lang])}} ${certs} \\textbullet{} \\textbf{${esc(labels.cv.languages[lang])}} ${langs}`;
}

/** Returns the full document body (everything between \begin{document} and \end{document}). */
export function renderCvBody(data, lang) {
  return [
    renderHeader(data, lang),
    '',
    section('summary', data, lang, esc(data.profile.cv.summary[lang])),
    '',
    section('experience', data, lang, renderExperience(data, lang)),
    '',
    section('projects', data, lang, renderPersonalProjects(data, lang)),
    '',
    section('skills', data, lang, renderSkills(data, lang)),
    section('education', data, lang, renderEducation(data, lang)),
    '',
    section('certifications', data, lang, renderCertifications(data, lang)),
  ].join('\n');
}

export function renderCv(data, lang, template) {
  return template.replace('%%CV_BODY%%', () => renderCvBody(data, lang).replace(/\n$/, ''));
}
