'use client';

import { useRef, useState } from 'react';
import type { PrototypeIndexItem } from '@/lib/index';

export function ProjectThumbnail({ item }: { item: PrototypeIndexItem }) {
  const [preview, setPreview] = useState(false);
  const [playing, setPlaying] = useState(false);

  function stop() {
    setPreview(false);
    setPlaying(false);
  }

  const image = (
    <img
      alt={`${item.title} preview`}
      src={item.previewImage}
      className={`h-full w-full object-cover object-top ${item.previewVideo ? '' : 'transition-transform duration-500 group-hover:scale-[1.03]'}`}
      loading="lazy"
    />
  );
  if (!item.previewVideo) return image;

  return (
    <span
      className="relative block h-full w-full"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setPreview(true);
        }
      }}
      onPointerLeave={stop}
      onPointerCancel={stop}
    >
      {image}
      {preview && (
        <video
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${playing ? 'opacity-100' : 'opacity-0'}`}
          src={item.previewVideo}
          autoPlay
          muted
          playsInline
          onPlaying={() => setPlaying(true)}
          onEnded={stop}
          onError={stop}
        />
      )}
    </span>
  );
}

export function ProjectFilm({ src, poster, title }: { src: string; poster: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<'poster' | 'loading' | 'playing' | 'error'>('poster');

  function play() {
    if (!video.current) return;
    if (state === 'error') video.current.load();
    setState('loading');
    video.current.play().then(() => video.current?.focus()).catch(() => setState('error'));
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/[0.08] bg-black">
      <video
        ref={video}
        className="block h-full w-full object-cover"
        aria-label={`${title} 15초 소개 영상`}
        poster={poster}
        src={src}
        controls={state === 'playing'}
        preload="none"
        playsInline
        onPlaying={() => setState('playing')}
        onError={() => setState('error')}
      />
      {state !== 'playing' && (
        <button
          type="button"
          className="group absolute inset-0 flex items-end pb-[3%] pl-[5%] focus-visible:-outline-offset-4 sm:pb-[5%]"
          disabled={state === 'loading'}
          onClick={play}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-zinc-950/90 px-3 py-1.5 text-xs font-bold text-white transition-colors group-hover:bg-black sm:px-5 sm:py-3 sm:text-sm">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 fill-current">
              <path d="M4 2.8a.8.8 0 0 1 1.2-.7l8.2 5.2a.8.8 0 0 1 0 1.4l-8.2 5.2a.8.8 0 0 1-1.2-.7z" />
            </svg>
            {state === 'loading' ? '영상 불러오는 중…' : state === 'error' ? '영상 다시 시도' : '15초 소개 영상 보기'}
          </span>
        </button>
      )}
    </div>
  );
}
