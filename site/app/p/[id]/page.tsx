import Link from 'next/link';
import { notFound } from 'next/navigation';
import { loadIndex } from '@/lib/index';
import { describeIdea } from '@/lib/idea';
import { ProjectFilm } from '@/components/ProjectMedia';
import { IdeaActions, IdeaPrompt } from '@/components/IdeaActions';
import { IdeaExample } from '@/components/IdeaExample';
import { IdeaFlow } from '@/components/IdeaFlow';
import './exhibit.css';

export function generateStaticParams() {
  return loadIndex().items.map(({ id }) => ({ id }));
}

export default async function PrototypeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { items } = loadIndex();
  const index = items.findIndex((item) => item.id === id);
  const item = items[index];
  if (!item) notFound();
  const { title, summary, steps, demo, prompt } = describeIdea(item);
  const media = item.introVideo || item.previewImage;
  const flow = steps.length > 0 && <IdeaFlow steps={steps} large={!media} />;
  return (
    <div className="exhibit" lang="ko" data-idea={item.id}>
      <header className="exhibit-nav">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-white">
          <span className="grid size-8 place-items-center rounded-lg bg-white text-sm font-black text-zinc-950">PF</span>
          <span className="hidden sm:inline">Prototype Factory</span>
        </Link>
        <Link href="/" className="ml-2 text-sm text-zinc-300 sm:ml-6">전체 아이디어</Link>
        <Link href="/?favorites=1" aria-label="즐겨찾기 보기" className="ml-auto text-sm text-zinc-300">즐겨찾기</Link>
        <nav aria-label="다른 아이디어" className="ml-3 flex gap-1 border-l border-white/10 pl-3">
          {[-1, 1].map((delta) => {
            const to = items[index + delta];
            return to ? (
              <Link key={delta} href={`/p/${to.id}`} prefetch={false} title={describeIdea(to).title}
                aria-label={delta < 0 ? '이전 아이디어' : '다음 아이디어'} className="grid size-9 place-items-center rounded-full hover:bg-white/10">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d={delta < 0 ? 'M13 4 7 10l6 6' : 'M7 4l6 6-6 6'} />
                </svg>
              </Link>
            ) : null;
          })}
        </nav>
      </header>
      <main>
        <section className="exhibit-top" aria-labelledby="idea-title">
          {(media || flow) && <div className="exhibit-media">
            {item.introVideo
              ? <ProjectFilm title={title} poster={item.previewImage} src={item.introVideo} />
              : item.previewImage
                ? <img src={item.previewImage} alt={title + ' 화면'} className="aspect-video w-full rounded-2xl object-cover object-top" />
                : flow}
          </div>}
          <div className="exhibit-info">
            <h1 id="idea-title">{title}</h1>
            <p>{summary}</p>
            <IdeaActions id={id} title={title} demo={demo} />
            {media && flow}
          </div>
        </section>
        <IdeaExample id={id} />
        <IdeaPrompt text={prompt} />
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-4 py-7 text-sm text-zinc-400">
        <Link href="/">← 전체 아이디어</Link>
        <Link href={`/p/${id}/plan`} prefetch={false}>기획 원문과 검토 기록 ↗</Link>
      </footer>
    </div>
  );
}
