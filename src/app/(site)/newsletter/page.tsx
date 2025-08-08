"use client";
import { useState } from "react";
import Link from "next/link";

export default function NewsletterPage() {
  const [sent, setSent] = useState(false);
  async function onSubmit(formData: FormData) {
    const res = await fetch("/api/newsletter/subscribe", { method: "POST", body: formData });
    if (res.ok) setSent(true);
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">Stay Updated</h1>
            <p className="text-lg text-foreground/70 mb-2">Get the latest AI job opportunities delivered to your inbox</p>
            <p className="text-sm text-foreground/60">GDPR-compliant • Double opt-in • Unsubscribe anytime</p>
          </div>

          {/* Content */}
          <div className="p-8 pt-0">
            {sent ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Check your email!</h2>
                <p className="text-foreground/70 mb-2">We&apos;ve sent you a confirmation email.</p>
                <p className="text-sm text-foreground/60">Click the link in the email to confirm your subscription and start receiving AI job updates.</p>
              </div>
            ) : (
              <>
                {/* Benefits */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                      <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Curated Opportunities</h3>
                      <p className="text-sm text-foreground/60">Hand-picked AI and ML jobs from top companies</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                      <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Weekly Digest</h3>
                      <p className="text-sm text-foreground/60">Get updates every week, no spam</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                      <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Privacy First</h3>
                      <p className="text-sm text-foreground/60">GDPR compliant with full data control</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                      <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.343 12.343l1.414 1.414m4.95-4.95l1.414 1.414m-7.071 0l1.414-1.414M12 6V4M7.05 7.05L5.636 5.636m0 12.728L7.05 16.95M12 18v2m4.95-1.05l1.414 1.414" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Early Access</h3>
                      <p className="text-sm text-foreground/60">Be the first to see new job postings</p>
                    </div>
                  </div>
                </div>

                {/* Subscription Form */}
                <form action={onSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Email address</label>
                    <input 
                      name="email" 
                      type="email" 
                      placeholder="you@company.com" 
                      required 
                      className="w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" 
                    />
                  </div>
                  
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="flex items-start">
                      <svg className="w-5 h-5 text-foreground/60 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div className="text-sm text-foreground/70">
                        <p className="font-medium mb-1">Double opt-in required</p>
                        <p>You&apos;ll receive a confirmation email to verify your subscription. We respect your privacy and follow GDPR guidelines.</p>
                      </div>
                    </div>
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full inline-flex items-center justify-center rounded-lg bg-accent text-white px-6 py-4 font-semibold text-lg hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 transition-all"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Subscribe to AI Job Updates
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Back to Jobs */}
        <div className="text-center mt-8">
          <Link 
            href="/jobs" 
            className="inline-flex items-center text-foreground/70 hover:text-accent transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Browse current job openings
          </Link>
        </div>
      </div>
    </div>
  );
}


