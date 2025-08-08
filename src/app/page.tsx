import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-dvh relative overflow-hidden">
      <section className="mx-auto max-w-6xl px-4 pt-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs text-amber-700">AI Only Jobs</span>
            <h1 className="mt-4 text-5xl md:text-6xl font-semibold leading-tight">
              Your premier destination for <span className="text-[color:var(--accent)]">AI careers</span>
            </h1>
            <p className="mt-4 text-lg text-[color:var(--muted)] max-w-prose">
              Discover the best AI and machine learning opportunities. Connect with top companies hiring AI talent worldwide.
            </p>
            <div className="mt-8 flex gap-3">
              <Link href="/jobs" className="btn-primary">Browse jobs</Link>
              <Link href="/submit" className="btn-outline">Post a job</Link>
            </div>
          </div>
          <div className="card p-6 bg-gradient-to-br from-amber-50 to-white">
            <div className="text-sm text-[color:var(--muted)] mb-2">Popular searches</div>
            <div className="flex flex-wrap gap-2">
              {[
                "Machine Learning Engineer",
                "Data Scientist",
                "MLOps",
                "Research Scientist",
                "Prompt Engineer",
              ].map((t) => (
                <Link key={t} href={`/jobs?q=${encodeURIComponent(t)}`} className="rounded-full border border-white/15 px-3 py-1 text-sm hover:border-white/40">
                  {t}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
