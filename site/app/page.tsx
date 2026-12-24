import { loadIndex } from '@/lib/index';
import { ideaCaption } from '@/lib/idea';
import { ideaComparison } from '@/lib/idea-comparisons';
import GalleryClient from '@/components/GalleryClient';
import SiteShell from '@/components/SiteShell';

export default function Page() {
  const index = loadIndex();

  if (index.items.length === 0) {
    return (
      <SiteShell>
        <main>
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 text-sm text-neutral-700 shadow-sm">
            아직 등록된 아이디어가 없어요.
          </div>
        </main>
      </SiteShell>
    );
  }

  const items = index.items.map((item) => {
    const { title, summary, steps } = ideaCaption(item);
    const example = ideaComparison(item.id);
    // Keep old names and descriptions searchable without showing two versions.
    const aliases = [item.title !== title && item.title, item.oneLiner !== summary && item.oneLiner]
      .filter(Boolean).join(' ');
    return {
      ...item, title, oneLiner: summary, aliases,
      steps: !item.previewImage || example ? steps : undefined,
      comparison: example && { rows: example.rows, unit: example.unit },
    };
  });

  const lastUpdate = items.reduce((latest, item) =>
    item.updatedAt && item.updatedAt > latest ? item.updatedAt : latest, '');

  return (
    <SiteShell>
      <GalleryClient updatedAt={lastUpdate || index.updatedAt} items={items} />
    </SiteShell>
  );
}
