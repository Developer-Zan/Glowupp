import { copyFile, mkdir, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'dist');
const assets = [
  'index.html',
  'privacy-policy.html',
  'terms-of-service.html',
  'data-deletion.html',
  'admin/index.html',
  'admin/home.js',
  'admin/session.js',
  'admin/reports.html',
  'admin/reports.js',
  'admin/users.html',
  'admin/users.js',
  'admin/waitlist.html',
  'admin/waitlist.js',
  'admin/posts.html',
  'admin/posts.js',
  'admin/settings.html',
  'admin/settings.js',
  'admin/log.html',
  'admin/log.js',
  'admin/config.js',
  'admin/admin.css',
  'base.css',
  'site.css',
  'legal.css',
  'analytics.js',
  'site.js',
  'characters.js',
  'chest.js',
  'character-final.riv',
  'chest-final.riv',
  'chest-start.webp',
  'vendor/rive.js',
  'vendor/rive.wasm',
  'fonts/archivo-expanded.woff2',
  'fonts/dm-sans.woff2',
  'favicon.png',
  'upp-share.png',
  'robots.txt',
  'sitemap.xml',
  'Upp.svg',
  'logo.svg',
  'upp-workout-path.webp',
  'upp-active-run.webp',
  'upp-nutrition.jpg',
  'upp-progress.jpg',
  'upp-quests.webp',
  'upp-chest-rare.webp',
  'character-start.webp',
  'character-lifter.webp',
  'character-runner.webp',
  'character-eater.webp',
  'character-champion.webp',
  'character-everyday-f.webp',
  'character-pointing.webp'
];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await Promise.all(assets.map(async asset => {
  await mkdir(dirname(resolve(output, asset)), { recursive: true });
  await copyFile(resolve(root, asset), resolve(output, asset));
}));
await copyFile(resolve(root, 'cloudflare/_headers'), resolve(output, '_headers'));
console.log(`Built ${assets.length} public assets in dist/`);
