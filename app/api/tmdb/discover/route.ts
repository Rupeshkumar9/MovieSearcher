import { NextRequest, NextResponse } from "next/server";
import { TmdbApiError } from "@/services/tmdb-client";
import { discoverMovies } from "@/services/tmdb.service";

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const data = await discoverMovies({
      query: sp.get("query") ?? undefined,
      genre: sp.get("genre") ?? undefined,
      yearMin: sp.get("yearMin") ? Number(sp.get("yearMin")) : undefined,
      yearMax: sp.get("yearMax") ? Number(sp.get("yearMax")) : undefined,
      ratingMin: sp.get("ratingMin") ? Number(sp.get("ratingMin")) : undefined,
      language: sp.get("language") ?? undefined,
      sortBy: sp.get("sortBy") ?? undefined,
      page: sp.get("page") ? Number(sp.get("page")) : 1,
    });
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof TmdbApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json(
      { error: "Unable to discover movies." },
      { status: 500 }
    );
  }
}
