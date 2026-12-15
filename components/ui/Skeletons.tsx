function SkeletonBlock({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-surface-elevated ${className}`}
    />
  );
}

export function MovieCardSkeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <SkeletonBlock className="aspect-[2/3] w-full border border-border-subtle" />
      <SkeletonBlock className="h-4 w-4/5 rounded-md" />
      <SkeletonBlock className="h-3 w-1/3 rounded-md" />
    </div>
  );
}

export function MovieCarouselSkeleton() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <SkeletonBlock className="h-6 w-40 rounded-lg" />
        <SkeletonBlock className="h-4 w-16 rounded-md" />
      </div>
      <div className="flex gap-4 overflow-hidden pb-2">
        {Array.from({ length: 6 }).map((_, idx) => (
          <MovieCardSkeleton
            key={idx}
            className="w-[152px] shrink-0 sm:w-[168px]"
          />
        ))}
      </div>
    </section>
  );
}

export function HomePageSkeleton() {
  return (
    <div className="pb-6">
      {/* Hero Skeleton */}
      <div className="border-b border-border-subtle bg-surface/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <SkeletonBlock className="h-10 w-72 rounded-xl sm:h-14 sm:w-96" />
          <SkeletonBlock className="mt-4 h-5 w-full max-w-md rounded-lg" />
          <SkeletonBlock className="mt-8 h-14 w-full max-w-2xl rounded-2xl" />
        </div>
      </div>

      {/* Main Full-Width Content + 1x8 Genre Row */}
      <div className="mx-auto mt-8 max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <SkeletonBlock className="h-6 w-24 rounded-lg" />
            <SkeletonBlock className="h-4 w-20 rounded-md" />
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonBlock key={i} className="h-10 w-full" />
            ))}
          </div>
        </div>
        <MovieCarouselSkeleton />
        <MovieCarouselSkeleton />
        <MovieCarouselSkeleton />
      </div>
    </div>
  );
}

export function MovieGridSkeleton({ count = 15 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
      {Array.from({ length: count }).map((_, idx) => (
        <MovieCardSkeleton key={idx} />
      ))}
    </div>
  );
}

export function MovieGridPageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <div className="space-y-2">
          <SkeletonBlock className="h-8 w-56 rounded-lg" />
          <SkeletonBlock className="h-4 w-72 rounded-md" />
        </div>
        <SkeletonBlock className="h-4 w-24 rounded-md" />
      </div>
      <MovieGridSkeleton count={15} />
    </div>
  );
}

export function MovieDetailsSkeleton() {
  return (
    <div className="pb-12">
      <section className="border-b border-border-subtle bg-surface/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row lg:px-8">
          <SkeletonBlock className="mx-auto aspect-[2/3] w-56 shrink-0 rounded-2xl md:mx-0 md:w-68" />
          <div className="flex flex-1 flex-col justify-center space-y-4">
            <SkeletonBlock className="h-6 w-32 rounded-full" />
            <SkeletonBlock className="h-10 w-3/4 rounded-xl" />
            <SkeletonBlock className="h-4 w-1/2 rounded-md" />
            <div className="flex flex-wrap gap-2">
              <SkeletonBlock className="h-7 w-20 rounded-full" />
              <SkeletonBlock className="h-7 w-24 rounded-full" />
              <SkeletonBlock className="h-7 w-20 rounded-full" />
            </div>
            <SkeletonBlock className="h-20 w-full max-w-2xl rounded-xl" />
            <div className="flex flex-wrap gap-3 pt-2">
              <SkeletonBlock className="h-11 w-36 rounded-xl" />
              <SkeletonBlock className="h-11 w-40 rounded-xl" />
              <SkeletonBlock className="h-11 w-40 rounded-xl" />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <SkeletonBlock className="h-7 w-32 rounded-lg" />
          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="w-36 shrink-0 space-y-2">
                <SkeletonBlock className="aspect-[3/4] w-full rounded-xl" />
                <SkeletonBlock className="h-3.5 w-4/5 rounded-md" />
                <SkeletonBlock className="h-3 w-3/5 rounded-md" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <SkeletonBlock className="h-7 w-40 rounded-lg" />
          <SkeletonBlock className="h-28 w-full rounded-2xl" />
          <SkeletonBlock className="h-28 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function GenresPageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-2">
        <SkeletonBlock className="h-8 w-52 rounded-lg" />
        <SkeletonBlock className="h-4 w-72 rounded-md" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {Array.from({ length: 18 }).map((_, i) => (
          <SkeletonBlock key={i} className="h-18 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

export function WatchlistSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 space-y-2">
        <SkeletonBlock className="h-8 w-44 rounded-lg" />
        <SkeletonBlock className="h-4 w-64 rounded-md" />
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonBlock key={i} className="h-9 w-28 rounded-xl" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex gap-4 rounded-2xl border border-border-subtle bg-surface p-3"
          >
            <SkeletonBlock className="h-32 w-22 shrink-0 rounded-xl" />
            <div className="flex flex-1 flex-col justify-between py-1">
              <div className="space-y-2">
                <SkeletonBlock className="h-4 w-3/4 rounded-md" />
                <SkeletonBlock className="h-3 w-1/3 rounded-md" />
              </div>
              <SkeletonBlock className="h-8 w-full rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AuthFormSkeleton() {
  return (
    <div className="mx-auto my-12 w-full max-w-md rounded-2xl border border-border-subtle bg-surface p-8">
      <div className="mb-6 flex flex-col items-center space-y-2">
        <SkeletonBlock className="h-12 w-12 rounded-xl" />
        <SkeletonBlock className="h-7 w-44 rounded-lg" />
        <SkeletonBlock className="h-4 w-64 rounded-md" />
      </div>
      <div className="space-y-4">
        <SkeletonBlock className="h-11 w-full" />
        <SkeletonBlock className="h-11 w-full" />
        <SkeletonBlock className="h-11 w-full" />
      </div>
    </div>
  );
}

export function ActorsPageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <SkeletonBlock className="h-8 w-52 rounded-lg" />
          <SkeletonBlock className="h-4 w-72 rounded-md" />
        </div>
        <SkeletonBlock className="h-12 w-full max-w-xl rounded-2xl" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col gap-2 rounded-2xl border border-border-subtle bg-surface p-2"
          >
            <SkeletonBlock className="aspect-[3/4] w-full rounded-xl" />
            <SkeletonBlock className="h-4 w-3/4 rounded-md" />
            <SkeletonBlock className="h-3 w-full rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PersonDetailsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 rounded-2xl border border-border-subtle bg-surface p-6 md:flex-row">
        <SkeletonBlock className="mx-auto aspect-[3/4] w-56 shrink-0 rounded-2xl md:mx-0 md:w-64" />
        <div className="flex-1 space-y-4">
          <SkeletonBlock className="h-6 w-24 rounded-full" />
          <SkeletonBlock className="h-10 w-64 rounded-xl" />
          <SkeletonBlock className="h-4 w-72 rounded-md" />
          <SkeletonBlock className="h-28 w-full rounded-xl" />
        </div>
      </div>
      <MovieCarouselSkeleton />
      <MovieCarouselSkeleton />
    </div>
  );
}

export function ProfilePageSkeleton() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center gap-6 rounded-2xl border border-border-subtle bg-surface p-6 sm:flex-row sm:p-8">
        <SkeletonBlock className="h-24 w-24 shrink-0 rounded-full" />
        <div className="w-full flex-1 space-y-3">
          <SkeletonBlock className="h-8 w-48 rounded-lg" />
          <SkeletonBlock className="h-4 w-36 rounded-md" />
          <div className="flex gap-3 pt-2">
            <SkeletonBlock className="h-9 w-28 rounded-xl" />
            <SkeletonBlock className="h-9 w-28 rounded-xl" />
            <SkeletonBlock className="h-9 w-28 rounded-xl" />
          </div>
        </div>
      </div>
      <div className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-6">
        <SkeletonBlock className="h-6 w-36 rounded-lg" />
        <SkeletonBlock className="h-11 w-full rounded-xl" />
        <SkeletonBlock className="h-10 w-36 rounded-xl" />
      </div>
      <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-6">
        <SkeletonBlock className="h-6 w-40 rounded-lg" />
        <SkeletonBlock className="h-4 w-3/4 rounded-md" />
        <SkeletonBlock className="h-10 w-40 rounded-xl" />
      </div>
    </div>
  );
}
