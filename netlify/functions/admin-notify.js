const { json } = require('./waitlist.js');

// The Firebase function checks that the caller is a moderator and knows the real state of the account.
const ACCOUNTS = 'https://us-central1-looksmaxingapp.cloudfunctions.net/adminUsers';
const REPLY_TO = 'info@glowupp.org';
const TERMS = 'https://glowupp.org/terms-of-service';

// The same texts are the choices in admin/users.html. "terms" names the sections the decision rests on.
const REASONS = {
  request: { text: 'You asked us to delete it', only: 'delete' },
  spam: { text: 'Spam, bots, or manipulating followers, likes, XP or challenges', terms: '7 and 13' },
  harassment: { text: 'Harassing, hateful or discriminatory content', terms: '7 and 13' },
  inappropriate: { text: 'Sexually explicit, illegal or otherwise offensive content', terms: '7 and 13' },
  fake: { text: 'Impersonating another person, or a fake profile', terms: '7 and 13' },
  privacy: { text: 'Posting other people’s personal information without their consent', terms: '7 and 13' },
  security: { text: 'Interfering with the app or its security', terms: '7 and 13' },
  age: { text: 'The account belongs to a person under 15', terms: '4 and 13' },
  compromised: { text: 'Someone else may be using your account', only: 'suspend' },
  other: { text: 'Other' }
};

const escape = text => text.replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`);

const DECISIONS = {
  suspend: { subject: 'Your Upp account has been suspended', happened: user => user.disabled },
  restore: { subject: 'Your Upp account is active again', happened: user => user.exists && !user.disabled },
  delete: { subject: 'Your Upp account has been deleted', happened: user => user.deletion === 'succeeded' },
  // Written by the moderator, about anything.
  message: { happened: user => user.exists }
};

const ERASED = 'your Upp account and the personal data linked to it. This can’t be undone. Backup copies are overwritten or deleted within 30 days.';

function compose(kind, reasonKey, note, ownSubject) {
  const subject = kind === 'message' ? ownSubject : DECISIONS[kind].subject;
  const paragraphs = ['Hello,'];
  if (kind === 'message') {
    paragraphs.push(note);
  } else if (kind === 'restore') {
    paragraphs.push('Good news: your Upp account is active again. You can sign in as before, and your data is still there.');
    if (note) paragraphs.push(note);
    paragraphs.push('Thank you for your patience. If you have any questions, just reply to this email.');
  } else if (reasonKey === 'request') {
    paragraphs.push(`As you asked, we have deleted ${ERASED}`);
    if (note) paragraphs.push(note);
    paragraphs.push('Thank you for trying Upp. You’re always welcome back. If you did not ask for this, please reply to this email as soon as possible.');
  } else {
    const reason = REASONS[reasonKey];
    paragraphs.push(kind === 'suspend'
      ? 'We’re writing to let you know that we have suspended your Upp account. You can’t sign in for now, but your data has not been deleted.'
      : `We’re writing to let you know that we have deleted ${ERASED}`);
    paragraphs.push(`Reason: ${reasonKey === 'other' ? note : reason.text}`);
    if (note && reasonKey !== 'other') paragraphs.push(`Details: ${note}`);
    if (reason.terms) paragraphs.push(`This decision is based on sections ${reason.terms} of our Terms of Service: ${TERMS}`);
    paragraphs.push(reasonKey === 'compromised'
      ? 'We did this to protect you and your data. Please reply to this email and we’ll help you get your account back.'
      : 'We understand this may be disappointing. If you think we made a mistake, please reply to this email and tell us what happened. We’ll gladly look at it again.');
  }
  paragraphs.push('Kind regards,\nThe Upp team');

  const html = paragraphs
    .map(text => `<p style="margin:0 0 16px;">${escape(text).replace(TERMS, `<a href="${TERMS}" style="color:#17151c;">${TERMS}</a>`).replace(/\n/g, '<br>')}</p>`)
    .join('');
  return {
    subject,
    text: paragraphs.join('\n\n'),
    html: `<!doctype html><html lang="en"><body style="margin:0;padding:32px 20px;background:#ffffff;color:#17151c;font:16px/1.6 Arial,sans-serif;"><div style="max-width:560px;margin:0 auto;"><h1 style="margin:0 0 24px;font-size:26px;line-height:1.2;">${escape(subject)}</h1>${html}</div></body></html>`
  };
}

async function handler(event) {
  if (event.httpMethod !== 'POST') return json(405, { error: 'bad-request' }, { Allow: 'POST' });
  const authorization = String(event.headers?.authorization || '');
  if (!/^Bearer \S+$/.test(authorization)) return json(401, { error: 'sign-in' });
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.WAITLIST_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error('Account emails are not configured.');
    return json(503, { error: 'email-failed' });
  }

  let body;
  try { body = JSON.parse(event.body || '{}'); } catch { body = null; }
  const { kind, uid, reason } = body || {};
  const note = String(body?.note || '').trim();
  const decision = Object.hasOwn(DECISIONS, String(kind)) ? DECISIONS[kind] : null;
  const known = Object.hasOwn(REASONS, String(reason)) ? REASONS[reason] : null;
  const subject = String(body?.subject || '').replace(/\s+/g, ' ').trim();
  const explained = kind === 'restore' || (kind === 'message' && note && subject && subject.length <= 150)
    || (known && (!known.only || known.only === kind) && (reason !== 'other' || note));
  if (!decision || typeof uid !== 'string' || !uid || note.length > (kind === 'message' ? 5000 : 1000) || !explained) {
    return json(400, { error: 'bad-request' });
  }

  try {
    const check = await fetch(ACCOUNTS, {
      method: 'POST',
      headers: { Authorization: authorization, 'Content-Type': 'application/json', Origin: 'https://glowupp.org' },
      body: JSON.stringify({ action: 'find', query: uid })
    });
    if (check.status === 401) return json(401, { error: 'sign-in' });
    if (check.status === 403) return json(403, { error: 'not-allowed' });
    if (check.status !== 200) throw new Error(`Account check responded with ${check.status}`);
    const { user } = await check.json();

    // Never tell someone about a decision that did not happen.
    if (user?.uid !== uid || !decision.happened(user)) return json(409, { error: 'email-failed' });
    // A deleted account has no address any more, so the page sends the one it showed before.
    const to = kind === 'delete' ? String(body.email || '').trim() : user.email;
    if (!/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]{2,}$/.test(to) || to.length > 254) return json(400, { error: 'bad-request' });

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: REPLY_TO, ...compose(kind, reason, note, subject) })
    });
    if (!response.ok) throw new Error(`Resend responded with ${response.status}`);
    return json(200, { sent: true });
  } catch (error) {
    console.error('Account email failed:', error.message);
    return json(502, { error: 'email-failed' });
  }
}

exports.handler = handler;
exports.REASONS = REASONS;
