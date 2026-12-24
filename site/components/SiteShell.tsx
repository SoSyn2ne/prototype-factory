import Link from 'next/link';

export default function SiteShell({ children, canvas = false }: { children: React.ReactNode; canvas?: boolean }) {
  if (canvas) {
    return (
      <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#0a0a0c] text-zinc-100">
        <header className="sticky top-0 z-50 w-full shrink-0 border-b border-white/[0.07] bg-[#0a0a0c]/90 backdrop-blur-md">
          <div className="flex h-14 items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2.5 text-white hover:no-underline">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-xs font-black text-zinc-950">PF</span>
                <span className="text-sm font-bold tracking-tight text-white">Prototype Factory</span>
              </Link>
              <nav className="hidden items-center gap-5 md:flex">
                <Link className="text-xs font-medium text-zinc-400 transition-colors hover:text-white" href="/">
                  Browse all
                </Link>
                <Link className="text-xs font-medium text-zinc-400 transition-colors hover:text-white" href="/clusters">
                  Cluster Board
                </Link>
                <Link className="text-xs font-medium text-zinc-400 transition-colors hover:text-white" href="/tools/supplier-review">
                  Supplier Tool
                </Link>
              </nav>
            </div>
            <a
              className="inline-flex h-8 items-center justify-center rounded-full bg-white/[0.07] px-3.5 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.14]"
              href="https://github.com/SoSyn2ne/prototype-factory"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </header>
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#0a0a0c] text-zinc-100">
      {/* Mobile Header (hidden on lg where persistent sidebar lives) */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-white/[0.07] bg-[#0a0a0c]/90 px-4 backdrop-blur-md lg:hidden">
        <Link href="/" className="flex items-center gap-2 text-white hover:no-underline">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-xs font-black text-zinc-950">PF</span>
          <span className="text-sm font-bold tracking-tight max-[359px]:sr-only">Prototype Factory</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/clusters"
            className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-white/[0.12]"
          >
            아이디어 지도
          </Link>
          <a
            href="https://github.com/SoSyn2ne/prototype-factory"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950"
          >
            GitHub ↗
          </a>
        </div>
      </header>

      {children}
    </div>
  );
}
