import { useCallback, useEffect, useRef, useState } from "react";
import type { Movie, MovieList } from "../types/movie";

const TMDB_MAX_PAGE = 500;

type FetchPage = (page: number, signal: AbortSignal) => Promise<MovieList>;

export function useInfiniteMovies(fetchPage: FetchPage, key: string) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const fetchRef = useRef(fetchPage);
  useEffect(() => {
    fetchRef.current = fetchPage;
  });

  const [prevKey, setPrevKey] = useState(key);
  if (prevKey !== key) {
    setPrevKey(key);
    setMovies([]);
    setPage(1);
    setTotalPages(1);
    setError(null);
  }

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchRef
      .current(page, controller.signal)
      .then((data) => {
        setMovies((prev) => {
          const base = page === 1 ? [] : prev;
          const map = new Map(base.map((m) => [m.id, m]));
          data.results.forEach((m) => map.set(m.id, m));
          return [...map.values()];
        });
        setTotalPages(Math.min(data.total_pages, TMDB_MAX_PAGE));
      })
      .catch((e) => {
        if (e.name === "AbortError") return;
        setError(e.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [key, page, attempt]);

  const hasMore = page < totalPages;

  const loadMore = useCallback(() => {
    setPage((p) => p + 1);
  }, []);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  return { movies, loading, error, hasMore, loadMore, retry };
}