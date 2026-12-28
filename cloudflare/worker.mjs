// Runs the same waitlist handlers as Netlify, behind Cloudflare's request format.
import waitlist from '../netlify/functions/waitlist.js';
import waitlistCount from '../netlify/functions/waitlist-count.js';

const routes = {
  '/api/waitlist': waitlist.handler,
  '/api/waitlist-count': waitlistCount.handler
};

export default {
  async fetch(request) {
    const handler = routes[new URL(request.url).pathname];
    if (!handler) return new Response('Not found', { status: 404 });

    const { statusCode, headers, body } = await handler({
      httpMethod: request.method,
      body: await request.text(),
      // Only Cloudflare's own header is passed on, so a visitor cannot fake an
      // address to get around the sign-up limit.
      headers: { 'x-forwarded-for': request.headers.get('cf-connecting-ip') || 'unknown' }
    });
    const response = new Response(body, { status: statusCode, headers });
    response.headers.delete('Netlify-CDN-Cache-Control');
    response.headers.set('X-Content-Type-Options', 'nosniff');
    return response;
  }
};
