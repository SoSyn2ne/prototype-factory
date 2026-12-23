import { chromium } from '../site/node_modules/playwright/index.mjs';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

// Record real slider values so the pointer follows the same stops as the demo.
async function describeControl(input, value) {
  return input.evaluate((el, value) => {
    if (el.matches('button, input[type=button], input[type=submit]')) return { click: true };
    if (el.type !== 'range') return {};
    const min = Number(el.min || 0), max = Number(el.max || 100);
    const from = el.valueAsNumber, to = Number(value);
    const step = el.step === 'any' ? 0 : Number(el.step || 1);
    if (!(max > min && to >= min && to <= max && from !== to)) throw Error('Check slider start and target');
    const count = step ? Math.min(12, Math.ceil(Math.abs(to - from) / step)) : 12;
    const stops = Array.from({ length: count + 1 }, (_, i) => {
      const raw = from + (to - from) * i / count;
      const v = i === count ? to : step ? min + Math.round((raw - min) / step) * step : raw;
      return { value: String(Number(v.toPrecision(12))), ratio: (v - min) / (max - min) };
    });
    return { stops };
  }, value);
}

// Chrome omits the system cursor from a tab recording. Follow the actual mouse events.
function showPointer() {
  const pointer = document.createElement('div');
  pointer.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:2147483647;filter:drop-shadow(0 2px 2px #0005)';
  pointer.innerHTML = '<svg width="22" height="28" viewBox="0 0 22 28"><path d="M2 2 L2 22 L8 17 L12 26 L17 24 L13 15 L21 15 Z" fill="#101525" stroke="white" stroke-linejoin="round" stroke-width="2"/></svg>';
  document.body.append(pointer);
  addEventListener('mousemove', e => { pointer.style.transform = `translate(${e.clientX - 2}px,${e.clientY - 2}px)`; });
  addEventListener('mousedown', () => pointer.firstElementChild.animate({ scale: [1, 0.74, 1] }, 240));
}

// Sample Chrome's latest tab frame at wall-clock deadlines, including idle holds.
async function record(page, dir, config, rects, verify) {
  const { fps, duration, action, viewport: [w, h] } = config;
  const point = ({ x, y, width, height }, at = 0.5) => [x + width * at, y + height / 2];
  let pos = [w * 0.19, h * 0.32];
  await page.evaluate(showPointer);
  await page.mouse.move(...pos);
  let frame = await page.screenshot();
  const session = await page.context().newCDPSession(page);
  session.on('Page.screencastFrame', ({ data, sessionId }) => {
    frame = Buffer.from(data, 'base64');
    session.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  await session.send('Page.startScreencast', { format: 'png' });
  const ff = spawn('ffmpeg', [
    '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-vcodec', 'png',
    '-i', 'pipe:0', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', join(dir, 'raw.mp4'),
  ], { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] });
  const done = once(ff, 'close');
  const start = performance.now();
  const until = seconds => wait(Math.max(0, start + seconds * 1000 - performance.now()));
  async function move(target, from, to) {
    const steps = Math.ceil((to - from) * fps);
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const p = t * t * (3 - 2 * t);
      await until(from + (to - from) * t);
      await page.mouse.move(...pos.map((v, j) => v + p * (target[j] - v)));
    }
    pos = target;
  }
  async function perform() {
    const t = action.clickAt;
    const { input } = rects;
    await move(point(input, input.stops?.[0].ratio), t * 0.28, t - 1.38);
    if (input.stops) {
      await page.mouse.down();
      await move(point(input, input.stops.at(-1).ratio), t - 1.38, t);
      await page.mouse.up();
      await page.locator(action.input).fill(action.value);
    } else if (input.click) {
      if (!action.button) await until(t);
      await page.mouse.click(...pos);
    } else {
      await page.mouse.click(...pos, { clickCount: 3 });
      await page.keyboard.type(action.value, { delay: 120 });
    }
    if (action.button) {
      await move(point(await page.locator(action.button).boundingBox(), 0.72), t * 0.77, t * 0.92);
      await until(t);
      await page.mouse.click(...pos);
    }
    await verify();
    const box = await page.locator(action.result).boundingBox();
    await move([box.x + box.width * 0.8, box.y + box.height * 0.55], t + 0.5, t + 1.3);
    await move([w * 0.6, h * 0.74], t + 3, t + 4);
  }
  async function sample() {
    for (let i = 0; i < Math.round(duration * fps); i++) {
      await until(i / fps);
      if (!ff.stdin.write(frame)) await once(ff.stdin, 'drain');
    }
    await until(duration);
  }
  try {
    const results = await Promise.allSettled([perform(), sample()]);
    for (const result of results) if (result.status === 'rejected') throw result.reason;
  } finally {
    ff.stdin.end();
    await session.send('Page.stopScreencast');
    if ((await done)[0] !== 0) throw new Error('Screen recording encode failed');
  }
}

export async function capture(config, dir, mode) {
  const { action, viewport: [width, height], demo, captureCss } = config;
  await mkdir(dir, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: mode === 'stills' ? 2 : 1 });
    await page.goto(pathToFileURL(resolve(import.meta.dirname, demo)).href);
    if (captureCss) await page.addStyleTag({ content: captureCss });
    await page.evaluate(() => document.fonts.ready);
    for (const [selector, value] of Object.entries(action.setup ?? {})) {
      const field = page.locator(selector);
      if (await field.evaluate(el => el.tagName === 'SELECT')) await field.selectOption(value);
      else await field.fill(value);
    }
    const input = page.locator(action.input);
    const button = action.button ? page.locator(action.button) : input;
    const result = page.locator(action.result);
    const control = await describeControl(input, action.value);
    if (!control.click && !control.stops && (!config.art || await input.inputValue() === action.value)) {
      await input.fill('');
      await input.blur();
    }
    if (config.art) {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}' });
    }
    const rects = { input: { ...await input.boundingBox(), ...control } };
    if (!rects.input.width) throw Error('Input not visible: ' + action.input);
    const verify = () => result.filter({ hasText: action.expect }).waitFor({ state: 'visible', timeout: 5000 });
    if (mode === 'stills') {
      await page.screenshot({ path: join(dir, 'before.png') });
      if (control.click) {
        await input.click();
      } else if (control.stops) {
        for (const [i, stop] of control.stops.entries()) {
          if (!i) continue;
          await input.fill(stop.value);
          if (i < control.stops.length - 1) await page.screenshot({ path: join(dir, 'stop-' + i + '.png') });
        }
        await input.blur();
      } else {
        await input.fill(action.value.slice(0, Math.ceil(action.value.length / 2)));
        await page.screenshot({ path: join(dir, 'typing.png') });
        await input.fill(action.value);
        await input.blur();
      }
      rects.button = action.button ? await button.boundingBox() : rects.input;
      if (action.button || (!control.click && !control.stops)) {
        await page.screenshot({ path: join(dir, 'filled.png') });
      }
      if (action.button) await button.click();
      await verify();
      rects.result = await result.boundingBox();
      for (const [name, box] of Object.entries(rects)) {
        if (!box || box.x < -1 || box.y < -1 || box.x + box.width > width + 1 || box.y + box.height > height + 1)
          throw Error(name + ' outside capture viewport: ' + JSON.stringify(box));
      }
      await page.screenshot({ path: join(dir, 'after.png') });
      await writeFile(join(dir, 'rects.json'), JSON.stringify(rects, null, 2));
    } else if (mode === 'record') {
      await record(page, dir, config, rects, verify);
    } else throw new Error(`Unknown capture mode: ${mode}`);
  } finally {
    await browser.close();
  }
}
