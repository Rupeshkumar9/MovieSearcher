import { Suspense } from "react";
import { Users } from "lucide-react";
import { getPopularPeople, searchPeople } from "@/services/tmdb.service";
import { ActorCard } from "@/components/actors/ActorCard";
import { ActorSearchBar } from "@/components/actors/ActorSearchBar";
import { PaginationBar } from "@/components/movies/PaginationBar";
import { ActorsPageSkeleton } from "@/components/ui/Skeletons";

export const metadata = {
  title: "Actors & Crew — MovieSearch",
};

interface ActorsPageProps {
  searchParams: Promise<{ query?: string; page?: string }>;
}

async function ActorsContent({ searchParams }: ActorsPageProps) {
  const sp = await searchParams;
  const query = sp.query?.trim() ?? "";
  const page = Math.max(1, Number(sp.page ?? "1") || 1);

  const data = query
    ? await searchPeople(query, page)
    : await getPopularPeople(page);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            {query ? `Actors matching "${query}"` : "Popular Actors & Crew"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            {data.total_results.toLocaleString()} people · Page {data.page} of{" "}
            {Math.min(data.total_pages, 500)}
          </p>
        </div>

        <ActorSearchBar initialQuery={query} />
      </div>

      {data.results.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-surface px-6 py-16 text-center">
          <Users className="mb-3 h-10 w-10 text-muted opacity-60" />
          <h2 className="text-lg font-semibold text-foreground">
            No Actors Found
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted">
            Try searching for another actor, director, or cast member.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {data.results.map((person) => (
            <ActorCard key={person.id} person={person} />
          ))}
        </div>
      )}

      <PaginationBar
        currentPage={data.page}
        totalPages={data.total_pages}
        basePath="/actors"
        searchParams={{ query: query || undefined }}
      />
    </div>
  );
}

export default function ActorsPage({ searchParams }: ActorsPageProps) {
  return (
    <Suspense fallback={<ActorsPageSkeleton />}>
      <ActorsContent searchParams={searchParams} />
    </Suspense>
  );
}
