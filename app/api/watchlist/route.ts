import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { watchlistCreateSchema } from "@/lib/validators";

export async function GET() {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json(
      { error: "Please log in to view your watchlist." },
      { status: 401 }
    );
  }

  const items = await prisma.watchlistItem.findMany({
    where: { userId: session.userId },
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json(
      { error: "Please log in to add movies to your watchlist." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const parsed = watchlistCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid watchlist payload." },
        { status: 400 }
      );
    }

    const { tmdbMovieId, title, posterPath, releaseYear, voteAverage, status } = parsed.data;

    const item = await prisma.watchlistItem.upsert({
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
        status,
      },
      create: {
        userId: session.userId,
        tmdbMovieId,
        title,
        posterPath: posterPath ?? null,
        releaseYear: releaseYear ?? null,
        voteAverage: voteAverage ?? null,
        status,
      },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save watchlist item." },
      { status: 500 }
    );
  }
}
