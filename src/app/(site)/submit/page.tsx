"use client";
import { useState } from "react";

export default function SubmitJobPage() {
  const [submitted, setSubmitted] = useState<{ slug: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/submit-job", {
      method: "POST",
      body: formData,
    });
    setLoading(false);
    if (res.ok) {
      const data = await res.json();
      setSubmitted({ slug: data.slug });
    } else {
      try {
        const body = await res.json();
        const msg = (body?.error?.messages as string[] | undefined)?.join("\n");
        setError(msg || "Please check required fields (title, company, valid email) and ensure description is at least 20 characters.");
        // Optionally log detailed error for debugging
        console.warn("Submit error", body);
      } catch {
        setError("Submission failed. Please try again.");
      }
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <div className="mx-auto max-w-2xl px-4 py-16">
          <div className="bg-card rounded-2xl border border-border shadow-sm p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">Thank you!</h1>
            <p className="text-lg text-foreground/70 mb-2">Your job posting has been submitted successfully.</p>
            <p className="text-foreground/60 mb-8">We&apos;ll review it and notify you by email once it&apos;s approved and live.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                className="inline-flex items-center justify-center rounded-lg bg-accent text-white px-6 py-3 font-semibold hover:bg-accent/90 transition-all" 
                href="/moderation"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                View moderation
              </a>
              <a 
                className="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-6 py-3 font-semibold hover:bg-muted transition-all" 
                href={`/jobs/${submitted.slug}`}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Preview job
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="mx-auto max-w-3xl px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Post an AI Job</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Share your AI opportunity with talented professionals. All listings are manually reviewed to ensure quality.
          </p>
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="p-8">
            {error && (
              <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-red-700 font-medium">Please fix the following errors:</p>
                </div>
                <p className="text-red-600 text-sm mt-1 whitespace-pre-line">{error}</p>
              </div>
            )}

            <form action={onSubmit} className="space-y-8">
              {/* Basic Information */}
              <section>
                <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Basic Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Job title *</label>
                    <input 
                      name="title" 
                      required 
                      className="w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" 
                      placeholder="e.g. Senior Machine Learning Engineer"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Company name *</label>
                    <input 
                      name="companyName" 
                      required 
                      className="w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" 
                      placeholder="Your company name"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-semibold text-foreground mb-2">Application email *</label>
                  <input 
                    name="applicationEmail" 
                    type="email" 
                    required 
                    className="w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" 
                    placeholder="applications@company.com"
                  />
                  <p className="text-xs text-foreground/60 mt-1">Candidates will apply directly to this email address</p>
                </div>
              </section>

              {/* Location & Work Type */}
              <section>
                <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Location & Work Type
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Location type</label>
                    <select 
                      name="locationType" 
                      className="w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    >
                      <option value="REMOTE">Remote</option>
                      <option value="HYBRID">Hybrid</option>
                      <option value="ONSITE">On-site</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">City</label>
                    <input 
                      name="city" 
                      className="w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" 
                      placeholder="e.g. London"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Country</label>
                    <input 
                      name="country" 
                      className="w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" 
                      placeholder="e.g. United Kingdom"
                    />
                  </div>
                </div>
              </section>

              {/* Job Description */}
              <section>
                <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Job Description
                </h2>
                
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Description *</label>
                  <textarea 
                    name="description" 
                    required 
                    minLength={20} 
                    rows={12} 
                    className="w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" 
                    placeholder="Describe the role, responsibilities, requirements, and what makes this opportunity exciting. HTML formatting is supported for better presentation."
                  />
                  <p className="text-xs text-foreground/60 mt-1">Minimum 20 characters. HTML tags are supported for formatting.</p>
                </div>
              </section>

              {/* Submit Button */}
              <div className="pt-6 border-t border-border">
                <button 
                  disabled={loading} 
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-accent text-white px-8 py-4 font-semibold text-lg hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting for review...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Submit for review
                    </>
                  )}
                </button>
                <p className="text-sm text-foreground/60 mt-3">
                  Your job will be reviewed by our team and published within 24 hours if approved.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}


