import { NextRequest, NextResponse } from "next/server";
import { TmdbApiError } from "@/services/tmdb-client";
import { searchMovies } from "@/services/tmdb.service";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const query = searchParams.get("query") ?? "";
    const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
    const data = await searchMovies(query, page);
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof TmdbApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json(
      { error: "Unable to search movies." },
      { status: 500 }
    );
  }
}
