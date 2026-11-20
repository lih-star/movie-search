import { Link } from "react-router-dom";
import { useFavorites } from "../../hooks/useFavorites"
import MovieCard from "../../components/movieCard/movieCards";
import styles from "../App.module.css";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <main className={styles.container}>
      <Link to="/">← 홈으로</Link>
      <h1>즐겨찾기</h1>

      {favorites.length === 0 ? (
        <p>아직 즐겨찾기한 영화가 없어요. 마음에 드는 영화의 ♡를 눌러보세요.</p>
      ) : (
        <div className={styles.movieGrid}>
          {favorites.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      )}
    </main>
  );
}