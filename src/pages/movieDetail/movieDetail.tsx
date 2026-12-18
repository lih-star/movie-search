import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMovie, TmdbError } from "../../api/tmdb";
import FavoriteButton from "../../components/favoriteButton/favoriteButton";
import type { MovieDetail as MovieDetailType } from "../../types/movie";
import styles from "./movieDetail.module.css";
import Cast from "../../components/cast/cast";
import Trailer from "../../components/trailer/trailer";
import NotFound from "../notFound/notFound";

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<MovieDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    setNotFound(false);

    getMovie(id)
      .then(setMovie)
      .catch((e) => {
        if (e instanceof TmdbError && e.status === 404) setNotFound(true); 
        else setError(e.message);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className={styles.message}>불러오는 중...</p>;
  if (notFound) return <NotFound message="영화를 찾을 수 없어요." />;
  if (error) return <p className={styles.message}>오류: {error}</p>;
  if (!movie) return null;

  return (
    <main className={styles.container}>
      <Link to="/" className={styles.back}>← 목록으로</Link>

      <div className={styles.content}>
        {movie.poster_path ? (
          <img
            className={styles.poster}
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        ) : (
          <div className={styles.noPoster}>이미지 없음</div>
        )}

        <div className={styles.info}>
          <div className={styles.titleRow}>
            <h1>{movie.title}</h1>
            <FavoriteButton movie={movie} />
          </div>
          {movie.tagline && <p className={styles.tagline}>{movie.tagline}</p>}

          <p className={styles.meta}>
            {movie.release_date} · {movie.runtime ?? "-"}분 · ⭐{" "}
            {movie.vote_average.toFixed(1)}
          </p>

          <ul className={styles.genres}>
            {movie.genres.map((g) => (
              <li key={g.id}>{g.name}</li>
            ))}
          </ul>

          <h2>줄거리</h2>
          <p>{movie.overview || "줄거리 정보가 없습니다."}</p>
        </div>
      </div>
      <Cast movieId={movie.id} />
      <Trailer movieId={movie.id} />
    </main>
  );
}