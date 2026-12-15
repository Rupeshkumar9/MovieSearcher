import { NextRequest, NextResponse } from "next/server";
import { TmdbApiError } from "@/services/tmdb-client";
import { getPopularPeople, searchPeople } from "@/services/tmdb.service";

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const query = sp.get("query")?.trim() ?? "";
    const page = Math.max(1, Number(sp.get("page") ?? "1") || 1);
    const data = query
      ? await searchPeople(query, page)
      : await getPopularPeople(page);
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof TmdbApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json(
      { error: "Unable to load actors." },
      { status: 500 }
    );
  }
}
