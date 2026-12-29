const { createHash } = require('node:crypto');
const { json } = require('./waitlist.js');

// The Firebase function already checks the Google account against the moderators list, so it decides here too.
const MODERATOR_CHECK = 'https://us-central1-looksmaxingapp.cloudfunctions.net/adminReports';

async function checkModerator(authorization) {
  if (!/^Bearer \S+$/.test(authorization)) return json(401, { error: 'sign-in' });
  const response = await fetch(MODERATOR_CHECK, {
    method: 'POST',
    headers: { Authorization: authorization, 'Content-Type': 'application/json', Origin: 'https://glowupp.org' },
    body: JSON.stringify({ action: 'list' })
  });
  if (response.status === 200) return null;
  if (response.status === 401) return json(401, { error: 'sign-in' });
  if (response.status === 403) return json(403, { error: 'not-allowed' });
  throw new Error(`Moderator check responded with ${response.status}`);
}

async function redis(command) {
  const response = await fetch(process.env.UPSTASH_REDIS_REST_URL.replace(/\/$/, ''), {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command)
  });
  if (!response.ok) throw new Error(`Storage responded with ${response.status}`);
  const data = await response.json();
  if (data.error) throw new Error(data.error);
  return data.result;
}

// An entry edited by hand can be broken JSON. It then has no date, but still shows up and can be removed.
function joinedAt(record) {
  try { return String(JSON.parse(record).submittedAt || ''); } catch { return ''; }
}

async function handler(event) {
  if (event.httpMethod !== 'POST') return json(405, { error: 'bad-request' }, { Allow: 'POST' });
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    console.error('Waitlist storage is not configured.');
    return json(503, { error: 'server' });
  }

  try {
    const refused = await checkModerator(String(event.headers?.authorization || ''));
    if (refused) return refused;

    let body;
    try { body = JSON.parse(event.body || '{}'); } catch { return json(400, { error: 'bad-request' }); }
    if (body?.action === 'list') {
      // Address, record, address, record, …
      const pairs = await redis(['HGETALL', 'waitlist:entries']), entries = [];
      for (let i = 0; i < pairs.length; i += 2) entries.push({ email: pairs[i], submittedAt: joinedAt(pairs[i + 1]) });
      entries.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
      return json(200, { entries });
    }
    const email = String(body?.email || '').trim().toLowerCase();
    if (!email || email.length > 254) return json(400, { error: 'bad-request' });

    if (body.action === 'find') {
      const record = await redis(['HGET', 'waitlist:entries', email]);
      return json(200, { entry: record ? { email, submittedAt: joinedAt(record) } : null });
    }
    if (body.action === 'remove') {
      // Both places where waitlist.js stores the address, in one step.
      const hash = createHash('sha256').update(email).digest('hex');
      const script = "redis.call('DEL', KEYS[1]) return redis.call('HDEL', KEYS[2], ARGV[1])";
      const removed = await redis(['EVAL', script, '2', `waitlist:email:${hash}`, 'waitlist:entries', email]);
      return json(200, { removed: removed === 1 });
    }
    return json(400, { error: 'bad-request' });
  } catch (error) {
    console.error('Admin waitlist failed:', error.message);
    return json(500, { error: 'server' });
  }
}

exports.handler = handler;
