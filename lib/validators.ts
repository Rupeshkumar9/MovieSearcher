import { z } from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(60, "Name must be at most 60 characters."),
  email: z.string().trim().email("Please enter a valid email address.").toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password is too long."),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").toLowerCase(),
  password: z.string().min(1, "Password is required."),
});

export const updateProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(60, "Name must be at most 60 characters."),
});

export const movieListItemSchema = z.object({
  tmdbMovieId: z.number().int().positive(),
  title: z.string().trim().min(1).max(300),
  posterPath: z.string().nullable().optional(),
  releaseYear: z.string().max(10).nullable().optional(),
  voteAverage: z.number().min(0).max(10).nullable().optional(),
});

export const watchlistCreateSchema = movieListItemSchema.extend({
  status: z.enum(["plan_to_watch", "watching", "completed"]).default("plan_to_watch"),
});

export const watchlistUpdateSchema = z.object({
  status: z.enum(["plan_to_watch", "watching", "completed"]),
});

export const reviewCreateSchema = z.object({
  tmdbMovieId: z.number().int().positive(),
  rating: z.number().int().min(1).max(10),
  title: z.string().trim().min(2, "Title must be at least 2 characters.").max(120),
  body: z.string().trim().min(10, "Review must be at least 10 characters.").max(2000),
});
