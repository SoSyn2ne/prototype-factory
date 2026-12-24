import assert from 'node:assert/strict';
import test from 'node:test';
import { trackUpdates } from '../../scripts/gallery-updates.mjs';
import { compareItems, daySummary, sortMode, updateTime } from '../lib/gallery-updates.ts';

const old = { id: 'a', title: '나무', createdAt: '2026-10-01' };
const today = { id: 'b', title: '가지', createdAt: '2026-12-24' };
const before = '2026-12-23T14:59:59.000Z';
const midnight = '2026-12-23T15:00:00.000Z';
const later = '2026-12-24T00:30:00.000Z';
const demo = { demoUrl: '/demo' };
const video = { introVideo: '/intro.mp4' };
const baseline = trackUpdates([old], [], before);

test('a clean import uses the original Korean day and an ordinary rebuild keeps it', () => {
  assert.equal(updateTime(baseline[0]), '2026-10-01 00:00');
  assert.deepEqual(trackUpdates([old], baseline, later), baseline);
  const edited = trackUpdates([{ ...old, title: '나무들' }], baseline, later);
  assert.equal(edited[0].updatedAt, baseline[0].updatedAt);
});

test('an idea released in stages stays one new idea on its Korean release day', () => {
  const initial = trackUpdates([old, today], baseline, midnight);
  const published = trackUpdates([old, { ...today, ...demo, ...video }], initial, later);
  assert.equal(published[1].updateKind, 'idea');
  assert.equal(updateTime(published[1]), '2026-12-24 09:30');
  assert.equal(daySummary(published, today.createdAt).total, 1);
});

test('adding a demo and then a film to an old idea is one update unless midnight intervenes', () => {
  const full = { ...old, ...demo, ...video };
  const first = trackUpdates([{ ...old, ...demo }], baseline, midnight);
  assert.equal(first[0].updateKind, 'demo');
  const complete = trackUpdates([full], first, later);
  assert.deepEqual(complete, trackUpdates([full], baseline, later));
  assert.equal(complete[0].updateKind, 'demo-video');
  const previousDay = trackUpdates([{ ...old, ...demo }], baseline, before);
  const videoOnly = trackUpdates([full], previousDay, midnight);
  assert.equal(videoOnly[0].updateKind, 'video');
  assert.equal(updateTime(videoOnly[0]), '2026-12-24 00:00');
  assert.deepEqual(trackUpdates([full], videoOnly, later), videoOnly);
  assert.deepEqual(daySummary(videoOnly, today.createdAt).counts,
    { idea: 0, 'demo-video': 0, demo: 0, video: 1 });
});

test('last activity can surface older projects without changing the other sort modes', () => {
  const items = [{ ...today, updatedAt: midnight }, { ...old, updatedAt: later }];
  const first = mode => [...items].sort((a, b) => compareItems(a, b, sortMode(mode)))[0].id;
  assert.equal(first('updated'), old.id);
  assert.equal(first('oldest'), old.id);
  for (const mode of ['newest', 'az', 'unknown', null]) assert.equal(first(mode), today.id);
  assert.ok(compareItems({ ...today, id: 'c' }, today, 'updated') < 0);
  assert.equal(daySummary([today, old], today.createdAt).total, 1);
  assert.equal(daySummary(items, '').total, 0);
});
