import Link from "next/link";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight text-lg">AI Jobs Marketplace</Link>
          <nav className="flex items-center gap-6 text-sm text-[color:var(--muted)]">
            <Link href="/jobs" className="hover:text-[color:var(--foreground)]">Jobs</Link>
            <Link href="/submit" className="hover:text-[color:var(--foreground)]">Post a job</Link>
            <Link href="/newsletter" className="hover:text-[color:var(--foreground)]">Newsletter</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200 text-sm text-[color:var(--muted)] bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-8">© {new Date().getFullYear()} AI Jobs Marketplace</div>
      </footer>
    </div>
  );
}


