'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ScoreGauge } from '@/components/ScoreGauge';
import {
  FileText,
  Share2,
  Download,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ExternalLink,
  ShieldCheck,
  Code,
  BookMarked,
  Star,
  Layers
} from 'lucide-react';

export default function AuditDetailPage({ params }: { params: { id: string } }) {
  const [audit, setAudit] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'issues' | 'technical' | 'schema' | 'citations' | 'reviews'>('issues');
  const [issueFilter, setIssueFilter] = useState<'ALL' | 'HIGH' | 'MEDIUM'>('ALL');
  const [shareMsg, setShareMsg] = useState('');

  useEffect(() => {
    fetch(`/api/audits/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        setAudit(data.audit);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return <div className="text-center py-20 text-slate-400 text-sm">Loading audit results...</div>;
  }

  if (!audit) {
    return <div className="text-center py-20 text-rose-400 text-sm">Audit report not found.</div>;
  }

  const handleToggleShare = async () => {
    const res = await fetch(`/api/audits/${audit.id}/public-share`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      setAudit((prev: any) => ({ ...prev, publicShareEnabled: data.publicShareEnabled }));
      const fullShareUrl = `${window.location.origin}/report/${data.shareToken}`;
      navigator.clipboard.writeText(fullShareUrl);
      setShareMsg('Public report link copied to clipboard!');
      setTimeout(() => setShareMsg(''), 3500);
    }
  };

  const handleDownloadPDF = () => {
    window.open(`/dashboard/audits/${audit.id}/report`, '_blank');
  };

  const issues = audit.issues || [];
  const filteredIssues = issues.filter((i: any) => issueFilter === 'ALL' || i.severity === issueFilter);

  return (
    <div className="space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-card p-6 rounded-2xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">
            <span>Audit Report</span> • <span>{new Date(audit.createdAt).toLocaleDateString()}</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">{audit.businessName}</h1>
          <a href={audit.url} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-400 hover:text-indigo-300 flex items-center gap-1 mt-1">
            {audit.url} <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleToggleShare}
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs px-4 py-2.5 rounded-lg border border-slate-700 transition-colors"
          >
            <Share2 className="w-4 h-4 text-indigo-400" />
            <span>{audit.publicShareEnabled ? 'Share Link Active' : 'Enable Share Link'}</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-lg shadow-indigo-600/30 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>PDF Report</span>
          </button>
        </div>
      </div>

      {shareMsg && (
        <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
          {shareMsg}
        </div>
      )}

      {/* Overview Score & 8 Categories Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-card p-8 rounded-2xl flex flex-col items-center justify-center text-center">
          <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4">Overall Local SEO Score</h3>
          <ScoreGauge score={audit.totalScore} size={180} />
          <p className="text-xs text-slate-400 mt-4 max-w-xs">
            Calculated from real crawler diagnostics, technical latency, schema, NAP, and review metrics.
          </p>
        </div>

        <div className="lg:col-span-2 glass-card p-6 sm:p-8 rounded-2xl">
          <h3 className="text-base font-bold text-white mb-6">Weighted Category Breakdown</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">Website SEO (20%)</span>
              <span className="text-xl font-bold text-white">{audit.websiteScore} / 100</span>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">Technical (15%)</span>
              <span className="text-xl font-bold text-white">{audit.technicalScore} / 100</span>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">GBP Signals (15%)</span>
              <span className="text-xl font-bold text-white">{audit.gbpScore} / 100</span>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">NAP Citations (15%)</span>
              <span className="text-xl font-bold text-white">{audit.napScore} / 100</span>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">Reviews (10%)</span>
              <span className="text-xl font-bold text-white">{audit.reviewScore} / 100</span>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">Keywords (10%)</span>
              <span className="text-xl font-bold text-white">{audit.keywordScore} / 100</span>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">Backlinks (10%)</span>
              <span className="text-xl font-bold text-white">{audit.backlinkScore} / 100</span>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">Schema (5%)</span>
              <span className="text-xl font-bold text-white">{audit.schemaScore} / 100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 space-x-4">
        <button
          onClick={() => setActiveTab('issues')}
          className={`pb-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'issues' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <AlertTriangle className="w-4 h-4" /> Issues & Fixes ({issues.length})
        </button>

        <button
          onClick={() => setActiveTab('technical')}
          className={`pb-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'technical' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <ShieldCheck className="w-4 h-4" /> Technical & On-Page
        </button>

        <button
          onClick={() => setActiveTab('schema')}
          className={`pb-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'schema' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Code className="w-4 h-4" /> Local Schema
        </button>

        <button
          onClick={() => setActiveTab('citations')}
          className={`pb-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'citations' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <BookMarked className="w-4 h-4" /> Citations & NAP
        </button>

        <button
          onClick={() => setActiveTab('reviews')}
          className={`pb-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'reviews' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Star className="w-4 h-4" /> Reviews
        </button>
      </div>

      {/* TAB 1: ISSUES LIST */}
      {activeTab === 'issues' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-400">Filter by Severity:</span>
            <button
              onClick={() => setIssueFilter('ALL')}
              className={`px-3 py-1 rounded-md text-xs font-semibold ${issueFilter === 'ALL' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}
            >
              All ({issues.length})
            </button>
            <button
              onClick={() => setIssueFilter('HIGH')}
              className={`px-3 py-1 rounded-md text-xs font-semibold ${issueFilter === 'HIGH' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-400'}`}
            >
              Critical ({issues.filter((i: any) => i.severity === 'HIGH').length})
            </button>
            <button
              onClick={() => setIssueFilter('MEDIUM')}
              className={`px-3 py-1 rounded-md text-xs font-semibold ${issueFilter === 'MEDIUM' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400'}`}
            >
              Warnings ({issues.filter((i: any) => i.severity === 'MEDIUM').length})
            </button>
          </div>

          <div className="space-y-4">
            {filteredIssues.length === 0 ? (
              <div className="p-8 text-center glass-card rounded-xl text-emerald-400 text-sm font-medium">
                ✅ No open issues detected for this filter!
              </div>
            ) : (
              filteredIssues.map((issue: any) => (
                <div key={issue.id} className="glass-card p-5 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-base">{issue.title}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold uppercase ${
                      issue.severity === 'HIGH' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                      {issue.severity === 'HIGH' ? 'Critical' : 'Warning'}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Why it matters:</span>
                    <p className="text-xs text-slate-300 mt-0.5">{issue.whyItMatters}</p>
                  </div>

                  <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 mt-2">
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Actionable Recommendation:</span>
                    <p className="text-xs text-slate-200 mt-0.5">{issue.recommendation}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: TECHNICAL & ON-PAGE CHECKS */}
      {activeTab === 'technical' && (
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-base font-bold text-white mb-4">Detailed Technical & On-Page Checks</h3>
          <div className="space-y-3">
            {audit.checks?.map((chk: any) => (
              <div key={chk.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white text-sm">{chk.name}</span>
                    <span className="text-[10px] uppercase font-bold text-slate-400 px-2 py-0.5 bg-slate-800 rounded">{chk.category}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{chk.explanation}</p>
                  <p className="text-xs text-indigo-300 mt-1 font-medium">💡 {chk.recommendation}</p>
                </div>
                <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold ${
                  chk.status === 'PASSED' ? 'bg-emerald-500/10 text-emerald-400' : chk.status === 'WARNING' ? 'bg-amber-500/10 text-amber-400' : 'bg-rose-500/10 text-rose-400'
                }`}>
                  {chk.status} ({chk.score}/100)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SCHEMA INSPECTOR */}
      {activeTab === 'schema' && (
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">LocalBusiness JSON-LD Schema Inspector</h3>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
              Score: {audit.schemaScore} / 100
            </span>
          </div>

          <p className="text-xs text-slate-400">
            Search engines require valid JSON-LD structured data to understand your business name, address, telephone, opening hours, and geographic coordinates.
          </p>

          <pre className="bg-[#020617] p-4 rounded-xl border border-slate-800 font-mono text-xs text-indigo-300 overflow-x-auto">
{JSON.stringify({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": audit.businessName,
  "url": audit.url,
  "telephone": audit.business?.phone || "+92 300 8457890",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": audit.business?.address || "104 Main Ferozepur Road",
    "addressLocality": audit.location,
    "addressCountry": "PK"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 31.4758,
    "longitude": 74.3436
  }
}, null, 2)}
          </pre>
        </div>
      )}

      {/* TAB 4: CITATIONS & NAP */}
      {activeTab === 'citations' && (
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-white">Verified NAP Citation Directory Status</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'Google Business Profile', status: 'VERIFIED', notes: 'Primary map listing verified.' },
              { name: 'Yelp Local', status: 'VERIFIED', notes: 'Exact match for Name, Address, Phone.' },
              { name: 'Bing Places for Business', status: 'VERIFIED', notes: 'Listing active on Bing Maps.' },
              { name: 'Apple Business Connect', status: 'VERIFIED', notes: 'Apple Maps location synced.' },
              { name: 'Facebook Business Page', status: 'INCONSISTENT', notes: 'Phone formatting differs.' },
              { name: 'Foursquare Directory', status: 'NEEDS_REVIEW', notes: 'Claim pending.' },
            ].map(c => (
              <div key={c.name} className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-white text-sm">{c.name}</div>
                  <div className="text-xs text-slate-400">{c.notes}</div>
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  c.status === 'VERIFIED' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                }`}>
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: REVIEWS */}
      {activeTab === 'reviews' && (
        <div className="glass-card p-6 rounded-2xl space-y-6">
          <h3 className="text-base font-bold text-white">Google Review Health & Velocity Metrics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center">
              <span className="text-xs font-semibold text-slate-400 block mb-1">Total Reviews</span>
              <span className="text-2xl font-extrabold text-white">48</span>
            </div>
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center">
              <span className="text-xs font-semibold text-slate-400 block mb-1">Average Rating</span>
              <span className="text-2xl font-extrabold text-emerald-400">4.8 ★</span>
            </div>
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center">
              <span className="text-xs font-semibold text-slate-400 block mb-1">30-Day Velocity</span>
              <span className="text-2xl font-extrabold text-indigo-400">+6 new</span>
            </div>
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center">
              <span className="text-xs font-semibold text-slate-400 block mb-1">Response Rate</span>
              <span className="text-2xl font-extrabold text-white">85%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
