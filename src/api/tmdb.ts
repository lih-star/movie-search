import { MovieListSchema,
         MovieDetailSchema, 
        MovieCreditsSchema,
        MovieVideosSchema,
        type CastMember,
        type Video
}       from "../types/movie";

const BASE = "https://api.themoviedb.org/3";

export class TmdbError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request(
  path: string,
  params: Record<string, string> = {},
  signal?: AbortSignal,
): Promise<unknown> {
  const query = new URLSearchParams({ language: "ko-KR", ...params });
  const res = await fetch(`${BASE}${path}?${query}`, {
    headers: { Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}` },
    signal,
  });
  if (!res.ok) throw new TmdbError(res.status, `TMDB 요청 실패: ${res.status}`);
  return res.json();
}

export async function getPopular(page = 1, signal?: AbortSignal) {
  const data = await request("/movie/popular", { page: String(page) }, signal);
  return MovieListSchema.parse(data);
}

export async function searchMovies(query: string, page = 1, signal?: AbortSignal) {
  const data = await request(
    "/search/movie",
    { query, page: String(page) },
    signal,
  );
  return MovieListSchema.parse(data);
}

export const getMovie = async (id: string) =>
  MovieDetailSchema.parse(await request(`/movie/${id}`));

export async function getMovieCredits(
  movieId: number,
  signal?: AbortSignal,
): Promise<CastMember[]> {
  const data = await request(`/movie/${movieId}/credits`, {}, signal);
  return MovieCreditsSchema.parse(data).cast;
}

export async function getMovieVideos(
  movieId: number,
  signal?: AbortSignal,
): Promise<Video[]> {
  const data = await request(
    `/movie/${movieId}/videos`,
    { include_video_language: "ko,en" },
    signal,
  );
  return MovieVideosSchema.parse(data).results;
}
