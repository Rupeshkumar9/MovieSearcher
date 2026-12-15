import { NextResponse } from "next/server";
import { TmdbApiError } from "@/services/tmdb-client";
import { getPersonDetails } from "@/services/tmdb.service";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const personId = Number(id);
    if (!Number.isInteger(personId) || personId <= 0) {
      return NextResponse.json({ error: "Invalid person ID." }, { status: 400 });
    }
    const data = await getPersonDetails(personId);
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof TmdbApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json(
      { error: "Unable to load actor details." },
      { status: 500 }
    );
  }
}
