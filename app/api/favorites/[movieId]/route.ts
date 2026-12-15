import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export async function DELETE( _request: Request, context: { params: Promise<{ movieId: string }> } ) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json(
      { error: "Please log in to update favorites." },
      { status: 401 }
    );
  }

  const { movieId } = await context.params;
  const tmdbMovieId = Number(movieId);
  if (!Number.isInteger(tmdbMovieId) || tmdbMovieId <= 0) {
    return NextResponse.json({ error: "Invalid movie ID." }, { status: 400 });
  }

  await prisma.favorite.deleteMany({
    where: {
      userId: session.userId,
      tmdbMovieId,
    },
  });

  return NextResponse.json({ ok: true });
}
