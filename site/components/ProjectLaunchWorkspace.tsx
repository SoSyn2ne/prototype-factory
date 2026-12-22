'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import CommercialPilotPanel from '@/components/CommercialPilotPanel';
import { ProjectFilm, ProjectThumbnail } from '@/components/ProjectMedia';
import type { PrototypeIndexItem } from '@/lib/index';
import {
  createDefaultLaunchOptions,
  generateProjectPrompt,
  repositorySourceUrl,
  validateLaunchOptions,
  type LaunchOptions,
  type ProjectAnalysis,
  type PromptMode,
} from '@/lib/project-analysis';

const BOOKMARKS_KEY = 'pf-bookmarks-v1';

const fieldClass =
  'mt-2 w-full rounded-xl border border-white/10 bg-[#0e0e11] px-3.5 py-2.5 text-sm leading-6 text-white outline-none transition focus:border-white/35';
const panelClass = 'min-w-0 rounded-2xl border border-white/[0.07] bg-[#141418] p-5 sm:p-6';
const secondaryButton =
  'inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-5 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.12] hover:text-white';

const promptModes: Array<{ value: PromptMode; label: string }> = [
  { value: 'validation', label: '수요 검증' },
  { value: 'build', label: 'MVP 개발' },
  { value: 'deploy', label: '배포·시작' },
];
const decisions: Array<{ value: LaunchOptions['decision']; label: string; description: string }> = [
  { value: 'validate', label: '작게 검증', description: '고객 반응을 먼저 확인' },
  { value: 'build', label: '개발 준비', description: '작은 구현 범위를 결정' },
  { value: 'hold', label: '보류', description: '미확인 사항부터 해소' },
];

function restoreOptions(raw: string | null, projectId: string, defaults: LaunchOptions): LaunchOptions {
  if (!raw) return defaults;
  const saved = JSON.parse(raw) as { version?: unknown; projectId?: unknown; options?: unknown };
  if (!saved || saved.version !== 1 || saved.projectId !== projectId || !saved.options || typeof saved.options !== 'object')
    return defaults;
  const source = saved.options as Record<string, unknown>;
  const restored = { ...defaults };
  for (const key of ['targetUser', 'testPlan', 'successCriterion', 'stopCriterion', 'budget', 'decisionReason'] as const) {
    if (typeof source[key] === 'string') restored[key] = source[key].slice(0, 4000);
  }
  if (typeof source.durationDays === 'number' && Number.isFinite(source.durationDays)) restored.durationDays = source.durationDays;
  if (source.decision === 'validate' || source.decision === 'build' || source.decision === 'hold') restored.decision = source.decision;
  return restored;
}

function EditorialFeatureCard({
  label,
  value,
  source,
  sourceRevision,
}: {
  label: string;
  value: string;
  source?: string;
  sourceRevision?: string;
}) {
  const sourceUrl = source ? repositorySourceUrl(source, sourceRevision) : null;
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-[#141418] p-4">
      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
        <span className="text-zinc-400">›</span>
        <span>{label}</span>
      </div>
      <p className={`mt-2 whitespace-pre-wrap break-words text-sm leading-6 ${value ? 'text-zinc-200' : 'text-zinc-500'}`}>
        {value || '기록이 없습니다. 첫 실증에서 확인할 항목입니다.'}
      </p>
      {source && sourceUrl ? (
        <a
          href={sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-block text-xs font-medium text-zinc-400 underline underline-offset-4 hover:text-white"
          title={source}
        >
          출처 {source.split('/').pop()} ↗
        </a>
      ) : null}
    </div>
  );
}

type Props = {
  analysis: ProjectAnalysis;
  relatedItems?: PrototypeIndexItem[];
  prevItem?: PrototypeIndexItem | null;
  nextItem?: PrototypeIndexItem | null;
};

export default function ProjectLaunchWorkspace({ analysis, relatedItems = [], prevItem = null, nextItem = null }: Props) {
  const { project, market, technical } = analysis;
  const defaults = useMemo(() => createDefaultLaunchOptions(analysis), [analysis]);
  const [draft, setDraft] = useState({ projectId: project.id, options: defaults });
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<'pending' | 'saved' | 'unavailable'>('pending');
  const [mode, setMode] = useState<PromptMode>('validation');
  const [copyState, setCopyState] = useState<'idle' | 'copying' | 'copied' | 'error'>('idle');
  const [downloadState, setDownloadState] = useState<'idle' | 'requested' | 'unavailable'>('idle');
  const [isBookmarked, setIsBookmarked] = useState(false);

  const promptRef = useRef<HTMLTextAreaElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const options = draft.projectId === project.id ? draft.options : defaults;
  const errors = validateLaunchOptions(options);
  const requiresExperiment = options.decision !== 'hold';
  const sameCriteria =
    Boolean(options.successCriterion.trim()) &&
    options.successCriterion.replace(/\s+/g, '').toLocaleLowerCase('en') ===
      options.stopCriterion.replace(/\s+/g, '').toLocaleLowerCase('en');
  const prompt = useMemo(() => generateProjectPrompt(analysis, options, mode), [analysis, options, mode]);
  const storageKey = `pf-project-launch-v1:${project.id}`;
  const demoUrl =
    /^https?:\/\//i.test(project.demoUrl) || /^\/d\/[a-zA-Z0-9-]+$/.test(project.demoUrl) ? project.demoUrl : '';
  const primaryCategory = (project.tags || [])[0] || project.status || 'Prototype';

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(BOOKMARKS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setIsBookmarked(parsed.includes(project.id));
      }
    } catch {
      /* ignore */
    }
  }, [project.id]);

  function toggleBookmark() {
    try {
      const raw = window.localStorage.getItem(BOOKMARKS_KEY);
      const current: string[] = raw ? JSON.parse(raw) : [];
      const next = current.includes(project.id)
        ? current.filter((item) => item !== project.id)
        : [...current, project.id];
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      setIsBookmarked(next.includes(project.id));
    } catch {
      setIsBookmarked((v) => !v);
    }
  }

  useEffect(() => {
    let restored = defaults;
    try {
      restored = restoreOptions(window.localStorage.getItem(storageKey), project.id, defaults);
      setSaveState('pending');
    } catch {
      setSaveState('unavailable');
    }
    setDraft({ projectId: project.id, options: restored });
    setLoadedId(project.id);
    setMode('validation');
    setCopyState('idle');
    setDownloadState('idle');
  }, [defaults, project.id, storageKey]);

  useEffect(() => {
    if (loadedId !== project.id || draft.projectId !== project.id) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ version: 1, projectId: project.id, options: draft.options }));
      setSaveState('saved');
    } catch {
      setSaveState('unavailable');
    }
  }, [draft, loadedId, project.id, storageKey]);

  function updateOptions(patch: Partial<LaunchOptions>) {
    setDraft((current) => ({
      projectId: project.id,
      options: { ...(current.projectId === project.id ? current.options : defaults), ...patch },
    }));
    setCopyState('idle');
    setDownloadState('idle');
  }

  async function copyPrompt() {
    if (errors.length) return;
    setCopyState('copying');
    try {
      await navigator.clipboard.writeText(prompt);
      setCopyState('copied');
    } catch {
      promptRef.current?.focus();
      promptRef.current?.select();
      setCopyState('error');
    }
  }

  function downloadPrompt() {
    if (errors.length) return;
    const link = document.createElement('a');
    let url: string | undefined;
    try {
      url = URL.createObjectURL(new Blob([prompt], { type: 'text/plain;charset=utf-8' }));
      link.href = url;
      link.download = `${project.id}-${mode}-prompt.txt`;
      document.body.appendChild(link);
      link.click();
      setDownloadState('requested');
    } catch {
      setDownloadState('unavailable');
    } finally {
      link.remove();
      if (url) {
        const urlToRevoke = url;
        window.setTimeout(() => URL.revokeObjectURL(urlToRevoke), 1000);
      }
    }
  }

  return (
    <div className="mx-auto flex max-w-[1440px] gap-4 p-3 pb-24 sm:p-4 sm:pb-24">
      {/* Persistent Left Sidebar (DesignBookmark Bento Shell) */}
      <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] w-[220px] shrink-0 flex-col overflow-y-auto rounded-2xl border border-white/[0.06] bg-[#121215] p-5 lg:flex no-scrollbar">
        <Link href="/" className="group flex items-center gap-2.5 text-white hover:no-underline">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-xs font-black text-zinc-950">
            PF
          </span>
          <div>
            <div className="text-sm font-bold tracking-tight text-white">Prototype Factory</div>
            <div className="text-[10px] font-medium text-zinc-500">Directory &amp; Specs</div>
          </div>
        </Link>

        <div className="mt-6">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Navigation</div>
          <nav className="mt-2 flex flex-col gap-1">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-lg bg-white/[0.06] px-2.5 py-2 text-xs font-semibold text-white transition hover:bg-white/[0.12]"
            >
              <span>←</span>
              <span>전체 목록으로 (Browse all)</span>
            </Link>
            <a
              href="#about-section"
              className="rounded-lg px-2.5 py-1.5 text-xs text-zinc-400 transition hover:bg-white/[0.04] hover:text-white"
            >
              01 · 서비스 소개 &amp; 신호
            </a>
            <a
              href="#validation-plan"
              className="rounded-lg px-2.5 py-1.5 text-xs text-zinc-400 transition hover:bg-white/[0.04] hover:text-white"
            >
              02 · 실증 조건 &amp; 프롬프트
            </a>
            <a
              href="#source-documents"
              className="rounded-lg px-2.5 py-1.5 text-xs text-zinc-400 transition hover:bg-white/[0.04] hover:text-white"
            >
              03 · 기획 원문 (Spec Notes)
            </a>
          </nav>
        </div>

        <div className="mt-6">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Live Tools</div>
          <div className="mt-2 flex flex-col gap-1.5">
            <Link
              href="/tools/supplier-review"
              className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/[0.09]"
            >
              <span className="truncate">공급사 변경 검수 툴</span>
              <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">LIVE</span>
            </Link>
            <Link
              href="/clusters"
              className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:bg-white/[0.09]"
            >
              <span className="truncate">클러스터 맵 보기</span>
              <span className="text-zinc-500">↗</span>
            </Link>
          </div>
        </div>

        {prevItem || nextItem ? (
          <div className="mt-auto space-y-1.5 border-t border-white/[0.06] pt-4">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Quick Switch</div>
            {prevItem ? (
              <Link
                href={`/p/${encodeURIComponent(prevItem.id)}`}
                className="block truncate rounded-lg px-2 py-1 text-xs text-zinc-400 hover:bg-white/[0.04] hover:text-white"
              >
                ← {prevItem.title}
              </Link>
            ) : null}
            {nextItem ? (
              <Link
                href={`/p/${encodeURIComponent(nextItem.id)}`}
                className="block truncate rounded-lg px-2 py-1 text-xs text-zinc-400 hover:bg-white/[0.04] hover:text-white"
              >
                → {nextItem.title}
              </Link>
            ) : null}
          </div>
        ) : null}
      </aside>

      {/* Main Detail Content Pane (DesignBookmark /tool/icon-inspo structure) */}
      <main className="min-w-0 flex-1 space-y-8">
        {/* 1. Breadcrumb Trail */}
        <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          <Link className="transition hover:text-white" href="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-400">{primaryCategory}</span>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-300 font-medium">{project.title}</span>
          <span className="font-mono text-[11px] text-zinc-600">({project.id})</span>
        </nav>

        {/* 2. Hero Media Container (16:10 Borderless Showcase) */}
        {!project.introVideo && (
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141418]">
            {project.previewImage ? (
              <div className="aspect-[16/10] max-h-[480px] w-full overflow-hidden bg-[#101014]">
                <img
                  alt={`${project.title} 기존 화면`}
                  src={project.previewImage}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/9] max-h-[340px] w-full flex-col justify-between bg-gradient-to-br from-indigo-500/15 via-[#141418] to-[#0e0e12] p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    {primaryCategory}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">{project.id}</span>
                </div>
                <div className="my-auto max-w-3xl space-y-3">
                  <div className="text-2xl font-black tracking-tight text-white sm:text-3xl">{project.title}</div>
                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">{project.oneLiner}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {(project.tags || []).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. Identity & Primary Action Header (icon-inspo style) */}
        <header className="flex flex-col justify-between gap-5 border-b border-white/[0.07] pb-7 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-[#18181e] text-base font-black text-white">
              {project.title.slice(0, 1)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">{project.title}</h1>
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-semibold text-zinc-300">
                  {project.status || 'Prototype'}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-zinc-400">
                {primaryCategory} · Created {project.createdAt || '미기록'}
              </p>
            </div>
          </div>

          {/* Right Pill Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            {project.id === '2026-10-27-p001' ? (
              <Link
                href="/tools/supplier-review"
                className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-xs font-bold text-zinc-950 transition hover:brightness-95"
              >
                파일로 검수하기 ↗
              </Link>
            ) : null}

            {demoUrl ? (
              <Link
                href={demoUrl}
                target={/^https?:\/\//i.test(demoUrl) ? '_blank' : undefined}
                rel={/^https?:\/\//i.test(demoUrl) ? 'noreferrer' : undefined}
                className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-xs font-bold text-zinc-950 transition hover:brightness-95"
              >
                데모 바로 열기 ↗
              </Link>
            ) : (
              <a
                href="#validation-plan"
                className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-xs font-bold text-zinc-950 transition hover:brightness-95"
              >
                실증·프롬프트 열기 ↓
              </a>
            )}

            <a href="#source-documents" className={secondaryButton}>
              원문 자료
            </a>

            <button
              type="button"
              onClick={toggleBookmark}
              aria-label="북마크 토글"
              className={`flex h-11 w-11 items-center justify-center rounded-full border text-sm transition ${
                isBookmarked
                  ? 'border-amber-400/50 bg-amber-400/20 text-amber-300'
                  : 'border-white/15 bg-white/[0.05] text-zinc-300 hover:bg-white/[0.12] hover:text-white'
              }`}
            >
              ★
            </button>
          </div>
        </header>

        {project.introVideo && (
          <ProjectFilm src={project.introVideo} poster={project.previewImage} title={project.title} />
        )}

        {/* 4. Asymmetric 2-Column Editorial & Sticky Metadata Body (1.6fr : 1fr) */}
        <section id="about-section" className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          {/* Left Editorial Column */}
          <div className="space-y-8">
            {/* ABOUT */}
            <div className="space-y-2.5">
              <h2 className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">ABOUT</h2>
              <p className="text-base font-medium leading-7 text-zinc-100">{project.oneLiner}</p>
              {market.problem ? (
                <p className="text-sm leading-7 text-zinc-400">{market.problem}</p>
              ) : null}
            </div>

            {/* WHO REACHES FOR IT & USE CASES (2-col grid) */}
            <div className="space-y-3">
              <h2 className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                WHO REACHES FOR IT &amp; WORKAROUND
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <EditorialFeatureCard
                  label="대상 사용자"
                  value={market.targetUser}
                  source={market.fieldSources?.targetUser}
                  sourceRevision={analysis.sourceRevision}
                />
                <EditorialFeatureCard
                  label="구매자 · 공유 대상"
                  value={market.buyer}
                  source={market.fieldSources?.buyer}
                  sourceRevision={analysis.sourceRevision}
                />
                <EditorialFeatureCard
                  label="현재 불편한 해결 방식 (대안)"
                  value={market.workaround}
                  source={market.fieldSources?.workaround}
                  sourceRevision={analysis.sourceRevision}
                />
                <EditorialFeatureCard
                  label="첫 유입 경로"
                  value={market.arrivalPath}
                  source={market.fieldSources?.arrivalPath}
                  sourceRevision={analysis.sourceRevision}
                />
              </div>
            </div>

            {/* OBSERVED SIGNALS */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                  OBSERVED SIGNALS (수집된 현실 신호)
                </h2>
                <span className="text-[11px] text-zinc-500">기록일 기준 자료</span>
              </div>
              {market.signals.length ? (
                <div className="space-y-2.5">
                  {market.signals.map((signal, index) => (
                    <div
                      key={`${signal.ref}-${index}`}
                      className="rounded-2xl border border-white/[0.06] bg-[#141418] p-4 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-white/[0.07] px-2.5 py-0.5 text-xs font-bold text-zinc-200">
                          {signal.ref || `Signal ${index + 1}`}
                        </span>
                        {signal.url ? (
                          <a
                            className="text-xs font-semibold text-white underline underline-offset-4"
                            href={signal.url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            원문 열기 ↗
                          </a>
                        ) : (
                          <span className="text-xs text-zinc-500">원문 링크 없음</span>
                        )}
                      </div>
                      <p className="mt-2 break-words text-xs leading-6 text-zinc-300">
                        {signal.note || '추가 설명이 기록되지 않았습니다.'}
                      </p>
                      <p className="mt-1 break-all text-[11px] text-zinc-500">
                        출처 {signal.source}
                        {signal.observedAt ? ` · 기록일 ${signal.observedAt}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-2xl border border-white/[0.06] bg-[#141418] p-4 text-xs leading-6 text-zinc-400">
                  연결된 수요 신호가 없습니다. 개발 전에 사용자에게 문제와 현재 대안을 직접 확인해 보세요.
                </p>
              )}
              {market.unresolvedSignalRefs.length ? (
                <p className="text-xs text-zinc-500">원문을 찾지 못한 참조: {market.unresolvedSignalRefs.join(', ')}</p>
              ) : null}
            </div>

            {/* SIMILAR RESOURCES / TAGS */}
            <div className="space-y-2.5">
              <h2 className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">TAGS &amp; STACK</h2>
              <div className="flex flex-wrap gap-2">
                {(project.tags || []).map((t) => (
                  <Link
                    key={t}
                    href="/"
                    className="rounded-full border border-white/10 bg-[#141418] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
                  >
                    #{t}
                  </Link>
                ))}
                {(project.stack || []).map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-400"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Metadata Card (icon-inspo Key-Value Box) */}
          <div className="space-y-5 lg:sticky lg:top-6">
            <div className="rounded-2xl border border-white/[0.07] bg-[#141418] p-5">
              <dl className="divide-y divide-white/[0.06] text-xs">
                <div className="flex items-center justify-between py-3 first:pt-0">
                  <dt className="font-bold uppercase tracking-wider text-zinc-500">PROJECT ID</dt>
                  <dd className="font-mono font-semibold text-zinc-200">{project.id}</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="font-bold uppercase tracking-wider text-zinc-500">STAGE</dt>
                  <dd className="font-semibold text-zinc-200">{project.status || 'prototype'}</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="font-bold uppercase tracking-wider text-zinc-500">CATEGORIES</dt>
                  <dd className="font-semibold text-zinc-200">
                    {(project.tags || []).slice(0, 2).join(', ') || 'General'}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="font-bold uppercase tracking-wider text-zinc-500">CREATED</dt>
                  <dd className="font-semibold text-zinc-200">{project.createdAt || '미기록'}</dd>
                </div>
                <div className="flex items-center justify-between py-3 last:pb-0">
                  <dt className="font-bold uppercase tracking-wider text-zinc-500">READINESS</dt>
                  <dd className="font-semibold text-zinc-200">{technical.label}</dd>
                </div>
              </dl>

              {/* Technical Readiness Checks */}
              <div className="mt-4 border-t border-white/[0.07] pt-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                  TECHNICAL CHECKS
                </div>
                <ul className="mt-2.5 space-y-2 text-xs">
                  {technical.checks.map((check) => (
                    <li key={check.label} className="flex items-start justify-between gap-2">
                      <span className="text-zinc-300">{check.label}</span>
                      <span className="shrink-0 font-semibold text-zinc-400">
                        {check.state === 'present' ? '✓ 자료 있음' : check.state === 'missing' ? '없음' : '미확인'}
                      </span>
                    </li>
                  ))}
                </ul>
                {technical.blockers.length ? (
                  <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
                    <div className="font-bold">확인 필요 항목</div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-zinc-300">
                      {technical.blockers.map((blocker, idx) => (
                        <li key={idx}>{blocker}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Unknowns / Assumptions Box */}
            <div className="rounded-2xl border border-white/[0.07] bg-[#141418] p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                아직 확신할 수 없는 부분 (UNKNOWNS)
              </h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-5 text-zinc-400">
                {[...market.assumptions, ...market.limitations].map((text, index) => (
                  <li key={index}>{text}</li>
                ))}
                {!market.assumptions.length && !market.limitations.length ? (
                  <li>사용자 반응과 실제 지불 의사는 실증 전입니다.</li>
                ) : null}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Commercial Pilot Brief Panel */}
        <CommercialPilotPanel brief={analysis.commercial} />

        {/* 6. Validation Plan & Agent Prompt Builder */}
        <section id="validation-plan" className="scroll-mt-20 border-t border-white/[0.07] pt-8" aria-labelledby="validation-plan-title">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                VALIDATION &amp; AGENT PROMPT
              </div>
              <h2 id="validation-plan-title" className="mt-1 text-xl font-black text-white">
                어디까지 확인하고 시작할까?
              </h2>
            </div>
            <span className="text-xs text-zinc-500" role="status">
              {saveState === 'saved'
                ? '이 프로젝트의 조건을 브라우저에 저장했어요'
                : saveState === 'unavailable'
                  ? '브라우저 저장을 사용할 수 없어 이 화면에서만 유지돼요'
                  : '실증 조건은 이 브라우저에만 저장됩니다'}
            </span>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-2">
            <div ref={formRef} className={panelClass}>
              <fieldset>
                <legend className="text-xs font-bold uppercase tracking-wider text-zinc-300">이번에 내릴 결정</legend>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {decisions.map((decision) => (
                    <label
                      key={decision.value}
                      className={`cursor-pointer rounded-xl border p-3 transition ${
                        options.decision === decision.value
                          ? 'border-white bg-white/[0.09] text-white'
                          : 'border-white/10 bg-[#0e0e11] text-zinc-400 hover:border-white/25'
                      }`}
                    >
                      <input
                        className="sr-only"
                        type="radio"
                        name={`decision-${project.id}`}
                        value={decision.value}
                        checked={options.decision === decision.value}
                        onChange={() => updateOptions({ decision: decision.value })}
                      />
                      <span className="block text-sm font-bold text-white">{decision.label}</span>
                      <span className="mt-1 hidden text-xs leading-5 text-zinc-400 sm:block">
                        {decision.description}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-5 space-y-4">
                <label className="block text-xs font-bold text-zinc-300">
                  먼저 만날 사용자
                  <input
                    className={fieldClass}
                    value={options.targetUser}
                    aria-invalid={requiresExperiment && (!options.targetUser.trim() || options.targetUser.length > 1600)}
                    onChange={(event) => updateOptions({ targetUser: event.target.value })}
                    maxLength={1000}
                    placeholder="어떤 상황의 누구에게 확인할까요?"
                  />
                </label>
                <label className="block text-xs font-bold text-zinc-300">
                  첫 실증에서 할 일
                  <textarea
                    className={fieldClass}
                    rows={3}
                    value={options.testPlan}
                    aria-invalid={requiresExperiment && (!options.testPlan.trim() || options.testPlan.length > 1600)}
                    onChange={(event) => updateOptions({ testPlan: event.target.value })}
                    maxLength={1600}
                    placeholder="보여줄 것, 요청할 행동, 관찰할 결과를 적어주세요."
                  />
                </label>
                <label className="block text-xs font-bold text-zinc-300">
                  계속할 조건
                  <textarea
                    className={fieldClass}
                    rows={2}
                    value={options.successCriterion}
                    aria-invalid={
                      requiresExperiment && (!options.successCriterion.trim() || options.successCriterion.length > 1600 || sameCriteria)
                    }
                    onChange={(event) => updateOptions({ successCriterion: event.target.value })}
                    maxLength={1000}
                    placeholder="어떤 결과가 나오면 다음 단계로 갈까요?"
                  />
                </label>
                <label className="block text-xs font-bold text-zinc-300">
                  중단·수정할 조건
                  <textarea
                    className={fieldClass}
                    rows={2}
                    value={options.stopCriterion}
                    aria-invalid={
                      requiresExperiment && (!options.stopCriterion.trim() || options.stopCriterion.length > 1600 || sameCriteria)
                    }
                    onChange={(event) => updateOptions({ stopCriterion: event.target.value })}
                    maxLength={1000}
                    placeholder="어떤 결과가 나오면 멈추거나 방향을 바꿀까요?"
                  />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-xs font-bold text-zinc-300">
                    기간 (일)
                    <input
                      className={fieldClass}
                      type="number"
                      min={1}
                      max={90}
                      step={1}
                      value={options.durationDays}
                      aria-invalid={
                        requiresExperiment &&
                        (!Number.isInteger(options.durationDays) || options.durationDays < 1 || options.durationDays > 90)
                      }
                      onChange={(event) => updateOptions({ durationDays: Number(event.target.value) })}
                    />
                  </label>
                  <label className="block text-xs font-bold text-zinc-300">
                    예산 상한
                    <input
                      className={fieldClass}
                      value={options.budget}
                      onChange={(event) => updateOptions({ budget: event.target.value })}
                      maxLength={200}
                      placeholder="예: 5만 원 이내"
                    />
                  </label>
                </div>
                <label className="block text-xs font-bold text-zinc-300">
                  직접 확인한 근거·결정 이유 <span className="font-normal text-zinc-500">(선택)</span>
                  <textarea
                    className={fieldClass}
                    rows={2}
                    value={options.decisionReason || ''}
                    onChange={(event) => updateOptions({ decisionReason: event.target.value })}
                    maxLength={2000}
                    placeholder="직접 들은 말, 본 행동, 이번 결정을 내린 이유를 남겨주세요."
                  />
                </label>
              </div>

              <button
                className="mt-4 text-xs font-semibold text-zinc-400 underline underline-offset-4 hover:text-white"
                type="button"
                onClick={() => {
                  setDraft({ projectId: project.id, options: defaults });
                  setCopyState('idle');
                  setDownloadState('idle');
                }}
              >
                {analysis.commercial ? '유료 실증안의 제안 조건으로 초기화' : '기획 자료의 제안 조건으로 초기화'}
              </button>
            </div>

            <section id="launch-prompt" className={`${panelClass} scroll-mt-20`} aria-labelledby="launch-prompt-title">
              <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">EXECUTION PROMPT</div>
              <h2 id="launch-prompt-title" className="mt-1 text-lg font-extrabold text-white">
                선택한 프로젝트를 실제 작업으로 연결
              </h2>
              <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="프롬프트 종류">
                {promptModes.map((choice) => (
                  <button
                    key={choice.value}
                    type="button"
                    aria-pressed={mode === choice.value}
                    onClick={() => {
                      setMode(choice.value);
                      setCopyState('idle');
                      setDownloadState('idle');
                    }}
                    className={`h-9 rounded-full px-4 text-xs font-bold transition ${
                      mode === choice.value
                        ? 'bg-white text-zinc-950'
                        : 'bg-white/[0.06] text-zinc-300 hover:bg-white/[0.12]'
                    }`}
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
              {errors.length ? (
                <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs" role="alert">
                  <h3 className="font-bold text-amber-300">프롬프트를 내보내기 전에 조건을 확인해 주세요</h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 leading-5 text-zinc-300">
                    {errors.map((error) => (
                      <li key={error}>{error}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="mt-2 font-bold text-white underline underline-offset-4"
                    onClick={() =>
                      formRef.current?.querySelector<HTMLInputElement | HTMLTextAreaElement>('[aria-invalid="true"]')?.focus()
                    }
                  >
                    수정할 조건으로 이동
                  </button>
                </div>
              ) : null}
              <label className="sr-only" htmlFor={`prompt-${project.id}`}>
                생성된 실행 프롬프트
              </label>
              <textarea
                id={`prompt-${project.id}`}
                ref={promptRef}
                readOnly
                value={prompt}
                className={`${fieldClass} mt-3 min-h-80 font-mono text-xs leading-6`}
                rows={15}
                spellCheck={false}
              />
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  className="inline-flex h-10 items-center justify-center rounded-full bg-white px-5 text-xs font-bold text-zinc-950 transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
                  type="button"
                  disabled={copyState === 'copying' || errors.length > 0}
                  onClick={copyPrompt}
                >
                  {copyState === 'copying' ? '복사 중…' : copyState === 'copied' ? '복사했어요 ✓' : '프롬프트 복사'}
                </button>
                <button
                  type="button"
                  disabled={errors.length > 0}
                  className={`${secondaryButton} disabled:cursor-not-allowed disabled:opacity-40`}
                  onClick={downloadPrompt}
                >
                  텍스트로 다운로드
                </button>
              </div>
              <p className="mt-2 min-h-5 text-xs leading-5 text-zinc-500" aria-live="polite">
                {copyState === 'copied'
                  ? '복사한 내용을 코딩 에이전트의 새 작업에 붙여넣으세요.'
                  : copyState === 'error'
                    ? '자동 복사를 사용할 수 없어요. 선택된 내용을 직접 복사하거나 텍스트로 다운로드하세요.'
                    : '프롬프트 생성·복사만으로 앱이 구현되거나 배포되지는 않습니다.'}
              </p>
              {downloadState !== 'idle' ? (
                <p className="mt-1 text-xs leading-5 text-zinc-500" role="status">
                  {downloadState === 'requested'
                    ? '파일 저장을 요청했어요. 시작되지 않으면 복사를 이용하세요.'
                    : '파일 저장을 요청할 수 없어요. 프롬프트 복사를 이용하세요.'}
                </p>
              ) : null}
            </section>
          </div>
        </section>

        {/* 7. Spec Notes Accordion Section (Preserves "Spec Notes" for test assertion) */}
        <section id="source-documents" className="scroll-mt-20 border-t border-white/[0.07] pt-8" aria-labelledby="source-documents-title">
          <h2 id="source-documents-title" className="text-lg font-extrabold text-white">
            기획 원문 · Spec Notes
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            분석의 바탕이 된 원본 자료입니다. 작성된 계획과 실제 검증 결과를 구분해서 읽어주세요.
          </p>
          {analysis.brief ? (
            <details className="mt-4 rounded-2xl border border-white/[0.07] bg-[#141418]">
              <summary className="cursor-pointer px-4 py-3 text-xs font-bold text-zinc-200">기록된 구현 브리프</summary>
              <p className="whitespace-pre-wrap break-words border-t border-white/[0.07] p-4 text-xs leading-6 text-zinc-300">
                {analysis.brief}
              </p>
            </details>
          ) : null}
          <div className="mt-3 space-y-2.5">
            {analysis.documents.map((document, index) => (
              <details
                key={`${document.sourcePath}-${index}`}
                className="rounded-2xl border border-white/[0.07] bg-[#141418]"
              >
                <summary className="cursor-pointer px-4 py-3 text-xs font-bold text-zinc-200">
                  {document.name}
                  {document.substantive === false ? (
                    <span className="ml-2 text-xs font-normal text-zinc-500">미작성 템플릿</span>
                  ) : null}
                </summary>
                <p className="break-all border-t border-white/[0.07] px-4 pt-3 text-[11px] text-zinc-500">
                  {document.sourcePath}
                </p>
                <pre className="whitespace-pre-wrap break-words p-4 text-xs leading-6 text-zinc-300">
                  {document.body}
                </pre>
              </details>
            ))}
            {!analysis.documents.length ? (
              <p className="rounded-2xl bg-[#141418] p-4 text-xs text-zinc-400">
                읽을 수 있는 기획 원문이 없습니다. 실증 조건을 작성하면서 자료부터 보완하세요.
              </p>
            ) : null}
          </div>
        </section>

        {/* 8. Related & Alternatives 3-Col Row (DesignBookmark icon-inspo bottom section) */}
        {relatedItems.length > 0 ? (
          <section className="border-t border-white/[0.07] pt-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-bold text-white">Alternatives &amp; related (비슷한 아이디어)</h2>
              <Link href="/" className="text-xs font-medium text-zinc-400 hover:text-white">
                See all →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {relatedItems.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/p/${encodeURIComponent(rel.id)}`}
                  className="group block hover:no-underline"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#151519] transition group-hover:border-white/20">
                    {rel.previewImage ? (
                      <ProjectThumbnail item={rel} />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-white/[0.06] via-[#151519] to-[#0f0f13] p-4">
                        <span className="w-fit rounded-full bg-white/[0.08] px-2 py-0.5 text-[10px] font-semibold text-zinc-300">
                          {(rel.tags || [])[0] || 'idea'}
                        </span>
                        <div className="line-clamp-2 text-sm font-bold text-white">{rel.title}</div>
                        <span className="font-mono text-[10px] text-zinc-500">{rel.id}</span>
                      </div>
                    )}
                  </div>
                  <h3 className="mt-2.5 truncate text-xs font-semibold text-zinc-100 group-hover:text-white">
                    {rel.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-zinc-400">{rel.oneLiner}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {/* 9. Prev / Next Pill Footer Navigation */}
        <footer className="flex items-center justify-between border-t border-white/[0.07] pt-6">
          {prevItem ? (
            <Link
              href={`/p/${encodeURIComponent(prevItem.id)}`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-[#141418] px-5 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.08] hover:text-white"
            >
              <span>← Previous</span>
              <span className="hidden max-w-[180px] truncate text-zinc-400 sm:inline">· {prevItem.title}</span>
            </Link>
          ) : (
            <span />
          )}

          {nextItem ? (
            <Link
              href={`/p/${encodeURIComponent(nextItem.id)}`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-[#141418] px-5 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.08] hover:text-white"
            >
              <span className="hidden max-w-[180px] truncate text-zinc-400 sm:inline">{nextItem.title} ·</span>
              <span>Next →</span>
            </Link>
          ) : (
            <span />
          )}
        </footer>
      </main>
    </div>
  );
}
