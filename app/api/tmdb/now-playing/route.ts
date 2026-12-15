import { NextRequest, NextResponse } from "next/server";
import { TmdbApiError } from "@/services/tmdb-client";
import { getNowPlayingMovies } from "@/services/tmdb.service";

export async function GET(request: NextRequest) {
  try {
    const page = Math.max(
      1,
      Number(request.nextUrl.searchParams.get("page") ?? "1") || 1
    );
    const data = await getNowPlayingMovies(page);
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof TmdbApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json(
      { error: "Unable to load now playing movies." },
      { status: 500 }
    );
  }
}
