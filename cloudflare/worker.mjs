// Runs the same waitlist handlers as Netlify, behind Cloudflare's request format.
import waitlist from '../netlify/functions/waitlist.js';
import waitlistCount from '../netlify/functions/waitlist-count.js';
import adminWaitlist from '../netlify/functions/admin-waitlist.js';
import adminNotify from '../netlify/functions/admin-notify.js';

const routes = {
  '/api/waitlist': waitlist.handler,
  '/api/waitlist-count': waitlistCount.handler,
  '/api/admin-waitlist': adminWaitlist.handler,
  '/api/admin-notify': adminNotify.handler
};

export default {
  async fetch(request) {
    const handler = routes[new URL(request.url).pathname];
    if (!handler) return new Response('Not found', { status: 404 });

    const { statusCode, headers, body } = await handler({
      httpMethod: request.method,
      body: await request.text(),
      // The address comes only from Cloudflare's own header, so a visitor cannot
      // fake one to get around the sign-up limit.
      headers: {
        'x-forwarded-for': request.headers.get('cf-connecting-ip') || 'unknown',
        authorization: request.headers.get('authorization') || ''
      }
    });
    const response = new Response(body, { status: statusCode, headers });
    response.headers.delete('Netlify-CDN-Cache-Control');
    response.headers.set('X-Content-Type-Options', 'nosniff');
    return response;
  }
};
