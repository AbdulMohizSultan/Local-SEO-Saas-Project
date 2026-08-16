'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MapPin, Search, ShieldCheck, CheckCircle2, ArrowRight, Zap, BarChart3, FileText, Users, Star, HelpCircle } from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const [url, setUrl] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [location, setLocation] = useState('');
  const [primaryService, setPrimaryService] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleHeroAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url || !businessName || !location) {
      setError('Please provide Website URL, Business Name, and Location.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/audits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url,
          businessName,
          location,
          primaryService: primaryService || 'Local Service',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to initialize audit.');
      }

      // Automatically trigger audit run
      await fetch(`/api/audits/${data.auditId}/run`, { method: 'POST' });

      // Navigate to audit result page
      router.push(`/dashboard/audits/${data.auditId}`);
    } catch (err: any) {
      setError(err.message || 'Audit initialization failed.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-white flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 overflow-hidden border-b border-white/5 bg-gradient-to-b from-indigo-950/20 via-[#090d16] to-[#090d16]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-6">
              <Zap className="w-3.5 h-3.5 text-indigo-400" /> Real-Time Local SEO Diagnostic Platform
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.1] mb-6">
              Find What's Holding Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-indigo-400">Local SEO Back</span>
            </h1>

            <p className="text-slate-400 text-lg sm:text-xl leading-relaxed mb-8">
              Audit your website, Google Business Profile, citations, reviews, local rankings, and technical SEO — all from one powerful platform.
            </p>
          </div>

          {/* Quick Hero Audit Form Card */}
          <div className="max-w-3xl mx-auto glass-card p-6 sm:p-8 rounded-2xl shadow-2xl relative">
            <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <Search className="w-5 h-5 text-indigo-400" /> Run Instant Local SEO Audit
            </h3>
            <p className="text-sm text-slate-400 mb-6">Enter your business details below to crawl your website & compute your Local SEO Score (0-100).</p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleHeroAudit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Website URL *</label>
                  <input
                    type="url"
                    placeholder="https://exampleclinic.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full bg-slate-900/90 border border-slate-700/80 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Business Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Apex Dental Studio"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full bg-slate-900/90 border border-slate-700/80 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Business Location / City *</label>
                  <input
                    type="text"
                    placeholder="e.g. Rawalpindi / Lahore"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-slate-900/90 border border-slate-700/80 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Primary Service / Category</label>
                  <input
                    type="text"
                    placeholder="e.g. Dentist / Cosmetic Dentistry"
                    value={primaryService}
                    onChange={(e) => setPrimaryService(e.target.value)}
                    className="w-full bg-slate-900/90 border border-slate-700/80 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-base py-3 rounded-lg shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Crawling & Analyzing Local Signals...</span>
                  </>
                ) : (
                  <>
                    <span>Run Free Audit Now</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Feature Pillars */}
      <section id="features" className="py-20 bg-[#070b14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Complete Diagnostic Engine</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-2">Every Corner of Your Local Search Analyzed</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-6 rounded-2xl">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Weighted Local Score (0–100)</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Aggregates 8 core categories: GBP Signals (15%), Website SEO (20%), Technical (15%), NAP Citations (15%), Reviews (10%), Keywords (10%), Backlinks (10%), and Schema (5%).
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">JSON-LD Schema Parser</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Detects LocalBusiness and Organization structured data markup, validates address, geo-coordinates, telephone, hours, and lists missing schema tags.
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Branded PDF Reports</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Generate clean, professional PDF audit reports ready to share with clients or team members with secure public share links.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Simple Transparent Pricing</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-2">Plans Designed for Agencies & Local Businesses</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Free */}
            <div className="glass-card p-8 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Free Starter</h3>
                <p className="text-slate-400 text-xs mb-6">Ideal for quick single-site diagnostic audits.</p>
                <div className="text-4xl font-extrabold text-white mb-6">$0 <span className="text-xs text-slate-400 font-normal">/ month</span></div>
                <ul className="space-y-3 text-sm text-slate-300 mb-8">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 3 Audits / month</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Basic Score Breakdown</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> On-Page & Technical Checks</li>
                </ul>
              </div>
              <Link href="/dashboard/audits/new" className="w-full py-2.5 rounded-lg border border-slate-700 text-center font-semibold text-sm text-white hover:bg-slate-800 transition-colors">
                Start Free
              </Link>
            </div>

            {/* Pro */}
            <div className="glass-card p-8 rounded-2xl border-indigo-500/50 shadow-2xl shadow-indigo-500/10 flex flex-col justify-between relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 text-white font-bold text-[10px] uppercase tracking-wider rounded-full shadow">
                Most Popular
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Pro Strategist</h3>
                <p className="text-slate-400 text-xs mb-6">For growing SEO professionals and local marketers.</p>
                <div className="text-4xl font-extrabold text-white mb-6">$49 <span className="text-xs text-slate-400 font-normal">/ month</span></div>
                <ul className="space-y-3 text-sm text-slate-300 mb-8">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 50 Audits / month</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Downloadable PDF Reports</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Local Rank Keyword Tracking</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Citation & Review Audit</li>
                </ul>
              </div>
              <Link href="/register" className="w-full py-2.5 rounded-lg bg-indigo-600 text-center font-semibold text-sm text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/25">
                Get Started Pro
              </Link>
            </div>

            {/* Agency */}
            <div className="glass-card p-8 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Agency Suite</h3>
                <p className="text-slate-400 text-xs mb-6">For agencies managing multiple client campaigns.</p>
                <div className="text-4xl font-extrabold text-white mb-6">$149 <span className="text-xs text-slate-400 font-normal">/ month</span></div>
                <ul className="space-y-3 text-sm text-slate-300 mb-8">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Unlimited Audit Allowance</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> White-Label PDF Branding</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Public Link Client Sharing</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Competitor Comparison Matrix</li>
                </ul>
              </div>
              <Link href="/register" className="w-full py-2.5 rounded-lg border border-slate-700 text-center font-semibold text-sm text-white hover:bg-slate-800 transition-colors">
                Get Agency Plan
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
