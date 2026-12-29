# Upp landing page

The site is a dependency-free static landing page deployed by Netlify. Waitlist submissions are handled by a Netlify Function and stored in Upstash Redis.

## Netlify setup

1. Create an Upstash Redis database.
2. In **Netlify → Project configuration → Environment variables**, add:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
   - `RESEND_API_KEY`
   - `WAITLIST_FROM_EMAIL` (for example, `Upp <hello@yourdomain.com>`)
3. Make all variables available to the **Functions** scope.
4. Trigger a fresh production deploy after saving them.

Do not put the real token in this repository or in `netlify.toml`. The standard token is only read by `netlify/functions/waitlist.js` at runtime.

Before adding the Resend variables, verify your sending domain in Resend. The confirmation email is sent only for a new address and uses an idempotency key to prevent duplicate delivery. A temporary email-provider failure does not remove the signup.

The frontend posts to `/api/waitlist`. Netlify rewrites that path to the deployed function using `netlify.toml`. Emails are stored in the `waitlist:entries` Redis hash with atomic duplicate protection and per-IP rate limiting. The public `/api/waitlist-count` endpoint returns only the unique-entry count and is cached; it never exposes addresses.

## Cloudflare setup

The same code also runs as a Cloudflare Worker. `cloudflare/worker.mjs` passes requests to the handlers in `netlify/functions`, so keep that folder. Settings are in `wrangler.jsonc`, and security headers in `cloudflare/_headers`.

1. In **Workers & Pages**, create a Worker from this repository and name it `upp`, the name in `wrangler.jsonc`.
2. Set the build command to `npm run build` and the deploy command to `npx wrangler deploy`.
3. Add the four variables listed above to the Worker's **Variables and Secrets** (runtime, not build), as secrets.
4. Test the waitlist on the `workers.dev` address. It writes to the real waitlist.
5. Add the domain to Cloudflare and compare every DNS record with the old provider before changing nameservers. Keep mail records (MX, SPF, DKIM, DMARC) as **DNS only**.
6. Add `glowupp.org` as a custom domain on the Worker, and redirect `www` to it.

## Admin pages

`/admin` is the private area for the Upp team: one Google sign-in, then the tools. The server checks the account on every call; the allowed addresses are in Firestore under `system_config/moderators`, field `emails`. Addresses that are also in the field `owners` can use the app switches, change the team, download a person’s data and write Community posts.

| Page | Server |
|---|---|
| `/admin/reports` keeps or removes reported posts | Firebase function `adminReports` |
| `/admin/users` finds, suspends, restores or deletes an account, and can email the person | Firebase function `adminUsers`; `netlify/functions/admin-notify.js` sends the emails with Resend |
| The list of all accounts, “More about this account”, `/admin/posts`, `/admin/settings`, `/admin/log` and the numbers on `/admin` | Firebase function `adminConsole`; until it is deployed these show “Not switched on yet” |
| `/admin/waitlist` shows and downloads the waitlist, and removes an address | `netlify/functions/admin-waitlist.js`, which asks `adminReports` whether the account is a moderator |

- Never put passwords, allowed addresses or other secrets in `admin/`: everybody can read these files.
- Show post text only with `textContent`, because users write it.
- Do not load analytics or other people's scripts on this page.

## Local verification

With Node.js installed:

```sh
npm run check
npm run build
```

Use `netlify dev` when you want to test the complete function route locally with values from a local `.env` file.
