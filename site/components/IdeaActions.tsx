'use client';

import { useRef, useState } from 'react';
import { FavoriteButton, useFavorites } from './Favorites';

export function IdeaActions({ id, title, demo }: { id: string; title: string; demo: string }) {
  const favorites = useFavorites();
  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {demo && <a href={demo} className="exhibit-button main-action">
          {id === '2026-10-27-p001' ? '도구 바로 열기' : '데모 바로 열기'} <span aria-hidden="true">↗</span>
        </a>}
        <a href="#build" className={`exhibit-button ${demo ? '' : 'main-action'}`} onClick={() => {
          const details = document.querySelector<HTMLDetailsElement>('#build details');
          if (details) details.open = true;
        }}>AI 제작 프롬프트</a>
        <FavoriteButton title={title} active={favorites.ids.includes(id)} onClick={() => favorites.toggle(id)} />
      </div>
      {favorites.temporary && <small role="status">즐겨찾기는 이 탭에서만 유지돼요.</small>}
    </>
  );
}

export function IdeaPrompt({ text }: { text: string }) {
  const pane = useRef<HTMLDetailsElement>(null);
  const body = useRef<HTMLParagraphElement>(null);
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
      setTimeout(() => setStatus('idle'), 2400);
    } catch {
      if (pane.current) pane.current.open = true;
      if (body.current) window.getSelection()?.selectAllChildren(body.current);
      setStatus('manual');
    }
  }
  return (
    <section id="build" className="exhibit-prompt" aria-label="AI 제작 프롬프트">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">AI로 직접 만들기</h2>
          <p className="mt-1.5 text-sm text-zinc-400">프롬프트를 복사해 원하는 AI에 붙여 넣으세요.</p>
        </div>
        <button onClick={copy} type="button" className="exhibit-button copy-action">
          <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="7" y="6" width="10" height="12" rx="2" /><path d="M4 14H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v1" />
          </svg>
          {status === 'copied' ? '복사했어요' : '프롬프트 복사'}
        </button>
      </div>
      <span role="status" className="sr-only">{status === 'copied' ? '프롬프트를 복사했어요.' : ''}</span>
      {status === 'manual' && <p role="status" className="mt-3 text-sm">자동 복사가 차단됐어요. 아래 선택된 내용을 직접 복사해 주세요.</p>}
      <details ref={pane} className="mt-4">
        <summary className="w-fit cursor-pointer text-sm font-semibold text-zinc-300 hover:text-white">프롬프트 전문 보기</summary>
        <p ref={body} className="mt-4 max-w-3xl whitespace-pre-wrap text-[15px] leading-7 text-zinc-200">{text}</p>
      </details>
    </section>
  );
}
