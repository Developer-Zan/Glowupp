const test = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { handler } = require('../netlify/functions/admin-waitlist.js');

const post = (body, authorization = 'Bearer token') => handler({ httpMethod: 'POST', headers: { authorization }, body: JSON.stringify(body) });
function setup(t, { moderator = 200, result = null } = {}) {
  process.env.UPSTASH_REDIS_REST_URL = 'https://redis.example';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'secret';
  const commands = [];
  t.mock.method(console, 'error', () => {});
  t.mock.method(global, 'fetch', async (url, options) => {
    if (String(url).includes('adminReports')) {
      assert.equal(options.headers.Authorization, 'Bearer token');
      return { status: moderator };
    }
    commands.push(JSON.parse(options.body));
    return { ok: true, json: async () => ({ result }) };
  });
  return commands;
}

test('refuses anyone the moderator check does not accept, before touching storage', async t => {
  for (const [moderator, status] of [[401, 401], [403, 403], [500, 500], [404, 500]]) {
    const commands = setup(t, { moderator });
    assert.equal((await post({ action: 'remove', email: 'a@b.co' })).statusCode, status);
    assert.equal(commands.length, 0);
    t.mock.restoreAll();
  }
  const commands = setup(t);
  assert.equal((await post({ action: 'find', email: 'a@b.co' }, '')).statusCode, 401);
  assert.equal(commands.length, 0);
});

test('finds an entry', async t => {
  const commands = setup(t, { result: JSON.stringify({ email: 'a@b.co', submittedAt: '2026-07-15T00:00:00.000Z' }) });
  const response = await post({ action: 'find', email: ' A@B.co ' });
  assert.deepEqual(JSON.parse(response.body), { entry: { email: 'a@b.co', submittedAt: '2026-07-15T00:00:00.000Z' } });
  assert.deepEqual(commands, [['HGET', 'waitlist:entries', 'a@b.co']]);
});

test('lists everyone, newest first, with only the address and the date', async t => {
  const record = (email, submittedAt) => [email, JSON.stringify({ email, submittedAt, source: 'hero' })];
  const commands = setup(t, { result: [...record('old@b.co', '2026-07-01T00:00:00.000Z'), ...record('new@b.co', '2026-07-15T00:00:00.000Z'), ...record('x@b.co')] });
  assert.deepEqual(JSON.parse((await post({ action: 'list' })).body).entries, [
    { email: 'new@b.co', submittedAt: '2026-07-15T00:00:00.000Z' }, { email: 'old@b.co', submittedAt: '2026-07-01T00:00:00.000Z' }, { email: 'x@b.co', submittedAt: '' }
  ]);
  assert.deepEqual(commands, [['HGETALL', 'waitlist:entries']]);
});

test('still shows an entry with a broken record', async t => {
  const broken = '{\n"email":"hand@b.co",\n}';
  setup(t, { result: ['hand@b.co', broken, 'a@b.co', JSON.stringify({ email: 'a@b.co', submittedAt: '2026-07-15T00:00:00.000Z' })] });
  const { statusCode, body } = await post({ action: 'list' });
  assert.equal(statusCode, 200);
  assert.deepEqual(JSON.parse(body).entries, [{ email: 'a@b.co', submittedAt: '2026-07-15T00:00:00.000Z' }, { email: 'hand@b.co', submittedAt: '' }]);
  t.mock.restoreAll();
  setup(t, { result: broken });
  assert.deepEqual(JSON.parse((await post({ action: 'find', email: 'hand@b.co' })).body), { entry: { email: 'hand@b.co', submittedAt: '' } });
});

test('removes both records of an address', async t => {
  const commands = setup(t, { result: 1 });
  assert.deepEqual(JSON.parse((await post({ action: 'remove', email: 'A@b.co' })).body), { removed: true });
  const hash = createHash('sha256').update('a@b.co').digest('hex');
  assert.deepEqual(commands[0].slice(2), ['2', `waitlist:email:${hash}`, 'waitlist:entries', 'a@b.co']);
});

test('rejects unknown actions and missing addresses', async t => {
  const commands = setup(t);
  assert.equal((await post({ action: 'nonsense', email: 'a@b.co' })).statusCode, 400);
  assert.equal((await post({ action: 'remove' })).statusCode, 400);
  assert.equal(commands.length, 0);
});
