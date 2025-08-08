import { prisma } from "@/lib/prisma";
import Link from "next/link";

type SearchParams = Record<string, string | string[] | undefined>;

export default async function JobsPage(props: { searchParams: Promise<SearchParams> }) {
  const searchParams = await props.searchParams;
  const q = (typeof searchParams?.q === "string" ? searchParams.q : "").trim();
  const where: { [key: string]: unknown } = { status: "PUBLISHED" };
  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { companyName: { contains: q, mode: "insensitive" } },
    ];
  }

  const jobs = await prisma.job.findMany({
    where,
    orderBy: { publishedAt: "desc" },
    take: 50,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">AI Job Opportunities</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Discover exciting career opportunities in artificial intelligence and machine learning
          </p>
        </div>

        {/* Search */}
        <form className="mb-12">
          <div className="relative max-w-2xl mx-auto">
            <input
              name="q"
              defaultValue={q}
              placeholder="Search AI roles, companies, skills..."
              className="w-full rounded-xl bg-card border border-border px-6 py-4 text-lg placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent shadow-sm transition-all"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/40">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </form>

        {/* Jobs Grid */}
        {jobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <Link key={job.id} href={`/jobs/${job.slug}`} className="group">
                <div className="bg-card rounded-xl border border-border p-6 shadow-sm hover:shadow-md hover:border-accent/20 transition-all duration-200 h-full">
                  <div className="flex justify-between items-start mb-3">
                    <div className="text-sm font-medium text-accent">{job.companyName}</div>
                    <div className="text-xs bg-muted text-foreground/70 px-2 py-1 rounded-md">
                      {job.locationType.toLowerCase()}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-2">
                    {job.title}
                  </h3>
                  <div className="text-sm text-foreground/60 mb-4">
                    {(job.city || job.country) ? `${job.city}${job.country ? `, ${job.country}` : ''}` : 'Location not specified'}
                  </div>
                  {job.aiDomain && (
                    <div className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-md inline-block mb-2">
                      {job.aiDomain}
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <div className="text-xs text-foreground/50">
                      {new Date(job.createdAt).toLocaleDateString()}
                    </div>
                    <div className="text-accent font-medium text-sm group-hover:translate-x-1 transition-transform">
                      Apply →
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-card rounded-xl border border-border p-8 max-w-md mx-auto">
              <div className="text-foreground/40 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No jobs found</h3>
              <p className="text-foreground/60 mb-4">
                {q ? `No results for "${q}". Try different keywords.` : 'No AI jobs are currently posted.'}
              </p>
              {q && (
                <Link href="/jobs" className="text-accent hover:text-accent/80 font-medium">
                  View all jobs
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


