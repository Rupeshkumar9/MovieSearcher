import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { watchlistUpdateSchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ movieId: string }> }
) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json(
      { error: "Please log in to update your watchlist." },
      { status: 401 }
    );
  }

  const { movieId } = await context.params;
  const tmdbMovieId = Number(movieId);
  if (!Number.isInteger(tmdbMovieId) || tmdbMovieId <= 0) {
    return NextResponse.json({ error: "Invalid movie ID." }, { status: 400 });
  }

  const body = await request.json();
  const parsed = watchlistUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid watchlist status." },
      { status: 400 }
    );
  }

  const result = await prisma.watchlistItem.updateMany({
    where: {
      userId: session.userId,
      tmdbMovieId,
    },
    data: {
      status: parsed.data.status,
    },
  });

  if (result.count === 0) {
    return NextResponse.json(
      { error: "Watchlist item not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, status: parsed.data.status });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ movieId: string }> }
) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json(
      { error: "Please log in to update your watchlist." },
      { status: 401 }
    );
  }

  const { movieId } = await context.params;
  const tmdbMovieId = Number(movieId);
  if (!Number.isInteger(tmdbMovieId) || tmdbMovieId <= 0) {
    return NextResponse.json({ error: "Invalid movie ID." }, { status: 400 });
  }

  await prisma.watchlistItem.deleteMany({
    where: {
      userId: session.userId,
      tmdbMovieId,
    },
  });

  return NextResponse.json({ ok: true });
}
