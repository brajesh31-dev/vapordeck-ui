// Example: node look.mjs http://localhost:8000/cd-dial/ vapordeck-cd-dial out.png "0:el.togglePlay(); 0.4:el.selectTrack(2)" "0,0.2,0.4,0.6,1"
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const [inputUrl, tag, output, schedule = '', frames = '0,0.5,1,1.5,2'] = process.argv.slice(2);
if (!output) {
  console.error('usage: node look.mjs URL TAG OUT.png "t:el.togglePlay(); t:el.selectTrack(2)" "t1,t2,..."');
  process.exit(1);
}
const url = new URL(inputUrl);
if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('Use an HTTP(S) demo URL without credentials.');
const supportedTags = new Set(['vapordeck-cd-dial', 'vapordeck-eq', 'vapordeck-pool-slider', 'vapordeck-toggle', 'vapordeck-cascade-button', 'vapordeck-crt-tabs', 'vapordeck-statue']);
if (!supportedTags.has(tag)) throw new Error('Choose a VaporDeck custom element name.');
if (!output.toLowerCase().endsWith('.png')) throw new Error('Output must be a PNG filename.');
const out = resolve(output);
function seconds(value) {
  const t = Number(value);
  if (!value.trim() || !Number.isFinite(t) || t < 0 || t > 60) throw new Error('Use timestamps between 0 and 60 seconds.');
  return t;
}
function parseAction(input) {
  const match = /^([^:]+):\s*el[.](togglePlay|selectTrack|setPlaying|scratchPulse|click)\(([^)]*)\)$/.exec(input);
  if (!match) throw new Error('Only documented VaporDeck capture actions are supported.');
  const [, time, kind, raw] = match;
  const t = seconds(time);
  let value = null;
  if (kind === 'togglePlay' || kind === 'click') {
    if (raw.trim()) throw new Error('This action takes no arguments.');
  } else {
    value = JSON.parse(raw);
    const ok = kind === 'selectTrack' ? Number.isInteger(value) && value >= 0 && value <= 4
      : kind === 'setPlaying' ? typeof value === 'boolean'
      : typeof value === 'number' && value >= 0 && value <= 1;
    if (!ok) throw new Error('Invalid value for the selected action.');
  }
  return { t, kind, value };
}

const actions = schedule.split(';').map(s => s.trim()).filter(Boolean).map(parseAction).sort((a, b) => a.t - b.t);
const times = frames.split(',').map(seconds).sort((a, b) => a - b);
if (times.length > 24 || actions.length > 48) throw new Error('Use up to 24 frames and 48 actions.');
const width = Number(process.env.W || 760);
if (!Number.isInteger(width) || width < 320 || width > 1920) throw new Error('Use a capture width between 320 and 1920.');

const require = createRequire(process.env.PW || import.meta.url);
const { chromium } = require('playwright-core');
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/chromium', args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
let dir;
try {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(url.href, { waitUntil: 'load' });
  await page.waitForFunction((name) => customElements.get(name) && document.querySelector(name) && window.VaporDeck, tag);
  await page.waitForTimeout(800);
  await page.evaluate(() => { VaporDeck.paused = true; });

  dir = mkdtempSync(join(tmpdir(), 'vapordeck-look-'));
  const files = [];
  const step = (dt) => page.evaluate((n) => { for (let i = 0; i < n; i++) VaporDeck.advance(1 / 60); }, Math.round(dt * 60));
  let now = 0, cursor = 0;
  for (const t of times) {
    while (cursor < actions.length && actions[cursor].t <= t) {
      const action = actions[cursor++];
      await step(action.t - now);
      now = action.t;
      await page.evaluate(({ tag, kind, value }) => {
        const el = document.querySelector(tag);
        switch (kind) {
          case 'togglePlay': el.togglePlay(); break;
          case 'selectTrack': el.selectTrack(value); break;
          case 'setPlaying': el.setPlaying(value); break;
          case 'scratchPulse': el.scratchPulse(value); break;
          case 'click': el.click(); break;
          default: throw new Error('Unsupported capture action.');
        }
      }, { tag, kind: action.kind, value: action.value });
    }
    await step(t - now);
    now = t;
    const file = join(dir, `f${files.length}.png`);
    const box = await page.locator(tag).boundingBox();
    if (!box) throw new Error('The requested component is not visible.');
    const pad = 40;
    await page.screenshot({ path: file, clip: { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: box.width + pad * 2, height: box.height + pad * 2 } });
    files.push(file);
  }
  if (errors.length) throw new Error(`Page errors: ${errors.join(' | ')}`);
  execFileSync('magick', ['montage', ...files.flatMap((file, i) => ['-label', `${times[i]}s`, file]), '-tile', `${Math.min(files.length, 4)}x`, '-geometry', '+6+6', '-background', '#F4F1EA', out]);
  console.log(`${out}: ${files.length} frames`);
} finally {
  if (dir) rmSync(dir, { recursive: true, force: true });
  await browser.close();
}
