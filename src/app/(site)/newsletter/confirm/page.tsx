import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function ConfirmNewsletter(props: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await props.searchParams;
  if (!token) return notFound();
  const sub = await prisma.newsletterSubscriber.findUnique({ where: { token } });
  if (!sub) return notFound();
  if (sub.status !== "CONFIRMED") {
    await prisma.newsletterSubscriber.update({
      where: { id: sub.id },
      data: { status: "CONFIRMED", confirmedAt: new Date(), consentAt: new Date() },
    });
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="p-8 text-center">
            {/* Success Icon */}
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            {/* Content */}
            <h1 className="text-3xl font-bold text-foreground mb-4">Subscription Confirmed!</h1>
            <p className="text-lg text-foreground/70 mb-6">
              Welcome to our AI jobs newsletter! Your email has been successfully confirmed.
            </p>

            {/* What's Next */}
            <div className="bg-muted/50 rounded-xl p-6 mb-8">
              <h2 className="text-lg font-semibold text-foreground mb-4">What happens next?</h2>
              <div className="space-y-3 text-left">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-accent mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-medium text-foreground">Weekly Updates</p>
                    <p className="text-sm text-foreground/60">Receive curated AI job opportunities every week</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-accent mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <div>
                    <p className="font-medium text-foreground">Early Access</p>
                    <p className="text-sm text-foreground/60">Be among the first to see new job postings</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-accent mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <div>
                    <p className="font-medium text-foreground">Privacy Protected</p>
                    <p className="text-sm text-foreground/60">Your data is safe and GDPR compliant</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/jobs" 
                className="inline-flex items-center justify-center rounded-lg bg-accent text-white px-6 py-3 font-semibold hover:bg-accent/90 transition-all"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Browse Current Jobs
              </Link>
              
              <Link 
                href="/" 
                className="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-6 py-3 font-semibold hover:bg-muted transition-all"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Back to Home
              </Link>
            </div>

            {/* Footer Note */}
            <p className="text-sm text-foreground/60 mt-8">
              You can unsubscribe at any time by clicking the link in our emails.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


