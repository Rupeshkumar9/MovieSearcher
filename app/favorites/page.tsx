import { Suspense } from "react";
import { MovieGridSkeleton } from "@/components/ui/Skeletons";
import { getCurrentUser } from "@/services/user.service";
import { prisma } from "@/lib/prisma";
import { AuthGateCard } from "@/components/auth/AuthGateCard";
import { FavoritesListClient } from "@/components/lists/FavoritesListClient";

export const metadata = { title: "My Favorites — MovieSearch" };

async function FavoritesContent() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <AuthGateCard
        title="Please Log In to View Favorites"
        description="Sign in to access your saved favorite movies and sync them across sessions."
        nextPath="/favorites"
      />
    );
  }

  const favorites = await prisma.favorite.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      tmdbMovieId: true,
      title: true,
      posterPath: true,
      releaseYear: true,
      voteAverage: true,
    },
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          My Favorites
        </h1>
        <p className="mt-1 text-sm text-muted">
          Movies saved by {user.name} ({favorites.length})
        </p>
      </div>
      <FavoritesListClient initialItems={favorites} />
    </div>
  );
}

export default function FavoritesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Suspense fallback={<MovieGridSkeleton count={10} />}>
        <FavoritesContent />
      </Suspense>
    </div>
  );
}
