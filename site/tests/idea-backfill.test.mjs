import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { candidates, claim } from '../../scripts/idea-backfill.mjs';

test('idea backfill excludes new entries, other queues, existing files and pending releases', () => {
  const items = 'abcdefgh'.split('').map(id => ({ id }));
  const original = [...items, { id: '2026-10-27-p001' }];
  const current = [...original, { id: 'new' }];
  const withField = (list, id, key) => list.map(row => row.id === id ? { id, [key]: '/asset' } : row);
  const result = candidates(withField(original, 'a', 'demoUrl'), [
    withField(current, 'b', 'introVideo'),
    withField(current, 'c', 'demoUrl'),
    withField(current.filter(row => row.id !== 'd'), 'e', 'previewVideo'),
  ], new Set(['f']), row => row.id === 'g');
  assert.deepEqual(result, [{ id: 'h' }]);
});

test('duplicate, sixth, ineligible and concurrent claims cannot replace a daily selection', () => {
  const dir = mkdtempSync(join(tmpdir(), 'pf-daily-'));
  const path = join(dir, '2026-12-24.json');
  const ids = ['a', 'b', 'c', 'd', 'e', 'f'];
  const select = list => claim(path, '2026-12-24', list, ids.map(id => ({ id })));
  try {
    for (const list of [[], ['a', 'a'], ids, ['unknown']]) assert.throws(() => select(list));
    const first = select(ids.slice(0, 5));
    assert.throws(() => select(['f']), { code: 'EEXIST' });
    assert.deepEqual(JSON.parse(readFileSync(path, 'utf8')), first);
  } finally {
    unlinkSync(path);
    rmdirSync(dir);
  }
});
