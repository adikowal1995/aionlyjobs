import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  title: z.string().min(3),
  companyName: z.string().min(2),
  applicationEmail: z.string().email(),
  description: z.string().min(20),
  city: z.string().optional().nullable(),
  country: z.string().optional().nullable(),
  locationType: z.enum(["REMOTE", "HYBRID", "ONSITE"]).default("REMOTE"),
});

export async function POST(req: Request) {
  const formData = await req.formData();
  const obj = Object.fromEntries(formData.entries());
  const parsed = schema.safeParse(obj);
  if (!parsed.success) {
    const flat = parsed.error.flatten();
    const messages = [
      ...Object.values(flat.fieldErrors).flat().filter(Boolean) as string[],
      ...(flat.formErrors || []),
    ];
    return NextResponse.json({ error: { messages } }, { status: 400 });
  }

  const { title, companyName, applicationEmail, description, city, country, locationType } = parsed.data;

  const slugBase = `${title}-${companyName}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  let slug = slugBase;
  let i = 1;
  while (await prisma.job.findUnique({ where: { slug } })) {
    slug = `${slugBase}-${i++}`;
  }

  const created = await prisma.job.create({
    data: {
      title,
      companyName,
      applicationEmail,
      description,
      city: city || null,
      country: country || null,
      locationType: locationType as unknown as "REMOTE" | "HYBRID" | "ONSITE",
      employmentType: "FULL_TIME",
      status: "PENDING",
      slug,
    },
  });

  return NextResponse.json({ ok: true, slug: created.slug });
}


