// Check only the requested release against the rendered PF pages.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from '../site/node_modules/playwright/index.mjs';

const [base, ...args] = process.argv.slice(2);
const site = URL.parse(base);
const ids = args[0] === '--date' && args.length === 2 && /^\d{4}-\d{2}-\d{2}$/.test(args[1])
  ? Array.from({ length: 8 }, (_, i) => args[1] + '-p00' + (i + 1))
  : [...new Set(args)];
if (!site || !/^https?:$/.test(site.protocol) || site.username || site.password ||
    !ids.length || !ids.every(id => /^\d{4}-\d{2}-\d{2}-p\d{3}$/.test(id))) {
  console.error('Usage: node scripts/verify-idea-pages.mjs <site-url> <project-id> ... | --date YYYY-MM-DD');
  process.exit(1);
}
const captions = JSON.parse(readFileSync(new URL('../site/lib/idea-captions.json', import.meta.url), 'utf8'));

async function check(page, id) {
  const copy = captions[id];
  assert.ok(Array.isArray(copy) && copy.length === 5 &&
    copy.every(s => typeof s === 'string' && /[가-힣]/.test(s)), '한글 제목, 설명, 세 단계를 확인하세요.');
  const [title, summary, ...steps] = copy;
  assert.equal(new Set(steps.map(s => s.trim())).size, 3, '사용 순서에 같은 단계가 있어요.');

  await page.goto('/?q=' + id, { waitUntil: 'domcontentloaded' });
  const card = page.locator(`#grid article:has(a[href="/p/${id}"])`);
  await card.waitFor();
  assert.equal(await card.locator('h3:visible').textContent(), title, '메인 제목이 달라요.');
  assert.equal(await card.locator('p:visible').textContent(), summary, '메인 설명이 달라요.');

  await page.goto('/p/' + id, { waitUntil: 'domcontentloaded' });
  const detail = page.locator(`[data-idea="${id}"]`);
  assert.equal(await detail.locator('h1:visible').textContent(), title, '상세 제목이 달라요.');
  assert.equal(await detail.locator('.exhibit-info > p:visible').textContent(), summary, '상세 설명이 달라요.');
  const labels = detail.locator('.idea-flow li:has(svg:visible) > span:visible');
  assert.deepEqual(await labels.allTextContents(), steps, '세 단계 그림과 설명을 확인하세요.');

  const example = detail.locator('.exhibit-example');
  const bars = example.locator('.exhibit-bars > div:has(dt:visible):has(dd b:visible)');
  const chart = example.locator('svg[role="img"][aria-label]:visible')
    .filter({ has: page.locator(':is(path,polyline,polygon,rect,line,circle,ellipse):visible') });
  const hasGraph = (await bars.count() >= 2 && await bars.locator('i:visible').count()) ||
    await example.locator('.wedding-track i:visible').count() ||
    await chart.evaluateAll(nodes => nodes.some(node => node.getAttribute('aria-label').trim()));
  assert.ok(hasGraph, '세 단계 그림과 별개로 결과를 보여 주는 그래프가 필요해요.');

  const prompt = detail.locator('.exhibit-prompt details');
  await prompt.locator('summary').click();
  const text = await prompt.locator('p:visible').textContent();
  assert.ok(copy.every(field => text.includes(field)), 'AI 제작 프롬프트와 소개가 달라요.');
}

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ baseURL: base });
  page.setDefaultTimeout(10000);
  for (const id of ids) {
    try {
      await check(page, id);
      console.log('PASS', id);
    } catch (error) {
      console.error('FAIL', id, error.message);
      process.exitCode = 1;
    }
  }
} finally {
  await browser.close();
}
