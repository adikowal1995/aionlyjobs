import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  const formData = await req.formData();
  const obj = Object.fromEntries(formData.entries());
  const parsed = schema.safeParse(obj);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const { email } = parsed.data;
  const token = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  await prisma.newsletterSubscriber.upsert({
    where: { email },
    update: { token, status: "PENDING" },
    create: { email, token, status: "PENDING" },
  });

  // TODO: send confirmation email with link `${process.env.APP_URL}/newsletter/confirm?token=${token}`
  // For MVP, just return OK.

  return NextResponse.json({ ok: true });
}


