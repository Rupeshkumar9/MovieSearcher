import { NextResponse } from "next/server";
import { TmdbApiError } from "@/services/tmdb-client";
import { getMovieGenres } from "@/services/tmdb.service";

export async function GET() {
  try {
    const genres = await getMovieGenres();
    return NextResponse.json({ genres });
  } catch (error) {
    if (error instanceof TmdbApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json(
      { error: "Unable to load genres." },
      { status: 500 }
    );
  }
}
