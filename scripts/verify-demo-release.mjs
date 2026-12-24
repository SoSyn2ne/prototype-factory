// Replay each film's real interaction through the published gallery, detail and demo.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from '../site/node_modules/playwright/index.mjs';

const { values: { base, date, screenshots }, positionals } = parseArgs({ allowPositionals: true, options: {
  base: { type: 'string' }, date: { type: 'string' }, screenshots: { type: 'boolean' },
} });
const site = URL.parse(base);
const ids = date === undefined
  ? [...new Set(positionals)]
  : Array.from({ length: 8 }, (_, i) => date + '-p00' + (i + 1));
if (!site || !/^https?:$/.test(site.protocol) || site.username || site.password ||
    (date !== undefined && positionals.length) || !ids.length ||
    !ids.every(id => /^\d{4}-\d{2}-\d{2}-p\d{3}$/.test(id))) {
  console.error('Usage: node scripts/verify-demo-release.mjs --base <site-url> [--screenshots] (--date YYYY-MM-DD | <project-id> ...)');
  process.exit(1);
}
const root = join(import.meta.dirname, '..');
const read = file => JSON.parse(readFileSync(join(root, file), 'utf8'));
const captions = read('site/lib/idea-captions.json');
const films = readdirSync(join(root, 'video')).filter(f => f.endsWith('.json')).map(f => read('video/' + f));
const output = join(root, '.tmp/verify-demo-release', site.hostname + '-' + (date ?? 'selected'));
if (screenshots) mkdirSync(output, { recursive: true });

async function playing(page, src, duration, muted) {
  const selector = `video[src="${src}"]`;
  await page.waitForFunction(selector => {
    const v = document.querySelector(selector);
    return v && !v.paused && v.currentTime > 0.1 && v.readyState >= 2 && getComputedStyle(v).opacity === '1';
  }, selector);
  const video = page.locator(selector);
  await video.waitFor({ state: 'visible' });
  const media = await video.evaluate(v => ({ duration: v.duration, muted: v.muted, width: v.videoWidth, height: v.videoHeight }));
  assert.ok(Math.abs(media.duration - duration) < 0.05, `${src} 길이 ${media.duration}초`);
  assert.equal(media.muted, muted, src + ' 음소거 설정');
  assert.deepEqual([media.width, media.height], muted ? [800, 500] : [1920, 1080], src + ' 해상도');
  return video;
}

async function replay(frame, action) {
  for (const [selector, value] of Object.entries(action.setup ?? {})) {
    const field = frame.locator(selector);
    if (await field.evaluate(el => el.tagName === 'SELECT')) await field.selectOption(value);
    else await field.fill(value);
  }
  const input = frame.locator(action.input);
  const result = frame.locator(action.result);
  await input.waitFor({ state: 'visible' });
  const before = await result.isVisible() ? await result.innerText() : '';
  if (await input.evaluate(el => el.matches('button, input[type=button], input[type=submit]'))) await input.click();
  else {
    await input.fill(action.value);
    await input.blur();
  }
  if (action.button) await frame.locator(action.button).click();
  await result.filter({ hasText: action.expect }).waitFor({ state: 'visible' });
  assert.notEqual(await result.innerText(), before, '조작해도 결과가 바뀌지 않아요.');
}

async function check(page, id) {
  const configs = films.filter(cfg => cfg.demo?.startsWith('../prototypes/' + id + '-'));
  assert.equal(configs.length, 1, '영상 원본 설정을 하나만 남겨 주세요.');
  const { action } = configs[0];
  const [title, summary, ...steps] = captions[id] ?? [];
  assert.match(title, /[가-힣]/);
  const shot = async (locator, name) => {
    if (screenshots) await locator.screenshot({ path: join(output, id + '-' + name + '.jpg'), quality: 75 });
  };
  await page.goto('/?video=1&q=' + (date ?? id), { waitUntil: 'domcontentloaded' });
  await page.locator('button[aria-controls="grid"][aria-pressed="true"]').waitFor();
  const card = page.locator(`#grid article:has(a[href="/p/${id}"])`);
  assert.equal(await card.locator('h3:visible').textContent(), title, '메인 제목');
  assert.equal(await card.locator('p:visible').textContent(), summary, '메인 설명');
  assert.equal(steps.length, 3, '사용 순서');
  assert.deepEqual(await card.locator('.gallery-flow li > span:visible').allTextContents(), steps, '메인 사용 순서');
  await card.locator('[data-idea-chart]:visible').waitFor();
  const poster = `/previews/${id}/poster.webp`;
  const image = card.locator(`img[src="${poster}"]`);
  await image.scrollIntoViewIfNeeded();
  await page.waitForFunction(src => {
    const img = document.querySelector(`#grid img[src="${src}"]`);
    return img?.naturalWidth === 1280 && img.naturalHeight === 800;
  }, poster);
  await shot(card, 'card');
  await image.hover();
  const preview = await playing(page, `/previews/${id}/preview.mp4`, 4, true);
  await preview.waitFor({ state: 'detached' });
  await image.waitFor({ state: 'visible' });
  await image.click();

  const detail = page.locator(`[data-idea="${id}"]`);
  assert.equal(await detail.locator('h1:visible').textContent(), title, '상세 제목');
  await detail.getByRole('button', { name: '15초 소개 영상 보기' }).click();
  const film = await playing(page, `/previews/${id}/motion.mp4`, 15, false);
  assert.equal(await film.getAttribute('poster'), poster);
  await page.waitForFunction(() => document.querySelector('[data-idea] video')?.ended, null, { timeout: 35000 });
  await shot(detail.locator('.exhibit-top'), 'detail');
  await detail.locator(`a[href="/d/${id}"]`).click();

  const iframe = page.locator(`iframe[src="/demos/${id}/index.html"]`);
  await iframe.scrollIntoViewIfNeeded();
  const frame = iframe.contentFrame();
  await replay(frame, action);
  await shot(iframe, 'demo');
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [label, context] of [['데모 페이지', page], ['데모 본문', frame]]) {
    const overflow = await context.locator('html').evaluate(el => el.scrollWidth - el.clientWidth);
    assert.ok(overflow <= 1, `${label} 모바일 가로 넘침 ${overflow}px`);
  }
  console.log('PASS', id, title, '4초 미리보기 · 15초 영상 · 데모', action.expect, '· 모바일 390px');
}

const browser = await chromium.launch({ channel: 'chrome' });
try {
  async function verifyProject(id) {
    const page = await browser.newPage({ baseURL: site.origin, reducedMotion: 'no-preference', viewport: { width: 1280, height: 800 } });
    page.setDefaultTimeout(12000);
    try {
      await check(page, id);
    } catch (error) {
      console.error('FAIL', id, error.message.slice(0, 500));
      process.exitCode = 1;
    } finally {
      await page.close();
    }
  }
  for (let i = 0; i < ids.length; i += 2) {
    await Promise.all(ids.slice(i, i + 2).map(verifyProject));
  }
} finally {
  await browser.close();
}
