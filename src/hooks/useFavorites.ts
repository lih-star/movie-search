import { useSyncExternalStore } from "react";
import { z } from "zod";

const FavoriteSchema = z.object({
  id: z.number(),
  title: z.string(),
  poster_path: z.string().nullable(),
  overview: z.string(),
  release_date: z.string().optional(),
  vote_average: z.number(),
});

export type FavoriteMovie = z.infer<typeof FavoriteSchema>;

const KEY = "favorites";
const listeners = new Set<() => void>();

function read(): FavoriteMovie[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? z.array(FavoriteSchema).parse(JSON.parse(raw)) : [];
  } catch {
    return []; 
  }
}

let cache = read();

function write(next: FavoriteMovie[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);

  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = read();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, () => cache);

  const isFavorite = (id: number) => favorites.some((m) => m.id === id);

  const toggle = (movie: FavoriteMovie) => {
    if (isFavorite(movie.id)) {
      write(cache.filter((m) => m.id !== movie.id));
    } else {
      write([movie, ...cache]); 
    }
  };

  return { favorites, isFavorite, toggle };
}