'use client';

import React, { useEffect, useState } from 'react';
import { ScoreGauge } from '@/components/ScoreGauge';
import { MapPin, ShieldCheck, CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';

export default function PublicReportPage({ params }: { params: { token: string } }) {
  const [report, setReport] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/public/reports/${params.token}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) setError(data.error);
        else setReport(data.report);
      })
      .catch(() => setError('Failed to load public audit report.'));
  }, [params.token]);

  if (error) {
    return (
      <div className="min-h-screen bg-[#090d16] flex items-center justify-center p-4">
        <div className="glass-card p-8 rounded-2xl max-w-md text-center">
          <h2 className="text-xl font-bold text-rose-400 mb-2">Access Restricted</h2>
          <p className="text-slate-400 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!report) {
    return <div className="min-h-screen bg-[#090d16] flex items-center justify-center text-slate-400">Loading public report...</div>;
  }

  return (
    <div className="min-h-screen bg-[#090d16] text-white p-6 sm:p-12 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="glass-card p-8 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase mb-1">
            <MapPin className="w-4 h-4" /> Verified Public Local SEO Report
          </div>
          <h1 className="font-heading font-extrabold text-3xl text-white">{report.businessName}</h1>
          <p className="text-xs text-slate-400 mt-1">{report.url} • Location: {report.location}</p>
        </div>

        <div className="text-right">
          <span className="text-xs text-slate-400">Audit Date</span>
          <div className="text-sm font-bold text-white">{new Date(report.createdAt).toLocaleDateString()}</div>
        </div>
      </div>

      {/* Score Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card p-8 rounded-2xl flex flex-col items-center justify-center text-center">
          <ScoreGauge score={report.totalScore} size={180} />
        </div>

        <div className="md:col-span-2 glass-card p-8 rounded-2xl">
          <h3 className="text-base font-bold text-white mb-4">Category Scores</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Website SEO</span>
              <span className="text-lg font-bold text-white">{report.websiteScore} / 100</span>
            </div>
            <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Technical</span>
              <span className="text-lg font-bold text-white">{report.technicalScore} / 100</span>
            </div>
            <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">GBP Signals</span>
              <span className="text-lg font-bold text-white">{report.gbpScore} / 100</span>
            </div>
            <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">NAP Citations</span>
              <span className="text-lg font-bold text-white">{report.napScore} / 100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Issues */}
      <div className="glass-card p-8 rounded-2xl space-y-4">
        <h3 className="text-lg font-bold text-white">Actionable Recommendations ({report.issues?.length || 0})</h3>
        <div className="space-y-3">
          {report.issues?.map((issue: any, idx: number) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-1">
              <div className="font-bold text-white text-sm flex items-center justify-between">
                <span>{issue.title}</span>
                <span className="text-rose-400 font-extrabold uppercase text-[10px] px-2 py-0.5 bg-rose-500/10 rounded border border-rose-500/30">
                  {issue.severity}
                </span>
              </div>
              <p className="text-slate-400"><strong>Why it matters:</strong> {issue.whyItMatters}</p>
              <p className="text-indigo-300"><strong>Recommendation:</strong> {issue.recommendation}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
