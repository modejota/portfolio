import type { APIRoute } from 'astro';
import { defaultLang, homePath, languages, langs } from '#/i18n/config';

// Every URL lists all language versions, itself included, plus x-default (Google's hreflang rules)
export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const lastmod = new Date().toISOString().slice(0, 10);
  const alternates = [
    ...langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${languages[l].htmlLang}" href="${abs(homePath(l))}"/>`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(homePath(defaultLang))}"/>`,
  ].join('\n');
  const urls = langs
    .map((l) => `  <url>\n    <loc>${abs(homePath(l))}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
