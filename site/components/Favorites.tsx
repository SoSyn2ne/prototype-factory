'use client';

import { useEffect, useState } from 'react';
import { createFavorites, FAVORITES_KEY } from '@/lib/favorites';
import initialIds from '@/lib/video-favorites.json';

const favorites = createFavorites(() => window.localStorage, initialIds);

export function useFavorites() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    const refresh = () => setIds(favorites.read());
    function onStorage(event: StorageEvent) {
      if (event.key === FAVORITES_KEY || event.key === null) refresh();
    }
    refresh();
    window.addEventListener('storage', onStorage);
    window.addEventListener('pageshow', refresh);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pageshow', refresh);
    };
  }, []);

  return { ids, toggle: (id: string) => setIds(favorites.toggle(id)), temporary: favorites.temporary };
}

export function FavoriteButton({
  title,
  active,
  onClick,
  overlay = false,
}: {
  title: string;
  active: boolean;
  onClick: () => void;
  overlay?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={`${title} 즐겨찾기`}
      aria-pressed={active}
      title={active ? '즐겨찾기에서 삭제' : '즐겨찾기에 추가'}
      onClick={onClick}
      className={`flex shrink-0 items-center justify-center rounded-full border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
        overlay ? 'absolute right-3 top-3 z-10 h-10 w-10 bg-black/70 backdrop-blur-md' : 'h-11 w-11 bg-white/[0.05]'
      } ${active ? 'border-amber-400/50 text-amber-300' : 'border-white/15 text-white hover:border-white/50'}`}
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      >
        <path d="M12 2.5 15 9l7 .9-5.1 4.9 1.3 7-6.2-3.4-6.2 3.4 1.3-7L2 9.9 9 9Z" />
      </svg>
    </button>
  );
}
