import { useFavorites, type FavoriteMovie } from "../../hooks/useFavorites";
import styles from "./fovoriteButton.module.css"

export default function FavoriteButton({ movie }: { movie: FavoriteMovie }) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(movie.id);

  return (
    <button
      type="button"
      className={`${styles.button} ${active ? styles.active : ""}`}
      aria-pressed={active}
      aria-label={active ? "즐겨찾기 해제" : "즐겨찾기 추가"}
      onClick={(e) => {
        e.preventDefault(); 
        e.stopPropagation();
        toggle({
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
          release_date: movie.release_date,
          vote_average: movie.vote_average,
          overview: movie.overview,
        });
      }}
    >
      {active ? "♥" : "♡"}
    </button>
  );
}