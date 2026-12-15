import { NextRequest, NextResponse } from "next/server";
import { TmdbApiError } from "@/services/tmdb-client";
import { getTrendingMovies } from "@/services/tmdb.service";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const windowParam = searchParams.get("window") === "week" ? "week" : "day";
    const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
    const data = await getTrendingMovies(windowParam, page);
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof TmdbApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json(
      { error: "Unable to load trending movies." },
      { status: 500 }
    );
  }
}
