'use client';

import React, { useEffect, useState } from 'react';
import { ScoreGauge } from '@/components/ScoreGauge';
import { Printer, MapPin, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function PDFReportPage({ params }: { params: { id: string } }) {
  const [audit, setAudit] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/audits/${params.id}`)
      .then((res) => res.json())
      .then((data) => setAudit(data.audit));
  }, [params.id]);

  if (!audit) return <div className="p-8 text-center text-slate-400">Loading audit report...</div>;

  return (
    <div className="min-h-screen bg-white text-slate-900 p-8 max-w-4xl mx-auto space-y-8 font-sans">
      {/* Print Controls */}
      <div className="flex justify-between items-center border-b border-slate-200 pb-4 print:hidden">
        <span className="text-xs text-slate-500 font-medium">LocalRank Audit Printable PDF View</span>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 bg-indigo-600 text-white text-xs font-semibold px-4 py-2 rounded-md shadow"
        >
          <Printer className="w-4 h-4" /> Print / Save as PDF
        </button>
      </div>

      {/* Report Header */}
      <div className="flex justify-between items-start border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-lg mb-1">
            <MapPin className="w-5 h-5" /> LocalRank Audit Report
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">{audit.businessName}</h1>
          <p className="text-sm text-slate-500 mt-1">{audit.url} • Location: {audit.location}</p>
        </div>

        <div className="text-right text-xs text-slate-500">
          <div>Audit Date: {new Date(audit.createdAt).toLocaleDateString()}</div>
          <div className="font-bold text-indigo-600 text-sm mt-1">Official Local Audit</div>
        </div>
      </div>

      {/* Score Box */}
      <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Overall Local SEO Score</h2>
          <p className="text-xs text-slate-600 max-w-md mt-1">
            Weighted calculation of Google Business Profile, On-Page SEO, Technical Performance, NAP Citations, and Reviews.
          </p>
        </div>
        <div className="text-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-4xl font-extrabold text-indigo-600">{audit.totalScore}</div>
          <div className="text-xs text-slate-500 font-medium">/ 100</div>
        </div>
      </div>

      {/* Category Grid */}
      <div>
        <h3 className="text-base font-bold text-slate-900 mb-3">Category Breakdown</h3>
        <div className="grid grid-cols-4 gap-3 text-center text-xs">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-slate-500 block mb-1 font-medium">Website SEO</span>
            <span className="font-bold text-slate-900 text-base">{audit.websiteScore} / 100</span>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-slate-500 block mb-1 font-medium">Technical</span>
            <span className="font-bold text-slate-900 text-base">{audit.technicalScore} / 100</span>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-slate-500 block mb-1 font-medium">GBP Signals</span>
            <span className="font-bold text-slate-900 text-base">{audit.gbpScore} / 100</span>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-slate-500 block mb-1 font-medium">NAP Citations</span>
            <span className="font-bold text-slate-900 text-base">{audit.napScore} / 100</span>
          </div>
        </div>
      </div>

      {/* Critical Issues */}
      <div>
        <h3 className="text-base font-bold text-slate-900 mb-3">Critical Action Items ({audit.issues?.length || 0})</h3>
        <div className="space-y-3">
          {audit.issues?.map((issue: any) => (
            <div key={issue.id} className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs space-y-1">
              <div className="font-bold text-slate-900 text-sm flex items-center justify-between">
                <span>{issue.title}</span>
                <span className="text-rose-600 font-extrabold uppercase">{issue.severity}</span>
              </div>
              <p className="text-slate-600"><strong>Why it matters:</strong> {issue.whyItMatters}</p>
              <p className="text-indigo-700"><strong>Recommendation:</strong> {issue.recommendation}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
        Generated by LocalRank Audit SaaS Platform • Confidential Report
      </div>
    </div>
  );
}
