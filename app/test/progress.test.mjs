import test from 'node:test';
import assert from 'node:assert/strict';
import { createProgressStore, SAVE_KEY, SOLO_RULESET } from '../src/progress.mjs';

function memory() {
  const values = new Map();
  return {
    values,
    async getItem(key) { return values.get(key) ?? null; },
    async setItem(key, value) { values.set(key, value); },
  };
}

test('persists best and caught fish over sessions, never writes event keys', async () => {
  const adapter = memory();
  const store = createProgressStore(adapter, { fishIds: ['aji', 'tai'] });
  await store.recordSoloRun({ score: 12, caughtFishIds: ['aji'] });
  await store.recordSoloRun({ score: 9, caughtFishIds: ['aji', 'tai'] });
  const reopened = createProgressStore(adapter, { fishIds: ['aji', 'tai'] });
  const { status, data } = await reopened.load();
  assert.equal(status, 'ok');
  assert.equal(data.bestByRuleset[SOLO_RULESET], 12);
  assert.deepEqual(data.caughtFishIds, ['aji', 'tai']);
  assert.equal(data.completedRuns, 2);
  assert.deepEqual([...adapter.values.keys()], [SAVE_KEY]);
});

test('protects unsupported and broken saves from accidental overwrite', async () => {
  for (const raw of ['{"version":2}', '{broken']) {
    const adapter = memory();
    adapter.values.set(SAVE_KEY, raw);
    const store = createProgressStore(adapter, { fishIds: ['aji'] });
    await assert.rejects(store.recordSoloRun({ score: 1, caughtFishIds: ['aji'] }));
    assert.equal(adapter.values.get(SAVE_KEY), raw);
  }
});

test('rejects invalid runs and serializes concurrent results', async () => {
  const adapter = memory();
  const store = createProgressStore(adapter, { fishIds: ['aji', 'tai'] });
  await assert.rejects(store.recordSoloRun({ score: -1, caughtFishIds: [] }));
  await assert.rejects(store.recordSoloRun({ score: 1, caughtFishIds: ['unknown'] }));
  await Promise.all([
    store.recordSoloRun({ score: 2, caughtFishIds: ['aji'] }),
    store.recordSoloRun({ score: 5, caughtFishIds: ['tai'] }),
  ]);
  const { data } = await store.load();
  assert.equal(data.completedRuns, 2);
  assert.equal(data.bestByRuleset[SOLO_RULESET], 5);
  assert.deepEqual(data.caughtFishIds, ['aji', 'tai']);
});
