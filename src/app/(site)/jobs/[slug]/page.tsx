import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import ApplyForm from "./apply-form";

export default async function JobDetail(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const job = await prisma.job.findUnique({ where: { slug } });
  if (!job || job.status !== "PUBLISHED") return notFound();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="mx-auto max-w-4xl px-4 py-12">
        {/* Back Button */}
        <div className="mb-8">
          <Link href="/jobs" className="inline-flex items-center text-foreground/70 hover:text-accent transition-colors">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to jobs
          </Link>
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-8 border-b border-border">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-foreground mb-2">{job.title}</h1>
                <div className="text-xl text-accent font-semibold mb-2">{job.companyName}</div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-foreground/60">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {job.locationType}
                    {(job.city || job.country) && ` · ${job.city}${job.country ? `, ${job.country}` : ''}`}
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {new Date(job.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
              
              {/* Job Tags */}
              <div className="flex flex-wrap gap-2">
                {job.employmentType && (
                  <div className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-md">
                    {job.employmentType.replace('_', ' ').toLowerCase()}
                  </div>
                )}
                {job.seniority && (
                  <div className="px-3 py-1 bg-muted text-foreground/70 text-sm font-medium rounded-md">
                    {job.seniority.replace('_', ' ').toLowerCase()}
                  </div>
                )}
                {job.aiDomain && (
                  <div className="px-3 py-1 bg-accent/20 text-accent text-sm font-medium rounded-md">
                    {job.aiDomain}
                  </div>
                )}
              </div>
            </div>

            {/* Salary Info */}
            {(job.salaryMin || job.salaryMax) && (
              <div className="bg-muted/50 rounded-lg p-4 mb-6">
                <div className="flex items-center text-foreground">
                  <svg className="w-5 h-5 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                  <span className="font-semibold">
                    {job.salaryMin && job.salaryMax 
                      ? `${job.salaryCurrency || '€'}${job.salaryMin.toLocaleString()} - ${job.salaryCurrency || '€'}${job.salaryMax.toLocaleString()}`
                      : job.salaryMin 
                      ? `From ${job.salaryCurrency || '€'}${job.salaryMin.toLocaleString()}`
                      : `Up to ${job.salaryCurrency || '€'}${job.salaryMax?.toLocaleString()}`
                    }
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-8">
            <article 
              className="prose prose-slate max-w-none prose-headings:text-foreground prose-p:text-foreground/80 prose-strong:text-foreground prose-ul:text-foreground/80 prose-ol:text-foreground/80 prose-li:text-foreground/80 prose-a:text-accent hover:prose-a:text-accent/80" 
              dangerouslySetInnerHTML={{ __html: job.description }} 
            />

            {/* Apply Section */}
            <section className="mt-12 pt-8 border-t border-border">
              <div className="bg-gradient-to-r from-accent/5 to-accent/10 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                  <svg className="w-6 h-6 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Apply for this position
                </h2>
                <ApplyForm slug={job.slug} />
              </div>
            </section>
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: job.title,
            hiringOrganization: { "@type": "Organization", name: job.companyName, sameAs: job.companyWebsite || undefined },
            employmentType: job.employmentType,
            jobLocationType: job.locationType === "REMOTE" ? "TELECOMMUTE" : undefined,
            jobLocation: job.city || job.country ? [{
              "@type": "Place",
              address: {
                "@type": "PostalAddress",
                addressLocality: job.city || undefined,
                addressCountry: job.country || undefined,
              },
            }] : undefined,
            description: job.description,
            datePosted: job.publishedAt || job.createdAt,
            validThrough: job.expiresAt || undefined,
            directApply: true,
          }),
        }}
      />
    </div>
  );
}


