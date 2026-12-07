import { useEffect, useState } from "react";
import { getMovieCredits } from "../../api/tmdb";
import type { CastMember } from "../../types/movie";
import styles from "./Cast.module.css";

export default function Cast({ movieId }: { movieId: number }) {
  const [cast, setCast] = useState<CastMember[]>([]);

useEffect(() => {
  const controller = new AbortController();
  getMovieCredits(movieId, controller.signal)
    .then(setCast)
    .catch((err) => {
      if (err.name !== "AbortError") console.error(err);
    });
  return () => controller.abort();
}, [movieId]);

  if (cast.length === 0) return null; 

  return (
    <section>
      <h2 className={styles.title}>출연진</h2>
      <ul className={styles.list}>
        {cast.slice(0, 15).map((m) => (
          <li key={m.id} className={styles.item}>
            {m.profile_path ? (
              <img
                className={styles.photo}
                src={`https://image.tmdb.org/t/p/w185${m.profile_path}`}
                alt={m.name}
                loading="lazy"
              />
            ) : (
              <div className={`${styles.photo} ${styles.photoEmpty}`}>
                No Image
              </div>
            )}
            <p className={styles.name}>{m.name}</p>
            <p className={styles.character}>{m.character}</p>
          </li>
        ))}
      </ul>
    </section>
);
}