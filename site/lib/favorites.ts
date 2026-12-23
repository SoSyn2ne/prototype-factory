export const FAVORITES_KEY = 'pf-bookmarks-v1';
const SEEDED_KEY = 'pf-video-favorites-v1';

type SavedItems = Pick<Storage, 'getItem' | 'setItem'>;

export function createFavorites(getStorage: () => SavedItems, initialIds: string[]) {
  let ids = [...initialIds];
  let temporary = false;

  function read() {
    if (temporary) return ids;
    try {
      const storage = getStorage();
      const saved: unknown = JSON.parse(storage.getItem(FAVORITES_KEY) ?? '[]');
      if (!Array.isArray(saved)) throw new Error('Invalid favorites');
      const seeded = storage.getItem(SEEDED_KEY) === '1';
      const existing = saved.filter((id): id is string => typeof id === 'string');
      ids = [...new Set(seeded ? existing : [...existing, ...initialIds])];
      if (!seeded) {
        // An empty list after this migration means the visitor removed every favorite.
        storage.setItem(FAVORITES_KEY, JSON.stringify(ids));
        storage.setItem(SEEDED_KEY, '1');
      }
    } catch {
      // Keep malformed data intact and let visitors use favorites in this tab.
      temporary = true;
    }
    return ids;
  }

  function toggle(id: string) {
    const current = read();
    ids = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    if (!temporary) {
      try {
        getStorage().setItem(FAVORITES_KEY, JSON.stringify(ids));
      } catch {
        temporary = true;
      }
    }
    return ids;
  }

  return { read, toggle, get temporary() { return temporary; } };
}
