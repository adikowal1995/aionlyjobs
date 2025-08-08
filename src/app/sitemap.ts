import { prisma } from "@/lib/prisma";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.APP_URL || "http://localhost:3000";
  const jobs = await prisma.job.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } });
  const jobUrls = jobs.map((j) => ({ url: `${base}/jobs/${j.slug}`, lastModified: j.updatedAt }));
  return [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/jobs`, lastModified: new Date() },
    ...jobUrls,
  ];
}


