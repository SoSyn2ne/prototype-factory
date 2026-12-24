export const updateLabels = {
  idea: '새 아이디어',
  'demo-video': '데모·영상 추가',
  demo: '데모 추가',
  video: '영상 추가',
};

export type UpdateKind = keyof typeof updateLabels;
export type SortMode = 'newest' | 'updated' | 'oldest' | 'az';

type Entry = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt?: string;
  updateKind?: UpdateKind;
};

const seoul = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

export function seoulTime(date: Date) {
  return seoul.format(date);
}

export function updateTime(item: Entry) {
  return item.updatedAt ? seoulTime(new Date(item.updatedAt)) : item.createdAt;
}

export function sortMode(value: string | null): SortMode {
  return value === 'updated' || value === 'oldest' || value === 'az' ? value : 'newest';
}

export function compareItems(a: Entry, b: Entry, mode: SortMode) {
  if (mode === 'az') return a.title.localeCompare(b.title, 'ko');
  if (mode === 'updated') {
    const recent = (b.updatedAt ?? b.createdAt).localeCompare(a.updatedAt ?? a.createdAt);
    if (recent) return recent;
  }
  const order = b.createdAt.localeCompare(a.createdAt, 'en') || b.id.localeCompare(a.id, 'en');
  return mode === 'oldest' ? -order : order;
}

export function daySummary(items: Entry[], day: string) {
  const counts = { idea: 0, 'demo-video': 0, demo: 0, video: 0 };
  let total = 0;
  if (!day) return { total, counts };
  for (const item of items) {
    if (!updateTime(item).startsWith(day)) continue;
    counts[item.updateKind ?? 'idea']++;
    total++;
  }
  return { total, counts };
}
