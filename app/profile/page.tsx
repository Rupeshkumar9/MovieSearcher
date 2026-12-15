import { Suspense } from "react";
import { getCurrentUser } from "@/services/user.service";
import { prisma } from "@/lib/prisma";
import { AuthGateCard } from "@/components/auth/AuthGateCard";
import { ProfileClient } from "@/components/auth/ProfileClient";
import { ProfilePageSkeleton } from "@/components/ui/Skeletons";

export const metadata = {
  title: "My Profile — MovieSearch",
};

async function ProfileContent() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <AuthGateCard
        title="Please Log In to View Your Profile"
        description="Sign in to view your account details, edit your display name, or manage your account."
        nextPath="/profile"
      />
    );
  }

  const profileData = await prisma.user.findUnique({
    where: { id: user.id },
    select: {
      name: true,
      email: true,
      createdAt: true,
      _count: {
        select: {
          favorites: true,
          watchlist: true,
          reviews: true,
        },
      },
    },
  });

  if (!profileData) {
    return (
      <AuthGateCard
        title="Please Log In to View Your Profile"
        description="Sign in to view your account details, edit your display name, or manage your account."
        nextPath="/profile"
      />
    );
  }

  return (
    <ProfileClient
      initialName={profileData.name}
      email={profileData.email}
      createdAt={profileData.createdAt.toISOString()}
      favoritesCount={profileData._count.favorites}
      watchlistCount={profileData._count.watchlist}
      reviewsCount={profileData._count.reviews}
    />
  );
}

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Suspense fallback={<ProfilePageSkeleton />}>
        <ProfileContent />
      </Suspense>
    </div>
  );
}
