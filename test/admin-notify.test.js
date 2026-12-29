const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { handler, REASONS } = require('../netlify/functions/admin-notify.js');

const post = (body, authorization = 'Bearer token') => handler({ httpMethod: 'POST', headers: { authorization }, body: JSON.stringify(body) });
const suspended = { uid: 'u1', email: 'runner@example.com', disabled: true, deletion: '' };
const deleted = { uid: 'u1', email: '', disabled: false, deletion: 'succeeded' };
const suspend = { kind: 'suspend', uid: 'u1', reason: 'spam' };
const remove = { kind: 'delete', uid: 'u1', reason: 'request', email: 'runner@example.com' };

function setup(t, { status = 200, user = suspended, resend = true } = {}) {
  process.env.RESEND_API_KEY = 'key';
  process.env.WAITLIST_FROM_EMAIL = 'Upp <hello@example.com>';
  t.mock.restoreAll();
  const sent = [];
  t.mock.method(console, 'error', () => {});
  t.mock.method(global, 'fetch', async (url, options) => {
    if (String(url).endsWith('/adminUsers')) {
      assert.equal(options.headers.Authorization, 'Bearer token');
      return { status, json: async () => ({ user }) };
    }
    assert.equal(url, 'https://api.resend.com/emails');
    sent.push(JSON.parse(options.body));
    return { ok: resend, status: resend ? 200 : 500 };
  });
  return sent;
}

test('only a moderator can send, and only what the form allows', async t => {
  for (const [status, expected] of [[401, 401], [403, 403], [500, 502]]) {
    const sent = setup(t, { status });
    assert.equal((await post(suspend)).statusCode, expected);
    assert.equal(sent.length, 0);
  }
  const sent = setup(t);
  assert.equal((await post(suspend, '')).statusCode, 401);
  for (const change of [{ kind: 'hello' }, { uid: '' }, { reason: 'nope' }, { reason: 'constructor' }, { reason: 'request' }, { reason: 'other' }, { note: 'x'.repeat(1001) }]) {
    assert.equal((await post({ ...suspend, ...change })).statusCode, 400, JSON.stringify(change).slice(0, 40));
  }
  assert.equal(sent.length, 0);
});

test('suspension email goes to the address of the account, with reason, details and a way to object', async t => {
  const sent = setup(t);
  assert.equal((await post({ ...suspend, email: 'other@example.com', note: 'Fake <b>likes</b>\non 3 posts' })).statusCode, 200);
  assert.deepEqual(sent[0].to, ['runner@example.com']);
  assert.equal(sent[0].reply_to, 'info@glowupp.org');
  assert.match(sent[0].subject, /suspended/);
  assert.ok(sent[0].text.includes(`Reason: ${REASONS.spam.text}`));
  assert.ok(sent[0].text.includes('sections 7 and 13'));
  assert.ok(sent[0].text.includes('If you think we made a mistake'));
  assert.ok(!sent[0].html.includes('<b>likes'));
  assert.ok(sent[0].html.includes('&#60;b&#62;likes'));
});

test('deletion email goes to the address the moderator deleted', async t => {
  const sent = setup(t, { user: deleted });
  assert.equal((await post(remove)).statusCode, 200);
  assert.deepEqual(sent[0].to, ['runner@example.com']);
  assert.ok(sent[0].text.includes('As you asked, we have deleted'));
  assert.ok(!sent[0].text.includes('Terms of Service'));
  assert.equal((await post({ ...remove, email: 'a@b.co, c@d.co' })).statusCode, 400);
  assert.equal(sent.length, 1);
});

test('someone whose account may be stolen is offered help, not blamed', async t => {
  const sent = setup(t);
  assert.equal((await post({ ...suspend, reason: 'compromised' })).statusCode, 200);
  assert.ok(sent[0].text.includes('help you get your account back'));
  assert.ok(!sent[0].text.includes('disappointing'));
});

test('restored email needs no reason and goes to the address of the account', async t => {
  const sent = setup(t, { user: { ...suspended, exists: true, disabled: false } });
  assert.equal((await post({ kind: 'restore', uid: 'u1', email: 'other@example.com', note: 'Sorry, our mistake.' })).statusCode, 200);
  assert.deepEqual(sent[0].to, ['runner@example.com']);
  assert.match(sent[0].subject, /active again/);
  assert.ok(sent[0].text.includes('Sorry, our mistake.'));
  assert.ok(!sent[0].text.includes('Reason'));
});

test('a message written by a moderator goes to the address of the account', async t => {
  const sent = setup(t, { user: { ...suspended, exists: true, disabled: false } });
  const message = { kind: 'message', uid: 'u1', subject: 'About your\r\n <i>question</i>', note: 'First line.\n\nSecond line.', email: 'other@example.com' };
  assert.equal((await post(message)).statusCode, 200);
  assert.deepEqual(sent[0].to, ['runner@example.com']);
  assert.equal(sent[0].subject, 'About your <i>question</i>');
  assert.ok(sent[0].text.includes('First line.\n\nSecond line.'));
  assert.ok(!sent[0].html.includes('<i>'));
  for (const change of [{ subject: '' }, { subject: 'x'.repeat(151) }, { note: ' ' }, { note: 'x'.repeat(5001) }]) {
    assert.equal((await post({ ...message, ...change })).statusCode, 400);
  }
  assert.equal(sent.length, 1);
});

test('nothing is sent when the decision did not happen', async t => {
  let sent = setup(t, { user: { ...suspended, disabled: false } });
  assert.equal((await post(suspend)).statusCode, 409);
  assert.equal((await post(remove)).statusCode, 409);
  assert.equal(sent.length, 0);
  sent = setup(t, { user: { ...suspended, exists: true } });
  assert.equal((await post({ kind: 'restore', uid: 'u1' })).statusCode, 409);
  assert.equal(sent.length, 0);
  sent = setup(t, { user: { ...suspended, uid: 'someone-else' } });
  assert.equal((await post(suspend)).statusCode, 409);
  assert.equal(sent.length, 0);
});

test('reports a failed delivery', async t => {
  setup(t, { resend: false });
  const response = await post(suspend);
  assert.deepEqual([response.statusCode, JSON.parse(response.body)], [502, { error: 'email-failed' }]);
});

test('the form offers exactly the reasons the emails know', () => {
  const html = readFileSync(join(__dirname, '../admin/users.html'), 'utf8');
  const select = html.slice(html.indexOf('<select name="reason">'), html.indexOf('</select>', html.indexOf('<select name="reason">')));
  const options = [...select.matchAll(/<option value="(\w+)"(?: data-only="(\w+)")?>([^<]+)<\/option>/g)].map(([, key, only, text]) => [key, only, text]);
  assert.deepEqual(options, Object.entries(REASONS).map(([key, { only, text }]) => [key, only, text]));
});
