import { Suspense } from "react";
import { WatchlistSkeleton } from "@/components/ui/Skeletons";
import { getCurrentUser } from "@/services/user.service";
import { prisma } from "@/lib/prisma";
import { AuthGateCard } from "@/components/auth/AuthGateCard";
import {
  WatchlistClient,
  type WatchlistRecord,
} from "@/components/lists/WatchlistClient";
import type { WatchlistStatus } from "@/components/providers/UserProvider";

export const metadata = {
  title: "My Watchlist — MovieSearch",
};

async function WatchlistContent() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <AuthGateCard
        title="Please Log In to View Your Watchlist"
        description="Sign in to track movies you plan to watch, are currently watching, or have completed."
        nextPath="/watchlist"
      />
    );
  }

  const rawItems = await prisma.watchlistItem.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      tmdbMovieId: true,
      title: true,
      posterPath: true,
      releaseYear: true,
      voteAverage: true,
      status: true,
    },
  });

  const items: WatchlistRecord[] = rawItems.map((item) => ({
    ...item,
    status: (item.status === "watching" || item.status === "completed"
      ? item.status
      : "plan_to_watch") as WatchlistStatus,
  }));

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          My Watchlist
        </h1>
        <p className="mt-1 text-sm text-muted">
          Track what you want to watch next ({items.length})
        </p>
      </div>
      <WatchlistClient initialItems={items} />
    </div>
  );
}

export default function WatchlistPage() {
  return (
    <Suspense fallback={<WatchlistSkeleton />}>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <WatchlistContent />
      </div>
    </Suspense>
  );
}
