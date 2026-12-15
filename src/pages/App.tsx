import { Link, useNavigate } from "react-router-dom";
import { getPopular } from "../api/tmdb";
import MovieCard from "../components/movieCard/movieCards";
import SearchBar from "../components/searchBar/searchBar";
import InfiniteSentinel from "../components/infiniteSentinel/infiniteSentinel";
import { useInfiniteMovies } from "../hooks/useInfiniteMovies";
import MovieCardSkeleton from "../components/movieCardSkeleton/movieCardSkeleton";
import styles from "./App.module.css";

function App() {
  const navigate = useNavigate();
  const { movies, loading, error, hasMore, loadMore, retry } =
    useInfiniteMovies((page, signal) => getPopular(page, signal), "popular");
    
  return (
    <main className={styles.container}>
      <div className={styles.headerContainer}>
        <h1>인기 영화</h1>
        <Link to="/favorites" className={styles.favoritesLink}>
          즐겨찾기
        </Link>
      </div>
      <SearchBar
        onSearch={(q) => q && navigate(`/search?q=${encodeURIComponent(q)}`)}
      />

      <div className={styles.movieGrid}>
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}

        {loading &&
          movies.length === 0 &&
          Array.from({ length: 20 }, (_, i) => <MovieCardSkeleton key={i} />)}
      </div>
      {error && (
        <p>
          오류: {error} <button onClick={retry}>다시 시도</button>
        </p>
      )}
      {!hasMore && movies.length > 0 && <p>마지막 영화까지 모두 봤어요.</p>}

      <InfiniteSentinel
        onVisible={loadMore}
        disabled={loading || !!error || !hasMore}
      />
    </main>
  );
}

export default App;