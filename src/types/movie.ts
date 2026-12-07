import { z } from "zod";

export const MovieSchema = z.object({
  id: z.number(),
  title: z.string(),
  poster_path: z.string().nullable(),
  overview: z.string(),
  vote_average: z.number(),
  release_date: z.string().optional(),
});

export const MovieListSchema = z.object({
  page: z.number(),
  total_pages: z.number(),
  results: z.array(MovieSchema),
});

export const MovieDetailSchema = z.object({
  id: z.number(),
  title: z.string(),
  tagline: z.string().nullable().optional(),
  overview: z.string(),
  poster_path: z.string().nullable(),
  backdrop_path: z.string().nullable(),
  release_date: z.string(),
  runtime: z.number().nullable(),
  vote_average: z.number(),
  genres: z.array(z.object({ id: z.number(), name: z.string() })),
});

export const CastMemberSchema = z.object({
  id: z.number(),
  name: z.string(),
  character: z.string(),
  order: z.number(),
  profile_path: z.string().nullable(),
});

export const MovieCreditsSchema = z.object({
  id: z.number(),
  cast: z.array(CastMemberSchema),
});

export type Movie = z.infer<typeof MovieSchema>;
export type MovieDetail = z.infer<typeof MovieDetailSchema>;
export type MovieList = z.infer<typeof MovieListSchema>;
export type CastMember = z.infer<typeof CastMemberSchema>;
export type MovieCreditsResponse = z.infer<typeof MovieCreditsSchema>;
