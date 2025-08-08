import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  cover: z.string().optional().nullable(),
  slug: z.string().min(1),
});

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("resume");
  const obj = Object.fromEntries([...formData.entries()].filter(([k]) => k !== "resume"));
  const parsed = schema.safeParse(obj);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const { name, email, cover, slug } = parsed.data;

  const job = await prisma.job.findUnique({ where: { slug } });
  if (!job || job.status !== "PUBLISHED") return NextResponse.json({ error: "Job not found" }, { status: 404 });

  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });

  const attachments: { filename: string; content: Buffer }[] = [];
  if (file && typeof file !== "string") {
    const blob = file as File;
    const arrayBuffer = await blob.arrayBuffer();
    const fileName = (blob as unknown as { name?: string }).name || "resume";
    attachments.push({ filename: fileName, content: Buffer.from(arrayBuffer) });
  }

  const subject = `Application for ${job.title} at ${job.companyName}`;
  const text = `Applicant: ${name}\nEmail: ${email}\n\nCover:\n${cover || "(none)"}\n\nJob: ${job.title} (${process.env.APP_URL}/jobs/${job.slug})`;

  // Send to employer and cc applicant and bcc admin
  await transport.sendMail({
    from: process.env.EMAIL_FROM,
    to: job.applicationEmail,
    cc: email,
    bcc: process.env.EMAIL_FROM,
    subject,
    text,
    attachments,
  });

  // Increment apply count
  await prisma.job.update({ where: { id: job.id }, data: { applies: { increment: 1 } } });

  return NextResponse.json({ ok: true });
}


