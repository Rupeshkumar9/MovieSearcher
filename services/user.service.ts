import "server-only";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  favoriteMovieIds: number[];
  watchlistMap: Record<number, "plan_to_watch" | "watching" | "completed">;
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const session = await getSession();
  if (!session.userId) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      name: true,
      email: true,
      favorites: {
        select: { tmdbMovieId: true },
      },
      watchlist: {
        select: { tmdbMovieId: true, status: true },
      },
    },
  });

  if (!user) {
    return null;
  }

  const watchlistMap: Record<number, "plan_to_watch" | "watching" | "completed"> =
    {};
  for (const item of user.watchlist) {
    if (
      item.status === "plan_to_watch" ||
      item.status === "watching" ||
      item.status === "completed"
    ) {
      watchlistMap[item.tmdbMovieId] = item.status;
    }
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    favoriteMovieIds: user.favorites.map((f) => f.tmdbMovieId),
    watchlistMap,
  };
}
