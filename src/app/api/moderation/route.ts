import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const formData = await req.formData();
  const action = String(formData.get("action") || "");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  if (action === "approve") {
    await prisma.job.update({
      where: { id },
      data: { status: "PUBLISHED", publishedAt: new Date(), expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) },
    });
  } else if (action === "reject") {
    await prisma.job.update({ where: { id }, data: { status: "REJECTED" } });
  } else {
    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  }

  return NextResponse.redirect(new URL("/moderation", req.url));
}


