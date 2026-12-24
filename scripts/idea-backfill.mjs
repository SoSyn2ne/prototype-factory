// One immutable selection per Seoul date. Keep existing-demo films and new ideas separate.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const baseline = '4e2bff34818bbee4f5cd93e33cdd305a63a7d603';
const index = 'site/public/prototypes-index.json';
const read = file => JSON.parse(readFileSync(join(root, file), 'utf8'));
const gitIndex = ref => JSON.parse(execFileSync('git', ['show', ref + ':' + index], {
  cwd: root, maxBuffer: 32 * 1024 * 1024, encoding: 'utf8',
})).items;

export function candidates(original, catalogs, assigned, hasFiles) {
  // The supplier comparison tool has its own route outside /d/.
  const empty = row => row && !row.demoUrl && !row.introVideo && !row.previewVideo;
  const available = catalogs.map(rows => new Set(rows.filter(empty).map(row => row.id)));
  return original.filter(row => empty(row) && row.id !== '2026-10-27-p001' &&
    !assigned.has(row.id) && available.every(ids => ids.has(row.id)) && !hasFiles(row));
}

export function claim(path, date, ids, eligible) {
  assert.ok(ids.length > 0 && ids.length <= 5 && new Set(ids).size === ids.length, 'Choose 1–5 distinct IDs');
  for (const id of ids) assert.ok(eligible.some(row => row.id === id), 'Unavailable: ' + id);
  const data = { baseline, date, ids, status: 'in_progress', dailyQuota: 5 };
  writeFileSync(path, JSON.stringify(data, null, 2) + '\n', { flag: 'wx' });
  return data;
}

async function main() {
  const args = process.argv.slice(2);
  assert.ok(!args.length || (args[0] === '--claim' && args.length > 1),
    'Usage: node scripts/idea-backfill.mjs [--claim <project-id> ...]');
  const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date());
  const dir = '.omx/state/pf-idea-backfill';
  mkdirSync(join(root, dir), { recursive: true });
  const records = readdirSync(join(root, dir)).filter(f => /^\d{4}-\d\d-\d\d\.json$/.test(f))
    .sort().map(f => read(join(dir, f)));
  const today = records.find(record => record.date === date);
  const pending = records.find(record => record.status !== 'verified');
  if (today || pending) {
    console.log(JSON.stringify({ newSelection: false, existing: today ?? pending }));
    if (args.length) process.exitCode = 1;
    return;
  }
  const live = await fetch('https://prototype-factory-ten.vercel.app/prototypes-index.json',
    { cache: 'no-store', signal: AbortSignal.timeout(30000) });
  assert.ok(live.ok, 'Production index unavailable');
  const production = (await live.json()).items;
  assert.ok(production?.length, 'Empty production index');
  const assigned = new Set(records.flatMap(record => record.ids));
  const rows = candidates(gitIndex(baseline), [gitIndex('origin/main'), read(index).items, production], assigned,
    row => [row.repoPath + '/demo/index.html', 'site/public/demos/' + row.id + '/index.html',
      'site/public/previews/' + row.id + '/motion.mp4'].some(path => existsSync(join(root, path))));
  if (args.length) {
    console.log(JSON.stringify(claim(join(root, dir, date + '.json'), date, args.slice(1), rows)));
    return;
  }
  const captions = read('site/lib/idea-captions.json');
  console.log(date, rows.length, 'available');
  for (const row of rows) console.log(row.id, captions[row.id]?.[0] ?? row.title);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
