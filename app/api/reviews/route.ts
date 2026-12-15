import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { reviewCreateSchema } from "@/lib/validators";

export async function GET(request: NextRequest) {
  const movieIdParam = request.nextUrl.searchParams.get("movieId");
  const tmdbMovieId = Number(movieIdParam);
  if (!Number.isInteger(tmdbMovieId) || tmdbMovieId <= 0) {
    return NextResponse.json({ error: "Invalid movie ID." }, { status: 400 });
  }

  const reviews = await prisma.review.findMany({
    where: { tmdbMovieId },
    include: {
      user: {
        select: { id: true, name: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ reviews });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json(
      { error: "Please log in to submit a review." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const parsed = reviewCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid review input." },
        { status: 400 }
      );
    }

    const { tmdbMovieId, rating, title, body: reviewBody } = parsed.data;
    const review = await prisma.review.create({
      data: {
        userId: session.userId,
        tmdbMovieId,
        rating,
        title,
        body: reviewBody,
      },
      include: {
        user: {
          select: { id: true, name: true },
        },
      },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save review." },
      { status: 500 }
    );
  }
}
