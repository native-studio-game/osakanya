// Product-app data. Never reuse the event ranking or daily play-count keys.
export const SAVE_KEY = 'osakanya.app.progress.v1';
export const SAVE_VERSION = 1;
export const SOLO_RULESET = 'solo-v1';

export function emptyProgress() {
  return {
    version: SAVE_VERSION,
    bestByRuleset: {},
    caughtFishIds: [],
    completedRuns: 0,
  };
}

export function createPreferencesAdapter(Preferences) {
  return {
    async getItem(key) { return (await Preferences.get({ key })).value; },
    async setItem(key, value) { await Preferences.set({ key, value }); },
  };
}

export function createProgressStore(adapter, { fishIds, key = SAVE_KEY } = {}) {
  if (!adapter?.getItem || !adapter?.setItem) throw new TypeError('Storage adapter is required');
  const allowed = new Set(fishIds || []);
  let pending = Promise.resolve();

  async function load() {
    const raw = await adapter.getItem(key);
    if (raw == null) return { status: 'empty', data: emptyProgress() };
    let data;
    try { data = JSON.parse(raw); }
    catch { return { status: 'corrupt', data: null }; }
    if (data?.version !== SAVE_VERSION) return { status: 'unsupported', data: null };
    if (!data.bestByRuleset || typeof data.bestByRuleset !== 'object' ||
        Array.isArray(data.bestByRuleset) ||
        Object.values(data.bestByRuleset).some(v => !Number.isSafeInteger(v) || v < 0) ||
        !Array.isArray(data.caughtFishIds) ||
        data.caughtFishIds.some(id => typeof id !== 'string') ||
        !Number.isSafeInteger(data.completedRuns) || data.completedRuns < 0) {
      return { status: 'corrupt', data: null };
    }
    return { status: 'ok', data: {
      version: SAVE_VERSION,
      bestByRuleset: { ...data.bestByRuleset },
      caughtFishIds: [...new Set(data.caughtFishIds)],
      completedRuns: data.completedRuns,
    } };
  }

  function recordSoloRun({ score, caughtFishIds }) {
    const operation = pending.then(async () => {
      if (!Number.isSafeInteger(score) || score < 0) throw new RangeError('Invalid score');
      if (!Array.isArray(caughtFishIds) || caughtFishIds.some(id => !allowed.has(id))) {
        throw new RangeError('Unknown fish ID');
      }
      const result = await load();
      if (result.data === null) throw new Error(`Save ${result.status}; preserve existing data for recovery`);
      const data = result.data;
      data.bestByRuleset[SOLO_RULESET] = Math.max(data.bestByRuleset[SOLO_RULESET] ?? 0, score);
      data.caughtFishIds = [...new Set([...data.caughtFishIds, ...caughtFishIds])];
      data.completedRuns += 1;
      await adapter.setItem(key, JSON.stringify(data));
      return data;
    });
    pending = operation.catch(() => {});
    return operation;
  }

  return { load, recordSoloRun };
}
