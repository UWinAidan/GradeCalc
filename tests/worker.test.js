// Worker basics: /api/* and /auth/* never fall through to the static site; everything else is the static site.
// (Accounts, sessions and isolation: accounts.test.js.)
import assert from 'node:assert/strict';
import worker from '../worker/index.js';
import { makeEnv } from './fake-cloud.js';
import { readFileSync } from 'node:fs';

const env = makeEnv();
const get = (p) => worker.fetch(new Request('https://gradecalc.example.test' + p), env);

export const tests = [
  ['unknown /api route without a session → 401 JSON, no-store', async () => {
    const r = await get('/api/anything');
    assert.equal(r.status, 401);
    assert.equal(r.headers.get('Cache-Control'), 'no-store');
    assert.deepEqual(await r.json(), { error: 'signed_out' });
  }],
  ['unknown /auth route → 404 JSON', async () => assert.equal((await get('/auth/x')).status, 404)],
  ['other paths → static assets', async () => assert.equal(await (await get('/about.html')).text(), 'asset')],
  ['wrangler.jsonc: rate limits are 20/IP sign-in, 600/IP API, 120/user API, 60/user writes (60 s); no workers.dev', () => {
    const src = readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8');
    const cfg = JSON.parse(src.replace(/^\s*\/\/.*$/gm, ''));
    const rl = Object.fromEntries(cfg.ratelimits.map((r) => [r.name, r.simple]));
    assert.deepEqual(rl, {
      RL_AUTH: { limit: 20, period: 60 }, RL_API: { limit: 600, period: 60 },
      RL_USER: { limit: 120, period: 60 }, RL_WRITE: { limit: 60, period: 60 },
    });
    assert.equal(cfg.workers_dev, false);
    assert.equal(cfg.preview_urls, false);
  }],
];
