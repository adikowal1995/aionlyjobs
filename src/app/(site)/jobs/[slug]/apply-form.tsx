"use client";
import { useState } from "react";

export default function ApplyForm({ slug }: { slug: string }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("slug", slug);
    const res = await fetch("/api/apply", { method: "POST", body: data });
    setLoading(false);
    if (res.ok) setSent(true);
  }

  if (sent) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center">
          <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-green-700 font-medium">Application sent successfully!</p>
        </div>
        <p className="text-green-600 text-sm mt-1">Check your email for confirmation. The employer will contact you directly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Your name *</label>
          <input 
            name="name" 
            required 
            className="w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" 
            placeholder="Enter your full name"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Your email *</label>
          <input 
            name="email" 
            type="email" 
            required 
            className="w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" 
            placeholder="your@email.com"
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-semibold text-foreground mb-2">Cover message</label>
        <textarea 
          name="cover" 
          rows={5} 
          className="w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" 
          placeholder="Tell us why you're interested in this role and what makes you a great fit..."
        />
      </div>
      
      <div>
        <label className="block text-sm font-semibold text-foreground mb-2">Resume (PDF/DOCX)</label>
        <div className="relative">
          <input 
            name="resume" 
            type="file" 
            accept=".pdf,.doc,.docx" 
            className="w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-accent file:text-white hover:file:bg-accent/90 file:cursor-pointer cursor-pointer transition-all"
          />
        </div>
        <p className="text-xs text-foreground/60 mt-1">Accepted formats: PDF, DOC, DOCX (max 10MB)</p>
      </div>
      
      <button 
        disabled={loading} 
        className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-accent text-white px-8 py-3 font-semibold hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {loading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Sending application...
          </>
        ) : (
          <>
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            Send application
          </>
        )}
      </button>
    </form>
  );
}


