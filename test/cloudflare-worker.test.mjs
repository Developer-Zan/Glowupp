import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import worker from '../cloudflare/worker.mjs';

const call = (path, options) => worker.fetch(new Request(`https://upp.example${path}`, options));
const configure = () => {
  process.env.UPSTASH_REDIS_REST_URL = 'https://redis.example';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'secret';
  delete process.env.RESEND_API_KEY;
};

test('worker saves a signup and limits by the address Cloudflare reports', async t => {
  configure();
  let command;
  t.mock.method(global, 'fetch', async (_url, options) => {
    command = JSON.parse(options.body);
    return { ok: true, json: async () => ({ result: [1, 5] }) };
  });
  const response = await call('/api/waitlist', {
    method: 'POST',
    headers: { 'cf-connecting-ip': '203.0.113.9', 'x-forwarded-for': '1.1.1.1', 'x-nf-client-connection-ip': '2.2.2.2' },
    body: JSON.stringify({ email: 'Person@Example.com' })
  });
  assert.equal(response.status, 201);
  assert.equal((await response.json()).count, 5);
  const expected = createHash('sha256').update('203.0.113.9').digest('hex').slice(0, 24);
  assert.ok(command.includes(`waitlist:rate:${expected}`));
  assert.ok(command.includes('person@example.com'));
});

test('worker returns the count without Netlify headers', async t => {
  configure();
  t.mock.method(global, 'fetch', async () => ({ ok: true, json: async () => ({ result: 127 }) }));
  const response = await call('/api/waitlist-count');
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { count: 127 });
  assert.equal(response.headers.get('Netlify-CDN-Cache-Control'), null);
});

test('worker rejects wrong methods and unknown paths', async () => {
  assert.equal((await call('/api/waitlist')).status, 405);
  assert.equal((await call('/api/waitlist-count', { method: 'POST', body: '{}' })).status, 405);
  assert.equal((await call('/api/nothing')).status, 404);
});

test('worker passes the sign-in on to the admin waitlist', async t => {
  configure();
  const seen = [];
  t.mock.method(global, 'fetch', async (url, options) => {
    seen.push(options.headers.Authorization);
    return { status: 403 };
  });
  const options = { method: 'POST', body: JSON.stringify({ action: 'find', email: 'a@b.co' }) };
  assert.equal((await call('/api/admin-waitlist', options)).status, 401);
  assert.equal((await call('/api/admin-waitlist', { ...options, headers: { authorization: 'Bearer token' } })).status, 403);
  assert.deepEqual(seen, ['Bearer token']);
});
