import { notFound } from 'next/navigation';
import ProjectLaunchWorkspace from '@/components/ProjectLaunchWorkspace';
import SiteShell from '@/components/SiteShell';
import { loadIndex } from '@/lib/index';
import { loadProjectAnalysis } from '@/lib/project-analysis-server';

export function generateStaticParams() {
  return loadIndex().items.map((item) => ({ id: item.id }));
}

export default async function PrototypeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const items = loadIndex().items;
  const currentIndex = items.findIndex((candidate) => candidate.id === id);
  const item = currentIndex >= 0 ? items[currentIndex] : undefined;
  if (!item) notFound();

  const prevItem = currentIndex > 0 ? items[currentIndex - 1] : null;
  const nextItem = currentIndex < items.length - 1 ? items[currentIndex + 1] : null;

  const itemTags = new Set(item.tags || []);
  const relatedItems = items
    .filter((candidate) => candidate.id !== item.id)
    .map((candidate) => {
      const overlap = (candidate.tags || []).filter((t) => itemTags.has(t)).length;
      return { candidate, overlap };
    })
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, 3)
    .map((entry) => entry.candidate);

  return (
    <SiteShell>
      <ProjectLaunchWorkspace
        key={id}
        analysis={loadProjectAnalysis(item)}
        relatedItems={relatedItems}
        prevItem={prevItem}
        nextItem={nextItem}
      />
    </SiteShell>
  );
}
