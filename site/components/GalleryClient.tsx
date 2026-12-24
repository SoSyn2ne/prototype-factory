'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { FavoriteButton, useFavorites } from '@/components/Favorites';
import { ProjectThumbnail } from '@/components/ProjectMedia';
import { IdeaFlow } from '@/components/IdeaFlow';
import type { PrototypeIndexItem } from '@/lib/index';
import { compareItems, daySummary, seoulTime, sortMode, updateLabels, updateTime, type SortMode, type UpdateKind } from '@/lib/gallery-updates';
import tagNames from '@/lib/gallery-tags.json';

type BrowseMode = 'all' | 'bookmarks' | 'with-demo';

const PAGE_SIZE = 24;

type ChartValues = { rows: [string, number][]; unit: string };

type Props = {
  updatedAt: string;
  items: (PrototypeIndexItem & { aliases: string; steps?: string[]; comparison?: ChartValues })[];
};

const tagLabels: Record<string, string> = tagNames;
const stageLabels: Record<string, string> = {
  all: '전체', 'phase-a': '아이디어', 'phase-a-spec': '기획 초안', planned: '제작 예정',
  spec: '기획 완료', 'phase-b-stitch': '화면 설계', stitch: '디자인 시안',
  'B/C-stitch-ingested': '시안 반영', 'phase-c-stitch-ingested': '시안 구현',
  'phase-c': '제작 중', prototype: '시제품', demo: '데모',
};

function tagLabel(tag: string) {
  return tagLabels[tag] ?? tag;
}

function hasVideo(item: PrototypeIndexItem) {
  return Boolean(item.introVideo?.trim());
}

function CardChart({ id, rows, unit }: { id: string } & ChartValues) {
  const max = Math.max(1, ...rows.map(([, value]) => value));
  return (
    <div id={`chart-${id}`} data-idea-chart className="flex items-center gap-3 border-t border-white/10 pt-2 text-xs">
      <span className="shrink-0 font-semibold">예시</span>
      <dl className="grid flex-1 grid-cols-[max-content_1fr_max-content] gap-x-2 gap-y-1">
        {rows.map(([label, value]) => (
          <div key={label} className="col-span-full grid grid-cols-subgrid items-center">
            <dt className="text-zinc-300">{label}</dt>
            <dd className="col-span-2 grid grid-cols-subgrid items-center">
              <span aria-hidden="true" className="rounded-full bg-white/10">
                <i className="block h-1.5 rounded-full bg-current" style={{ width: `${value / max * 100}%` }} />
              </span>
              <b className="text-right font-semibold text-zinc-100">{value.toLocaleString('ko-KR')}{unit}</b>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

type CategoryGroup = {
  id: string;
  label: string;
  match: (item: PrototypeIndexItem) => boolean;
};

const CATEGORY_GROUPS: CategoryGroup[] = [
  {
    id: 'all',
    label: '모든 분야',
    match: () => true,
  },
  {
    id: 'practical',
    label: '실전 · 비즈니스',
    match: (i) =>
      (i.tags || []).some((t) =>
        /practical|commercial|b2b|ops|sales|margin|pricing|finance|legal|small-business|restaurant/i.test(t)
      ),
  },
  {
    id: 'ai',
    label: 'AI · 에이전트',
    match: (i) => (i.tags || []).some((t) => /ai|ml|llm|agent|automation|voice|prompt/i.test(t)),
  },
  {
    id: 'consumer',
    label: '일상 · 모임 · 생활',
    match: (i) =>
      (i.tags || []).some((t) =>
        /consumer|social|travel|food|housing|apartment|family|health|running|shopping|payment/i.test(t)
      ),
  },
  {
    id: 'commerce',
    label: '쇼핑몰 · 셀러',
    match: (i) =>
      (i.tags || []).some((t) => /ecommerce|commerce|seller|retail|returns|inventory|catalog|delivery/i.test(t)),
  },
  {
    id: 'fun',
    label: '재미 · 게임 · 실험',
    match: (i) => (i.tags || []).some((t) => /fun|game|party|experimental|portfolio|quiz|coop|challenge/i.test(t)),
  },
  {
    id: 'field',
    label: '현장 · 오프라인',
    match: (i) => (i.tags || []).some((t) => /field|non-web|offline|hardware|printable|qr|nfc/i.test(t)),
  },
];

function uniq(values: string[]) {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, 'en'));
}

function getCardAccent(id: string) {
  const palettes = [
    'from-indigo-500/20 via-zinc-900 to-zinc-950 text-indigo-300 border-indigo-500/20',
    'from-emerald-500/20 via-zinc-900 to-zinc-950 text-emerald-300 border-emerald-500/20',
    'from-amber-500/20 via-zinc-900 to-zinc-950 text-amber-300 border-amber-500/20',
    'from-sky-500/20 via-zinc-900 to-zinc-950 text-sky-300 border-sky-500/20',
    'from-rose-500/20 via-zinc-900 to-zinc-950 text-rose-300 border-rose-500/20',
    'from-violet-500/20 via-zinc-900 to-zinc-950 text-violet-300 border-violet-500/20',
  ];
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  return palettes[hash % palettes.length];
}

export default function GalleryClient({ updatedAt, items }: Props) {
  const [query, setQueryValue] = useState('');
  const [browseMode, setBrowseMode] = useState<BrowseMode>('all');
  const [videoOnly, setVideoOnly] = useState(false);
  const [categoryId, setCategoryId] = useState<string>('all');
  const [tag, setTag] = useState<string>('all');
  const [status, setStatus] = useState<string>('all');
  const [sort, setSort] = useState<SortMode>('newest');
  const [today, setToday] = useState('');
  const [page, setPage] = useState(1);
  const favorites = useFavorites();
  const favoritesOnly = browseMode === 'bookmarks';
  const saved = useMemo(() => {
    const ids = new Set(favorites.ids);
    return items.filter((item) => ids.has(item.id));
  }, [items, favorites.ids]);

  useEffect(() => {
    function syncView() {
      const params = new URLSearchParams(window.location.search);
      setQueryValue(params.get('q') ?? '');
      setBrowseMode(params.get('favorites') === '1' ? 'bookmarks' : params.get('demo') === '1' ? 'with-demo' : 'all');
      setVideoOnly(params.get('video') === '1');
      setSort(sortMode(params.get('sort')));
    }
    const refreshDay = () => setToday(seoulTime(new Date()).slice(0, 10));
    refreshDay();
    const timer = window.setInterval(refreshDay, 60000);
    syncView();
    window.addEventListener('popstate', syncView);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('popstate', syncView);
    };
  }, []);

  function changeSort(mode: SortMode) {
    setSort(mode);
    const url = new URL(window.location.href);
    if (mode === 'newest') url.searchParams.delete('sort');
    else url.searchParams.set('sort', mode);
    window.history.replaceState(null, '', url);
  }

  function setQuery(value: string, mode = browseMode, video = videoOnly) {
    setQueryValue(value);
    setBrowseMode(mode);
    setVideoOnly(video);
    const url = new URL(window.location.href);
    if (value) url.searchParams.set('q', value);
    else url.searchParams.delete('q');
    if (mode === 'bookmarks') url.searchParams.set('favorites', '1');
    else url.searchParams.delete('favorites');
    if (mode === 'with-demo') url.searchParams.set('demo', '1');
    else url.searchParams.delete('demo');
    if (video) url.searchParams.set('video', '1');
    else url.searchParams.delete('video');
    window.history.replaceState(null, '', url);
  }

  function showCollection(mode: BrowseMode) {
    setQuery('', mode, false);
    setCategoryId('all');
    setTag('all');
    setStatus('all');
    setPage(1);
  }

  function toggleFavorites() {
    setQuery(query, favoritesOnly ? 'all' : 'bookmarks');
  }

  const demos = useMemo(() => items.filter((item) => item.demoUrl), [items]);
  const collection = favoritesOnly ? saved : browseMode === 'with-demo' ? demos : items;
  const films = useMemo(() => collection.filter(hasVideo), [collection]);
  const visibleCollection = videoOnly ? films : collection;
  const allStatuses = useMemo(() => ['all', ...uniq(items.map((i) => i.status).filter(Boolean))], [items]);

  // Top contextual pill tags based on current category selection
  const popularTags = useMemo(() => {
    const activeCat = CATEGORY_GROUPS.find((c) => c.id === categoryId) || CATEGORY_GROUPS[0];
    const subset = visibleCollection.filter(activeCat.match);
    const counts = new Map<string, number>();
    for (const item of subset) {
      for (const t of item.tags || []) {
        if (!t) continue;
        counts.set(t, (counts.get(t) || 0) + 1);
      }
    }
    const top = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([name]) => name);
    return tag !== 'all' && !top.includes(tag) ? [tag, ...top] : top;
  }, [visibleCollection, categoryId, tag]);

  useEffect(() => {
    setPage(1);
  }, [query, browseMode, videoOnly, categoryId, tag, status, sort]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = visibleCollection;

    const activeCat = CATEGORY_GROUPS.find((c) => c.id === categoryId);
    if (activeCat && activeCat.id !== 'all') {
      out = out.filter(activeCat.match);
    }

    if (status !== 'all') out = out.filter((i) => i.status === status);
    if (tag !== 'all') out = out.filter((i) => (i.tags || []).includes(tag));

    if (q) {
      out = out.filter((i) => {
        const slug = i.repoPath.split('/').pop()?.replaceAll('-', ' ') ?? '';
        const hay = [i.title, i.oneLiner, i.aliases, i.id, slug, ...i.tags, ...i.tags.map(tagLabel), ...i.stack].join(' ').toLowerCase();
        return hay.includes(q);
      });
    }

    return [...out].sort((a, b) => compareItems(a, b, sort));
  }, [visibleCollection, query, categoryId, status, tag, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const paged = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  const spotlightItem = useMemo(() => {
    return filtered.find((i) => i.id === '2026-10-27-p001') || filtered.find((i) => Boolean(i.demoUrl)) || filtered[0];
  }, [filtered]);

  const recent = sort === 'updated';
  const summaryDay = recent && filtered.length ? updateTime(filtered[0]).slice(0, 10) : today;
  const summary = useMemo(() => daySummary(filtered, summaryDay), [filtered, summaryDay]);
  const hasFilters = query || videoOnly || tag !== 'all' || status !== 'all' || categoryId !== 'all' || browseMode === 'with-demo';
  const showUpdates = !hasFilters && !favoritesOnly && sort === 'newest' && summary.total > 0;

  return (
    <div lang="ko" className="mx-auto flex max-w-[1440px] gap-4 p-3 pb-28 sm:p-4 sm:pb-28">
      {/* Persistent Left Sidebar (DesignBookmark Bento Style) */}
      <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] w-[220px] shrink-0 flex-col overflow-y-auto rounded-2xl border border-white/[0.06] bg-[#121215] p-5 lg:flex no-scrollbar">
        {/* Brand Lockup */}
        <Link href="/" className="group flex items-center gap-2.5 text-white hover:no-underline">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-xs font-black text-zinc-950 transition-transform group-hover:scale-105">
            PF
          </span>
          <div>
            <div className="text-sm font-bold tracking-tight text-white">Prototype Factory</div>
            <div className="text-[11px] font-medium text-zinc-400">아이디어 {items.length}개</div>
          </div>
        </Link>

        {/* Featured Tools Strip */}
        <div className="mt-6">
          <div className="text-xs font-semibold text-zinc-400">바로 쓰는 도구</div>
          <div className="mt-2 flex flex-col gap-1.5">
            <Link
              href="/tools/supplier-review"
              className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/[0.09] hover:text-white"
            >
              <span className="truncate">공급사 상품 목록 비교</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href="/clusters"
              className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:bg-white/[0.09] hover:text-white"
            >
              <span className="truncate">아이디어 지도</span>
              <span className="text-zinc-500">↗</span>
            </Link>
          </div>
        </div>

        {/* Browse Section */}
        <div className="mt-6">
          <div className="text-xs font-semibold text-zinc-400">둘러보기</div>
          <nav className="mt-2 flex flex-col gap-0.5">
            <button
              type="button"
              onClick={() => showCollection('all')}
              className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[13px] transition ${
                browseMode === 'all' && categoryId === 'all' && !videoOnly
                  ? 'bg-white/[0.08] font-semibold text-white'
                  : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
              }`}
            >
              <span>전체 아이디어</span>
              <span className="text-[11px] text-zinc-500">{items.length}</span>
            </button>
            <button
              type="button"
              onClick={toggleFavorites}
              aria-pressed={favoritesOnly}
              className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[13px] transition ${
                favoritesOnly
                  ? 'bg-amber-400/10 font-semibold text-amber-300'
                  : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
              }`}
            >
              <span><span aria-hidden="true" className="mr-1 text-amber-300">★</span> 즐겨찾기</span>
              <span className="text-xs tabular-nums">{saved.length}</span>
            </button>
            <button
              type="button"
              onClick={() => setQuery(query, browseMode === 'with-demo' ? 'all' : 'with-demo')}
              aria-pressed={browseMode === 'with-demo'}
              className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[13px] transition ${
                browseMode === 'with-demo'
                  ? 'bg-white/[0.08] font-semibold text-white'
                  : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
              }`}
            >
              <span>데모 있는 아이디어</span>
              <span className="text-xs tabular-nums">{demos.length}</span>
            </button>
          </nav>
        </div>

        {/* Categories Section */}
        <div className="mt-6">
          <div className="text-xs font-semibold text-zinc-400">분야</div>
          <nav className="mt-2 flex flex-col gap-0.5">
            {CATEGORY_GROUPS.map((cat) => {
              const active = categoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategoryId(cat.id);
                    setTag('all');
                  }}
                  className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[13px] transition ${
                    active
                      ? 'bg-white/[0.08] font-semibold text-white'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                  }`}
                >
                  <span className="truncate">{cat.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Status Filter in Sidebar */}
        <div className="mt-6">
          <div className="text-xs font-semibold text-zinc-400">제작 단계</div>
          <div className="mt-2 flex flex-wrap gap-1">
            {allStatuses.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                  status === s
                    ? 'bg-white text-zinc-950 font-semibold'
                    : 'bg-white/[0.05] text-zinc-400 hover:bg-white/[0.1] hover:text-zinc-200'
                }`}
              >
                {stageLabels[s] ?? s}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Links */}
        <div className="mt-auto pt-6 border-t border-white/[0.06] space-y-2 text-xs text-zinc-500">
          <a
            href="https://github.com/SoSyn2ne/prototype-factory"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-lg px-2 py-1.5 text-zinc-400 transition hover:bg-white/[0.04] hover:text-white"
          >
            <span>GitHub 소스 보기</span>
            <span>↗</span>
          </a>
          <div className="px-2 text-[11px] text-zinc-600">
            최근 업데이트 {seoulTime(new Date(updatedAt)).slice(0, 10)}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="min-w-0 flex-1 space-y-6">
        {/* Top Filter & Sort Strip (DesignBookmark style) */}
        <div className="flex flex-col gap-3 rounded-2xl border border-white/[0.06] bg-[#121215] px-3 py-3 sm:px-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Scrollable Subcategory / Tag Pills */}
          <div className="flex min-w-0 flex-wrap items-center gap-2.5 sm:flex-nowrap">
            <button
              type="button"
              onClick={() => setQuery(query, browseMode, !videoOnly)}
              aria-pressed={videoOnly}
              aria-controls="grid"
              className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 text-[13px] font-semibold ${videoOnly
                ? 'border-white bg-white text-zinc-950'
                : 'border-white/20 bg-white/[0.06] text-white hover:border-white/40 hover:bg-white/10'
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <rect x="1" y="3" width="18" height="14" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 6.6 13.5 10 8 13.4Z" fill="currentColor" />
              </svg>
              영상만 보기
              <span className={`text-xs tabular-nums ${videoOnly ? 'text-zinc-600' : 'text-zinc-300'}`}>{films.length}</span>
            </button>
            <button
              type="button"
              onClick={toggleFavorites}
              aria-pressed={favoritesOnly}
              className={`h-10 shrink-0 rounded-full px-3 text-xs font-semibold lg:hidden ${
                favoritesOnly ? 'bg-amber-300 text-zinc-950' : 'bg-white/[0.06] text-zinc-200'
              }`}
            >
              <span aria-hidden="true" className={favoritesOnly ? '' : 'text-amber-300'}>★</span> 즐겨찾기 {saved.length}
            </button>
            <div className="flex w-full min-w-0 items-center gap-1.5 overflow-x-auto no-scrollbar sm:w-auto sm:border-l sm:border-white/10 sm:pl-2.5">
              <button
                type="button"
                onClick={() => setTag('all')}
                className={`h-8 shrink-0 rounded-full px-3.5 text-xs font-semibold transition ${
                  tag === 'all'
                    ? 'bg-white text-zinc-950'
                    : 'bg-white/[0.05] text-zinc-400 hover:bg-white/[0.1] hover:text-zinc-200'
                }`}
              >
                전체 태그
              </button>
              {popularTags.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTag(tag === t ? 'all' : t)}
                  className={`h-8 shrink-0 rounded-full px-3.5 text-xs font-medium transition ${
                    tag === t
                      ? 'bg-white text-zinc-950 font-semibold'
                      : 'bg-white/[0.05] text-zinc-400 hover:bg-white/[0.1] hover:text-zinc-200'
                  }`}
                >
                  {tagLabel(t)}
                </button>
              ))}
            </div>
          </div>

          {/* Right Sort & Reset Controls */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 sm:justify-end">
            {showUpdates && (
              <button
                type="button"
                onClick={() => changeSort('updated')}
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-sky-400/10 px-3 text-xs font-semibold text-sky-300 hover:bg-sky-400/20"
              >
                오늘 업데이트 {summary.total}개
                <span aria-hidden="true">→</span>
              </button>
            )}
            {hasFilters || sort !== 'newest' ? (
              <button
                type="button"
                onClick={() => {
                  showCollection(favoritesOnly ? 'bookmarks' : 'all');
                  changeSort('newest');
                }}
                className="h-8 rounded-full bg-white/[0.06] px-3 text-xs font-medium text-zinc-300 hover:bg-white/[0.12]"
              >
                초기화 ✕
              </button>
            ) : null}

            <span aria-live="polite" className={`text-xs tabular-nums text-zinc-400 ${showUpdates ? 'max-[360px]:hidden' : ''}`}>
              {filtered.length}개
            </span>

            <select
              aria-label="정렬 기준"
              value={sort}
              onChange={(e) => changeSort(sortMode(e.target.value))}
              className="h-8 rounded-full border border-white/[0.08] bg-[#18181c] px-3 text-xs font-semibold text-zinc-200 transition hover:border-white/20 focus-visible:outline-sky-300"
            >
              <option value="newest">최신순</option>
              <option value="updated">최근 업데이트순</option>
              <option value="oldest">오래된순</option>
              <option value="az">가나다순</option>
            </select>
          </div>
        </div>

        {/* Slim Spotlight Strip (like DesignBookmark sponsor/spotlight strip) */}
        {favorites.temporary && (
          <p role="status" className="text-xs text-amber-300">저장할 수 없어 새로고침하면 즐겨찾기 변경 사항이 사라져요.</p>
        )}
        {recent && safePage === 1 && summary.total > 0 ? (
          <section aria-label="업데이트 요약" className="flex flex-wrap items-center gap-x-6 gap-y-2 px-1">
            <h2 className="text-base font-bold text-white">
              {summaryDay === today ? '오늘' : summaryDay} 업데이트 {summary.total}개
            </h2>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400">
              {(Object.keys(updateLabels) as UpdateKind[]).map(kind => summary.counts[kind] > 0 && (
                <li key={kind}>
                  {updateLabels[kind]} <strong className="font-semibold tabular-nums text-zinc-100">{summary.counts[kind]}개</strong>
                </li>
              ))}
            </ul>
          </section>
        ) : !recent && spotlightItem && safePage === 1 && !query && !favoritesOnly && !videoOnly ? (
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/[0.07] bg-gradient-to-r from-[#16161b] via-[#141418] to-[#16161b] px-5 py-3.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 min-w-0">
              <span className="shrink-0 rounded-full bg-white text-zinc-950 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                추천
              </span>
              <span className="font-semibold text-sm text-white truncate">{spotlightItem.title}</span>
              <span className="hidden text-xs text-zinc-400 truncate md:inline">— {spotlightItem.oneLiner}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href={`/p/${encodeURIComponent(spotlightItem.id)}`}
                className="inline-flex h-8 items-center rounded-full bg-white/[0.08] px-3.5 text-xs font-semibold text-white transition hover:bg-white/[0.15]"
              >
                자세히 보기 →
              </Link>
            </div>
          </div>
        ) : null}

        {/* Empty State */}
        {filtered.length === 0 ? (
          <section
            role="status"
            className="rounded-2xl border border-dashed border-white/10 bg-[#121215] p-12 text-center"
          >
            {favoritesOnly && saved.length === 0 ? (
              <>
                <h2 className="text-base font-bold text-white">즐겨찾기가 비어 있어요</h2>
                <p className="mt-1.5 text-xs text-zinc-400">아이디어의 별표를 누르면 여기에서 다시 볼 수 있어요.</p>
              </>
            ) : videoOnly ? (
              <>
                <h2 className="text-base font-bold text-white">조건에 맞는 영상이 없어요</h2>
                <p className="mt-1.5 text-xs text-zinc-400">영상만 보기를 끄거나 검색 조건을 바꿔 보세요.</p>
              </>
            ) : (
              <>
                <h2 className="text-base font-bold text-white">일치하는 아이디어가 없습니다</h2>
                <p className="mt-1.5 text-xs text-zinc-400">검색어를 지우거나 다른 카테고리를 선택해 보세요.</p>
              </>
            )}
            <button
              type="button"
              className="mt-4 h-9 rounded-full bg-white px-5 text-xs font-bold text-zinc-950 transition hover:brightness-95"
              onClick={() => {
                showCollection('all');
                changeSort('newest');
              }}
            >
              전체 보기로 돌아가기
            </button>
          </section>
        ) : null}

        {/* Primary 3-Column Borderless Card Grid (DesignBookmark style) */}
        <div id="grid" className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
          {paged.map((item) => {
            const primaryTag = item.tags[0] ? tagLabel(item.tags[0]) : stageLabels[item.status] ?? '아이디어';
            const accentClass = getCardAccent(item.id);
            const flow = item.steps?.length ? <IdeaFlow steps={item.steps} compact /> : null;
            const chart = item.comparison ? <CardChart id={item.id} {...item.comparison} /> : null;
            const stamp = recent ? updateTime(item) : '';

            return (
              <article key={item.id} className="group relative flex flex-col">
                {/* 16:10 Thumbnail Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#151519] transition duration-300 group-hover:border-white/[0.18]">
                  <Link
                    href={`/p/${encodeURIComponent(item.id)}`}
                    aria-label={`${item.title} 상세 보기`}
                    aria-describedby={chart ? `chart-${item.id}` : undefined}
                    className="block h-full w-full hover:no-underline"
                  >
                    {item.previewImage ? (
                      <ProjectThumbnail item={item} />
                    ) : (
                      <div className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${chart ? 'gallery-comparison p-4' : 'p-5'} ${accentClass}`}>
                        <div className="flex min-h-5 items-center gap-2">
                          {!item.demoUrl && (
                            <span className="truncate rounded-full border border-current/25 bg-black/30 px-2.5 py-0.5 text-[10px] font-semibold">
                              {primaryTag}
                            </span>
                          )}
                          {!recent && <span className="ml-auto mr-10 shrink-0 font-mono text-[11px] text-zinc-500">{item.createdAt}</span>}
                        </div>
                        {flow ?? (
                          <div className="my-auto break-keep text-base font-bold text-white">{item.title}</div>
                        )}
                        {chart ?? (
                          <div className="flex items-center justify-between text-[11px] text-zinc-500">
                            <span className="font-mono">{item.id}</span>
                            <span className="text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100">
                              자세히 보기 ↗
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </Link>

                  {/* Top-left subtle pill badge if live demo exists */}
                  {item.demoUrl ? (
                    <Link
                      href={item.demoUrl}
                      target={/^https?:\/\//i.test(item.demoUrl) ? '_blank' : undefined}
                      rel={/^https?:\/\//i.test(item.demoUrl) ? 'noreferrer' : undefined}
                      className="absolute left-3 top-3 z-10 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-zinc-950"
                    >
                      데모 ↗
                    </Link>
                  ) : null}

                  <FavoriteButton
                    overlay
                    title={item.title}
                    active={favorites.ids.includes(item.id)}
                    onClick={() => favorites.toggle(item.id)}
                  />
                </div>

                {/* Use the same title and summary shown on the detail page. */}
                <Link
                  href={`/p/${encodeURIComponent(item.id)}`}
                  className="mt-3 block hover:no-underline"
                >
                  {recent && (
                    <div className="mb-1 flex items-center gap-2 text-xs">
                      <span className="font-semibold text-sky-300">{updateLabels[item.updateKind ?? 'idea']}</span>
                      <time dateTime={item.updatedAt ?? item.createdAt} className="tabular-nums text-zinc-400">
                        {today && stamp.startsWith(today) ? '오늘' + stamp.slice(10) : stamp}
                      </time>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <h3 className="break-keep text-[15px] font-semibold text-zinc-100 transition-colors group-hover:text-white">
                        {item.title}
                      </h3>
                      {item.demoUrl ? (
                        <span
                          title="데모를 실행할 수 있어요"
                          className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-[9px] font-bold text-sky-400"
                        >
                          ✓
                        </span>
                      ) : null}
                    </div>
                    {(item.previewImage || item.demoUrl) && (
                      <span className="max-w-[33%] shrink-0 truncate text-[11px] font-medium text-zinc-400">
                        {hasVideo(item) ? '▶ 15초 영상' : primaryTag}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 break-keep text-[13px] leading-relaxed text-zinc-400">
                    {item.oneLiner || '상세 페이지에서 문제 정의와 기획 노트를 확인하세요.'}
                  </p>
                </Link>
                {item.previewImage && chart && (
                  <div className={`gallery-comparison mt-auto grid gap-2 pt-3 ${accentClass}`}>
                    {flow}
                    {chart}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Pagination Footer (DesignBookmark Pill Buttons) */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">
          <div className="text-xs text-zinc-500">
            전체 {filtered.length}개 중 {filtered.length ? (safePage - 1) * PAGE_SIZE + 1 : 0}–
            {Math.min(safePage * PAGE_SIZE, filtered.length)}개
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              className="h-9 rounded-full border border-white/[0.08] bg-[#141418] px-4 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40"
            >
              ← 이전
            </button>
            <span className="px-3 text-xs font-medium text-zinc-400">
              {safePage} / {pageCount}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
              disabled={filtered.length === 0 || safePage >= pageCount}
              className="h-9 rounded-full border border-white/[0.08] bg-[#141418] px-4 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40"
            >
              다음 →
            </button>
          </div>
        </footer>
      </main>

      {/* Floating Bottom Glassmorphic Search Pill (DesignBookmark Signature UX) */}
      <div className="fixed bottom-5 left-1/2 z-50 w-[min(92vw,480px)] -translate-x-1/2">
        <div className="flex h-12 items-center gap-2.5 rounded-full border border-white/15 bg-[#18181d]/85 px-4 shadow-2xl backdrop-blur-xl transition focus-within:border-white/35 focus-within:bg-[#1c1c22]/95">
          <span className="text-sm text-zinc-400" aria-hidden="true">
            ⌕
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="프로젝트 검색"
            placeholder={favoritesOnly ? '즐겨찾기에서 검색' : videoOnly ? '영상이 있는 아이디어 검색' : '아이디어 검색 (예: 정산, 계산기, 카페)'}
            type="text"
            className="h-full min-w-0 flex-1 bg-transparent text-xs font-medium text-white placeholder:text-zinc-400 focus:outline-none sm:text-sm"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-zinc-300 hover:bg-white/20 hover:text-white"
            >
              지우기
            </button>
          ) : (
            <span className="hidden rounded-full bg-white/[0.06] px-2.5 py-1 text-[10px] font-semibold text-zinc-400 sm:inline">
              {filtered.length}개
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
