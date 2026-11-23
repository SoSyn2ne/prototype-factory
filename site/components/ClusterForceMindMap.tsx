'use client';

import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { forceCenter, forceCollide, forceLink, forceManyBody, forceSimulation } from 'd3-force';
import type { PrototypeIndexItem } from '@/lib/index';

type Props = {
  items: PrototypeIndexItem[];
  fullscreen?: boolean;
};

type ViewMode = 'map' | 'bento';

type GraphNode = {
  id: string;
  label: string;
  shortLabel: string;
  kind: 'root' | 'tag' | 'idea';
  count?: number;
  item?: PrototypeIndexItem;
  parentTag?: string;
  fx?: number;
  fy?: number;
  x?: number;
  y?: number;
  radius: number;
};

type GraphLink = {
  source: string | GraphNode;
  target: string | GraphNode;
  strength?: number;
};

type TagGroup = {
  tag: string;
  count: number;
  items: PrototypeIndexItem[];
};

function buildTagGroups(items: PrototypeIndexItem[]) {
  const tagMap = new Map<string, TagGroup>();
  for (const item of items) {
    for (const tag of item.tags || []) {
      if (!tag) continue;
      const current = tagMap.get(tag) || { tag, count: 0, items: [] };
      current.count += 1;
      if (current.items.length < 12) current.items.push(item);
      tagMap.set(tag, current);
    }
  }

  return [...tagMap.values()]
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
    .slice(0, 16);
}

function shorten(label: string, n = 22) {
  return label.length > n ? `${label.slice(0, n)}…` : label;
}

function buildGraph(groups: TagGroup[], focusedTag: string | null) {
  const root: GraphNode = {
    id: 'root',
    label: focusedTag ? `#${focusedTag}` : '전체 주제 맵',
    shortLabel: focusedTag ? `#${focusedTag}` : '전체 주제',
    kind: 'root',
    radius: 42,
  };

  const visibleGroups = focusedTag ? groups.filter((g) => g.tag === focusedTag) : groups.slice(0, 10);
  const nodes: GraphNode[] = [root];
  const links: GraphLink[] = [];

  for (const group of visibleGroups) {
    const tagNode: GraphNode = {
      id: `tag:${group.tag}`,
      label: `#${group.tag}`,
      shortLabel: `#${group.tag}`,
      kind: 'tag',
      count: group.count,
      radius: Math.round(Math.max(28, Math.min(46, 24 + Math.sqrt(group.count) * 2.5))),
    };
    nodes.push(tagNode);
    links.push({ source: root.id, target: tagNode.id, strength: 0.9 });

    const maxIdeasPerTag = focusedTag ? 12 : 5;
    group.items.slice(0, maxIdeasPerTag).forEach((item) => {
      const ideaId = `idea:${item.id}:${group.tag}`;
      nodes.push({
        id: ideaId,
        label: item.title,
        shortLabel: shorten(item.title, 20),
        kind: 'idea',
        item,
        parentTag: group.tag,
        radius: 11,
      });
      links.push({ source: tagNode.id, target: ideaId, strength: 0.65 });
    });
  }

  return { nodes, links };
}

export default function ClusterForceMindMap({ items }: Props) {
  const groups = useMemo(() => buildTagGroups(items), [items]);
  const [viewMode, setViewMode] = useState<ViewMode>('map');
  const [focusedTag, setFocusedTag] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const { nodes, links, width, height } = useMemo(() => {
    const width = 1200;
    const height = 820;
    const graph = buildGraph(groups, focusedTag);
    const simNodes = graph.nodes.map((n) => ({ ...n }));
    const simLinks = graph.links.map((l) => ({ ...l }));

    const root = simNodes.find((n) => n.kind === 'root');
    if (root) {
      root.fx = width / 2;
      root.fy = height / 2;
      root.x = width / 2;
      root.y = height / 2;
    }

    const simulation = forceSimulation(simNodes as any)
      .force('charge', forceManyBody().strength((node: any) => (node.kind === 'idea' ? -180 : node.kind === 'tag' ? -560 : -800)))
      .force('center', forceCenter(width / 2, height / 2))
      .force(
        'link',
        forceLink(simLinks as any)
          .id((node: any) => node.id)
          .distance((link: any) => {
            const sourceKind = typeof link.source === 'object' ? link.source.kind : 'idea';
            return sourceKind === 'root' ? (focusedTag ? 150 : 220) : 115;
          })
          .strength((link: any) => link.strength ?? 0.6)
      )
      .force('collide', forceCollide().radius((node: any) => node.radius + (node.kind === 'idea' ? 32 : 28)).iterations(3));

    for (let i = 0; i < 300; i += 1) simulation.tick();
    simulation.stop();

    for (const node of simNodes) {
      node.x = Math.round((node.x ?? 0) * 100) / 100;
      node.y = Math.round((node.y ?? 0) * 100) / 100;
    }

    return { nodes: simNodes, links: simLinks, width, height };
  }, [groups, focusedTag]);

  const selectedNode = selectedNodeId ? nodes.find((n) => n.id === selectedNodeId) : null;
  const hoveredNode = hoveredNodeId ? nodes.find((n) => n.id === hoveredNodeId) : null;
  const activeIdea =
    selectedNode?.kind === 'idea'
      ? selectedNode.item
      : hoveredNode?.kind === 'idea'
        ? hoveredNode.item
        : groups.find((g) => g.tag === focusedTag)?.items[0] || items[0];

  const activeGroup = useMemo(() => {
    if (focusedTag) return groups.find((g) => g.tag === focusedTag) || null;
    if (selectedNode?.kind === 'tag') {
      const raw = selectedNode.label.replace(/^#/, '');
      return groups.find((g) => g.tag === raw) || null;
    }
    return groups[0] || null;
  }, [focusedTag, selectedNode, groups]);

  return (
    <div className="flex h-full w-full gap-3 bg-[#0a0a0c] p-3 text-zinc-100">
      {/* Left Sidebar (DesignBookmark Bento Style) */}
      <aside className="hidden h-full w-[240px] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#121215] p-4 lg:flex">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
          <div>
            <div className="text-xs font-bold text-white">주제별 클러스터</div>
            <div className="text-[11px] text-zinc-500">상위 {groups.length}개 태그 분포</div>
          </div>
          {focusedTag ? (
            <button
              type="button"
              onClick={() => {
                setFocusedTag(null);
                setSelectedNodeId(null);
              }}
              className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-zinc-950"
            >
              전체 보기
            </button>
          ) : null}
        </div>

        {/* View Mode Switcher */}
        <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-[#0a0a0c] p-1">
          <button
            type="button"
            onClick={() => setViewMode('map')}
            className={`rounded-lg py-1.5 text-xs font-semibold transition ${
              viewMode === 'map' ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
            }`}
          >
            노드 맵
          </button>
          <button
            type="button"
            onClick={() => setViewMode('bento')}
            className={`rounded-lg py-1.5 text-xs font-semibold transition ${
              viewMode === 'bento' ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
            }`}
          >
            주제 카드
          </button>
        </div>

        {/* Tag List */}
        <div className="mt-3 flex-1 space-y-1 overflow-y-auto pr-1 no-scrollbar">
          <button
            type="button"
            onClick={() => {
              setFocusedTag(null);
              setSelectedNodeId(null);
            }}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
              focusedTag === null
                ? 'bg-white/[0.09] font-bold text-white'
                : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
            }`}
          >
            <span>전체 주제 한눈에</span>
            <span className="text-[11px] text-zinc-500">{items.length}</span>
          </button>

          {groups.map((group) => {
            const active = focusedTag === group.tag;
            const pct = Math.min(100, Math.round((group.count / Math.max(1, groups[0]?.count || 1)) * 100));
            return (
              <button
                key={group.tag}
                type="button"
                onClick={() => setFocusedTag((prev) => (prev === group.tag ? null : group.tag))}
                className={`block w-full rounded-xl px-3 py-2 text-left transition ${
                  active ? 'bg-white/[0.1] text-white' : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className={active ? 'font-bold text-white' : 'font-medium'}>#{group.tag}</span>
                  <span className="text-[11px] text-zinc-500">{group.count}개</span>
                </div>
                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.05]">
                  <div
                    className={`h-full rounded-full ${active ? 'bg-white' : 'bg-zinc-600'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Center Canvas or Bento Grid */}
      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#121215]">
        {/* Top Floating Controls inside Canvas */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-[#141418]/90 px-4 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-xs font-bold text-white">
              {focusedTag ? `#${focusedTag} 클러스터` : '전체 아이디어 분포 맵'}
            </span>
            <span className="text-xs text-zinc-500">
              · 태그를 클릭하면 해당 주제의 아이디어만 확대됩니다
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'map' ? 'bento' : 'map')}
              className="h-8 rounded-full border border-white/10 bg-white/[0.05] px-3 text-xs font-semibold text-zinc-200 hover:bg-white/[0.1] lg:hidden"
            >
              {viewMode === 'map' ? '카드 보기' : '맵 보기'}
            </button>
            {viewMode === 'map' ? (
              <>
                <button
                  type="button"
                  aria-label="Zoom out"
                  onClick={() => setZoom((z) => Math.max(0.55, Number((z - 0.15).toFixed(2))))}
                  className="h-8 w-8 rounded-full border border-white/10 bg-white/[0.04] text-xs font-bold text-zinc-200 hover:bg-white/[0.1]"
                >
                  −
                </button>
                <button
                  type="button"
                  aria-label="Zoom in"
                  onClick={() => setZoom((z) => Math.min(2.4, Number((z + 0.15).toFixed(2))))}
                  className="h-8 w-8 rounded-full border border-white/10 bg-white/[0.04] text-xs font-bold text-zinc-200 hover:bg-white/[0.1]"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setPan({ x: 0, y: 0 });
                    setFocusedTag(null);
                  }}
                  className="h-8 rounded-full bg-white px-3.5 text-xs font-bold text-zinc-950 transition hover:brightness-95"
                >
                  초기화
                </button>
              </>
            ) : null}
          </div>
        </div>

        {viewMode === 'bento' ? (
          /* Topic Bento Grid Mode */
          <div className="flex-1 overflow-y-auto p-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {groups.map((group) => (
                <div
                  key={group.tag}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#16161b] p-5 transition hover:border-white/20"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          setFocusedTag(group.tag);
                          setViewMode('map');
                        }}
                        className="text-base font-extrabold text-white hover:underline"
                      >
                        #{group.tag}
                      </button>
                      <span className="rounded-full bg-white/[0.07] px-2.5 py-0.5 text-xs font-semibold text-zinc-300">
                        {group.count}개 아이디어
                      </span>
                    </div>
                    <div className="mt-4 space-y-2">
                      {group.items.slice(0, 4).map((item) => (
                        <Link
                          key={item.id}
                          href={`/p/${encodeURIComponent(item.id)}`}
                          className="block rounded-xl border border-white/[0.05] bg-[#121215] px-3 py-2 transition hover:border-white/20 hover:no-underline"
                        >
                          <div className="truncate text-xs font-semibold text-zinc-100">{item.title}</div>
                          <div className="mt-0.5 truncate text-[11px] text-zinc-400">{item.oneLiner}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFocusedTag(group.tag);
                      setViewMode('map');
                    }}
                    className="mt-4 w-full rounded-full bg-white/[0.06] py-2 text-xs font-semibold text-zinc-200 transition hover:bg-white hover:text-zinc-950"
                  >
                    #{group.tag} 노드 맵으로 보기 →
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Interactive Force Graph Canvas */
          <div
            className="relative flex-1 cursor-grab overflow-hidden active:cursor-grabbing"
            onWheel={(e) => {
              e.preventDefault();
              setZoom((prev) => {
                const next = prev + (e.deltaY > 0 ? -0.1 : 0.1);
                return Math.max(0.55, Math.min(2.4, Number(next.toFixed(2))));
              });
            }}
            onPointerDown={(e) => {
              if ((e.target as HTMLElement).closest('[data-node="true"]')) return;
              dragRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
            }}
            onPointerMove={(e) => {
              if (!dragRef.current) return;
              const dx = e.clientX - dragRef.current.x;
              const dy = e.clientY - dragRef.current.y;
              setPan({ x: dragRef.current.panX + dx, y: dragRef.current.panY + dy });
            }}
            onPointerUp={() => {
              dragRef.current = null;
            }}
            onPointerLeave={() => {
              dragRef.current = null;
            }}
          >
            <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
              <g transform={`translate(${pan.x} ${pan.y}) scale(${zoom})`}>
                {links.map((link, idx) => {
                  const source = typeof link.source === 'object' ? link.source : nodes.find((n) => n.id === link.source);
                  const target = typeof link.target === 'object' ? link.target : nodes.find((n) => n.id === link.target);
                  if (!source || !target) return null;
                  const active =
                    (hoveredNodeId && (source.id === hoveredNodeId || target.id === hoveredNodeId)) ||
                    (selectedNodeId && (source.id === selectedNodeId || target.id === selectedNodeId));
                  return (
                    <line
                      key={`link-${idx}`}
                      x1={source.x}
                      y1={source.y}
                      x2={target.x}
                      y2={target.y}
                      stroke={active ? 'rgba(255,255,255,0.75)' : source.kind === 'root' ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.09)'}
                      strokeWidth={active ? 2.2 : source.kind === 'root' ? 1.6 : 1}
                    />
                  );
                })}

                {nodes.map((node) => {
                  const active = hoveredNodeId === node.id || selectedNodeId === node.id;

                  if (node.kind === 'idea') {
                    return (
                      <g
                        key={node.id}
                        data-node="true"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredNodeId(node.id)}
                        onMouseLeave={() => setHoveredNodeId(null)}
                        onClick={() => setSelectedNodeId(node.id)}
                      >
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={active ? node.radius + 3 : node.radius}
                          fill={active ? '#ffffff' : '#1e1e24'}
                          stroke={active ? '#ffffff' : 'rgba(255,255,255,0.35)'}
                          strokeWidth={active ? 3 : 1.5}
                        />
                        <text
                          x={(node.x || 0) + 16}
                          y={(node.y || 0) + 4}
                          className={`select-none text-[12px] font-medium ${active ? 'fill-white font-bold' : 'fill-zinc-400'}`}
                        >
                          {active ? node.label : node.shortLabel}
                        </text>
                      </g>
                    );
                  }

                  if (node.kind === 'tag') {
                    const raw = node.label.replace(/^#/, '');
                    const focused = focusedTag === raw;
                    return (
                      <g
                        key={node.id}
                        data-node="true"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredNodeId(node.id)}
                        onMouseLeave={() => setHoveredNodeId(null)}
                        onClick={() => {
                          setSelectedNodeId(node.id);
                          setFocusedTag((prev) => (prev === raw ? null : raw));
                        }}
                      >
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={active ? node.radius + 3 : node.radius}
                          fill={focused || active ? '#ffffff' : '#18181f'}
                          stroke={focused || active ? '#ffffff' : 'rgba(255,255,255,0.28)'}
                          strokeWidth={focused || active ? 2.5 : 1.5}
                        />
                        <text
                          x={node.x}
                          y={(node.y || 0) - 2}
                          textAnchor="middle"
                          className={`select-none text-[12px] font-bold ${focused || active ? 'fill-zinc-950' : 'fill-white'}`}
                        >
                          {node.label}
                        </text>
                        <text
                          x={node.x}
                          y={(node.y || 0) + 12}
                          textAnchor="middle"
                          className={`select-none text-[10px] font-medium ${focused || active ? 'fill-zinc-700' : 'fill-zinc-400'}`}
                        >
                          {node.count}개
                        </text>
                      </g>
                    );
                  }

                  return (
                    <g key={node.id} data-node="true">
                      <circle cx={node.x} cy={node.y} r={node.radius} fill="#ffffff" />
                      <text x={node.x} y={(node.y || 0) + 4} textAnchor="middle" className="select-none fill-zinc-950 text-[13px] font-black">
                        {node.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        )}
      </div>

      {/* Right Inspector Sidebar (Selected Idea Preview & Cluster Items) */}
      <aside className="hidden h-full w-[310px] shrink-0 flex-col overflow-y-auto rounded-2xl border border-white/[0.06] bg-[#121215] p-5 xl:flex no-scrollbar">
        <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">SELECTED IDEA</div>

        {activeIdea ? (
          <div className="mt-3 space-y-4">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#18181d]">
              {activeIdea.previewImage ? (
                <img
                  src={activeIdea.previewImage}
                  alt={activeIdea.title}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between p-4">
                  <span className="w-fit rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[10px] font-semibold text-zinc-300">
                    {(activeIdea.tags || [])[0] || 'idea'}
                  </span>
                  <div className="line-clamp-2 text-sm font-bold text-white">{activeIdea.title}</div>
                  <span className="font-mono text-[10px] text-zinc-500">{activeIdea.id}</span>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-base font-extrabold text-white">{activeIdea.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{activeIdea.oneLiner}</p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(activeIdea.tags || []).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFocusedTag(t)}
                  className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:bg-white/[0.12] hover:text-white"
                >
                  #{t}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link
                href={`/p/${encodeURIComponent(activeIdea.id)}`}
                className="flex h-9 items-center justify-center rounded-full bg-white text-xs font-bold text-zinc-950 transition hover:brightness-95"
              >
                상세 분석 보기
              </Link>
              {activeIdea.demoUrl ? (
                <Link
                  href={activeIdea.demoUrl}
                  className="flex h-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-xs font-semibold text-white transition hover:bg-white/[0.12]"
                >
                  데모 열기 ↗
                </Link>
              ) : (
                <span className="flex h-9 items-center justify-center rounded-full border border-white/[0.05] text-xs text-zinc-500">
                  데모 없음
                </span>
              )}
            </div>
          </div>
        ) : null}

        {activeGroup ? (
          <div className="mt-6 border-t border-white/[0.06] pt-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">#{activeGroup.tag} 주요 아이디어</span>
              <span className="text-[11px] text-zinc-500">{activeGroup.count}개</span>
            </div>
            <div className="mt-3 space-y-2">
              {activeGroup.items.slice(0, 6).map((item) => (
                <Link
                  key={item.id}
                  href={`/p/${encodeURIComponent(item.id)}`}
                  className="block rounded-xl border border-white/[0.05] bg-[#16161b] p-2.5 transition hover:border-white/20 hover:no-underline"
                >
                  <div className="truncate text-xs font-semibold text-zinc-200">{item.title}</div>
                  <div className="mt-0.5 truncate text-[11px] text-zinc-500">{item.oneLiner}</div>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
