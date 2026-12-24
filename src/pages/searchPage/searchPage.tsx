import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { searchMovies } from "../../api/tmdb";
import MovieCard from "../../components/movieCard/movieCards";
import SearchBar from "../../components/searchBar/searchBar";
import MovieCardSkeleton from "../../components/movieCardSkeleton/movieCardSkeleton";
import styles from "../App.module.css";
import { useInfiniteMovies } from "../../hooks/useInfiniteMovies";
import InfiniteSentinel from "../../components/infiniteSentinel/infiniteSentinel";

export default function SearchPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";

  const { movies, loading, error, hasMore, loadMore, retry } =
  useInfiniteMovies(
    (page, signal) => searchMovies(q, page, signal),
    `search:${q}`,
  );

  const handleSearch = (next: string) => {
    if (!next) navigate("/");
    else setSearchParams({ q: next });
  };

  return (
    <main className={styles.container}>
      <Link to="/" className={styles.back}>← 목록으로</Link>
      <h1>"{q}" 검색 결과</h1>
      <SearchBar key={q} defaultValue={q} onSearch={handleSearch} />

      {error && <p>오류: {error}</p>}
      <div className={styles.movieGrid}>
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}

        {loading &&
          movies.length === 0 &&
          Array.from({ length: 8 }, (_, i) => <MovieCardSkeleton key={i} />)}
      </div>
      {!loading && !error && movies.length === 0 && (
        <p>검색 결과가 없습니다.</p>
      )}

      <InfiniteSentinel onVisible={loadMore} disabled={loading || !!error || !hasMore} />
    </main>
  );
}