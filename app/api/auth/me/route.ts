import { NextResponse } from "next/server";
import { getCurrentUser } from "@/services/user.service";

export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json({ user });
}
