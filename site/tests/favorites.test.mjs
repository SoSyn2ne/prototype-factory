import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createFavorites, FAVORITES_KEY } from '../lib/favorites.ts';

const initial = JSON.parse(readFileSync(new URL('../lib/video-favorites.json', import.meta.url), 'utf8'));

function storage() {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  };
}

test('five video favorites are added once, including when the entire list is later removed', () => {
  assert.equal(initial.length, 5);
  assert.equal(new Set(initial).size, 5);
  const db = storage();
  const favorites = createFavorites(() => db, initial);
  assert.deepEqual(favorites.read(), initial);
  for (const id of initial) favorites.toggle(id);
  assert.deepEqual(createFavorites(() => db, initial).read(), []);
});

test('existing bookmarks survive the migration without duplicating saved videos', () => {
  const db = storage();
  db.setItem('pf-bookmarks-v1', JSON.stringify(['custom-id', initial[0], 'custom-id', 23]));
  const first = createFavorites(() => db, initial);
  assert.deepEqual(first.read(), ['custom-id', ...initial]);
  const second = createFavorites(() => db, initial);
  second.toggle(initial[0]);
  first.toggle('another-id');
  assert.deepEqual(second.read(), ['custom-id', ...initial.slice(1), 'another-id']);
  assert.deepEqual(JSON.parse(db.getItem(FAVORITES_KEY)), second.read());
});

test('unreadable data is preserved while temporary changes remain usable', () => {
  const db = storage();
  db.setItem(FAVORITES_KEY, '{');
  const favorites = createFavorites(() => db, initial);
  assert.deepEqual(favorites.toggle('another-id'), [...initial, 'another-id']);
  assert.equal(favorites.temporary, true);
  assert.equal(db.getItem(FAVORITES_KEY), '{');
  assert.deepEqual(favorites.toggle('another-id'), initial);
});

test('denied access and quota failures retain the current list in memory', () => {
  const blocked = () => { throw new Error('unavailable'); };
  assert.deepEqual(createFavorites(blocked, initial).toggle(initial[0]), initial.slice(1));
  const db = storage();
  const favorites = createFavorites(() => db, initial);
  favorites.toggle('saved-id');
  db.setItem = blocked;
  favorites.toggle('session-id');
  assert.deepEqual(favorites.read(), [...initial, 'saved-id', 'session-id']);
  assert.equal(favorites.temporary, true);
});
