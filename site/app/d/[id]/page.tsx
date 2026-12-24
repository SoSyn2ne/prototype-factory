import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadIndex } from "@/lib/index";
import { ideaCaption } from "@/lib/idea";
import DevicePreviewFrame from "@/components/DevicePreviewFrame";

function hasCopiedDemo(id: string) {
  const demoIndexPath = path.join(process.cwd(), "public", "demos", id, "index.html");
  return fs.existsSync(demoIndexPath);
}

export function generateStaticParams() {
  const index = loadIndex();
  return index.items.map((item) => ({ id: item.id }));
}

export default async function DemoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = loadIndex();
  const item = index.items.find((candidate) => candidate.id === id);
  if (!item) notFound();

  const demoSrc = `/demos/${encodeURIComponent(item.id)}/index.html`;
  const exists = hasCopiedDemo(item.id);

  const { title, summary } = ideaCaption(item);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-5 sm:px-6 lg:px-8">
      <nav aria-label="데모 이동" className="mb-4 flex flex-wrap gap-5 text-sm font-semibold text-zinc-600 dark:text-zinc-400">
        <Link className="hover:text-primary" href={`/p/${encodeURIComponent(item.id)}`}>← 아이디어 소개</Link>
        <Link className="hover:text-primary" href="/">전체 아이디어</Link>
      </nav>
      <h1 className="mb-2 break-keep text-2xl font-black sm:text-3xl">{title}</h1>
      <p className="mb-5 break-keep text-sm text-zinc-600 dark:text-zinc-300">{summary}</p>
      {exists ? (
        <DevicePreviewFrame src={demoSrc} title={`${title} 데모`} fullTabHref={demoSrc} />
      ) : (
        <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
          아직 실행할 데모가 없어요. 아이디어 소개에서 사용 방법을 확인해 보세요.
        </p>
      )}
    </main>
  );
}
