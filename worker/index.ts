// Runs for every request (run_worker_first in wrangler.jsonc): sends www to the bare domain, then serves static assets.
// Picks the language for the home page: explicit choice (cookie) > browser Accept-Language > English.

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

type Lang = 'en' | 'es';

const COOKIE = 'lang';
const VARY = 'Accept-Language, Cookie';

function fromCookie(header: string | null): Lang | null {
  const match = /(?:^|;\s*)lang=(en|es)(?:;|$)/.exec(header ?? '');
  return match ? (match[1] as Lang) : null;
}

// First supported language in the visitor's preference order ("ca-ES, es;q=0.9, en;q=0.8" -> es)
function fromAcceptLanguage(header: string | null): Lang {
  const prefs = (header ?? '')
    .split(',')
    .map((part, index) => {
      const [tag = '', ...params] = part.trim().split(';');
      const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
      return { lang: tag.trim().toLowerCase().split('-')[0], q: q ? Number(q.slice(2)) : 1, index };
    })
    .filter((p) => p.lang && p.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  const match = prefs.find((p) => p.lang === 'es' || p.lang === 'en');
  return match?.lang === 'es' ? 'es' : 'en';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // www.modejota.com -> modejota.com (single canonical host, permanent redirect)
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    const isHome = url.pathname === '/' && (request.method === 'GET' || request.method === 'HEAD');
    if (!isHome) return env.ASSETS.fetch(request);

    const lang = fromCookie(request.headers.get('Cookie')) ?? fromAcceptLanguage(request.headers.get('Accept-Language'));

    if (lang === 'es') {
      url.pathname = '/es/';
      return new Response(null, {
        status: 302,
        headers: { Location: url.toString(), Vary: VARY, 'Cache-Control': 'private, no-cache' },
      });
    }

    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    response.headers.set('Vary', VARY);
    return response;
  },
};
