import { NextResponse } from "next/server";
import { TmdbApiError } from "@/services/tmdb-client";
import { getMovieDetails } from "@/services/tmdb.service";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const movieId = Number(id);
    if (!Number.isInteger(movieId) || movieId <= 0) {
      return NextResponse.json({ error: "Invalid movie ID." }, { status: 400 });
    }
    const data = await getMovieDetails(movieId);
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof TmdbApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json(
      { error: "Unable to load movie details." },
      { status: 500 }
    );
  }
}
