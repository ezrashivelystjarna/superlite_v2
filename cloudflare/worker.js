// Serves the built site (dist/) from Cloudflare the way GitHub Pages did, so visitors see no difference:
// one address (https, no www), permanent redirects to the trailing slash, files kept by browsers for ten minutes.
const HOME = 'ezrashively.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const ours = url.hostname === HOME || url.hostname === `www.${HOME}`;
    if (ours && (url.protocol !== 'https:' || url.hostname !== HOME)) {
      return Response.redirect(`https://${HOME}${url.pathname}${url.search}`, 301);
    }
    const found = await env.ASSETS.fetch(request);
    const headers = new Headers(found.headers);
    headers.set('Cache-Control', 'max-age=600');
    if (found.status === 307) return new Response(null, { status: 301, headers });
    const page = (headers.get('Content-Type') || '').startsWith('text/html');
    // no-transform: Cloudflare adds no script of its own and leaves addresses in the text alone.
    // It also stops Cloudflare compressing the page, so that happens here.
    if (page) headers.set('Cache-Control', 'max-age=600, no-transform');
    const accepts = request.cf?.clientAcceptEncoding ?? request.headers.get('Accept-Encoding') ?? '';
    if (page && found.body && request.method === 'GET' && /\bgzip\b/.test(accepts)) {
      headers.set('Content-Encoding', 'gzip');
      headers.append('Vary', 'Accept-Encoding');
      headers.delete('Content-Length');
      return new Response(found.body.pipeThrough(new CompressionStream('gzip')), { status: found.status, headers, encodeBody: 'manual' });
    }
    return new Response(found.body, { status: found.status, headers });
  },
};
