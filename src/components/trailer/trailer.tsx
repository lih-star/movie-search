import { useState, useEffect } from "react";
import { getMovieVideos } from "../../api/tmdb";
import type { Video } from "../../types/movie";
import styles from "./trailer.module.css";

export default function Trailer({ movieId }: { movieId: number }) {
  const [videos, setVideos] = useState<Video[]>([]);

      useEffect(() => {
          const controller = new AbortController();
          getMovieVideos(movieId, controller.signal)
            .then(setVideos)
            .catch((err) => {
              if (err.name !== "AbortError") console.error(err);
            });
          return () => controller.abort();
      }, [movieId]);

  const youtube = videos.filter((v) => v.site === "YouTube");

  const trailer =
      youtube.find((v) => v.type === "Trailer" && v.official) ??
      youtube.find((v) => v.type === "Trailer") ??
      youtube.find((v) => v.type === "Teaser") ??
      youtube[0];

  if (!trailer) return null;

  return (
      <section className={styles.section}>
        <h2>트레일러</h2>
        <iframe className={styles.player}
          src={`https://www.youtube.com/embed/${trailer.key}`}
          title={trailer.name}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </section>
  );
}  