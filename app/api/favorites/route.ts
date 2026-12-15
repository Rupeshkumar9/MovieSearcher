import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { movieListItemSchema } from "@/lib/validators";

export async function GET() {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json(
      { error: "Please log in to view your favorites." },
      { status: 401 }
    );
  }

  const items = await prisma.favorite.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json(
      { error: "Please log in to save favorites." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const parsed = movieListItemSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid movie payload." },
        { status: 400 }
      );
    }

    const { tmdbMovieId, title, posterPath, releaseYear, voteAverage } =
      parsed.data;

    const item = await prisma.favorite.upsert({
      where: {
        userId_tmdbMovieId: {
          userId: session.userId,
          tmdbMovieId,
        },
      },
      update: {
        title,
        posterPath: posterPath ?? null,
        releaseYear: releaseYear ?? null,
        voteAverage: voteAverage ?? null,
      },
      create: {
        userId: session.userId,
        tmdbMovieId,
        title,
        posterPath: posterPath ?? null,
        releaseYear: releaseYear ?? null,
        voteAverage: voteAverage ?? null,
      },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save favorite." },
      { status: 500 }
    );
  }
}
