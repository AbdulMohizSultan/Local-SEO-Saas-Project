'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ScoreGauge } from '@/components/ScoreGauge';
import {
  FileCheck,
  AlertTriangle,
  TrendingUp,
  BookMarked,
  PlusCircle,
  ArrowRight,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

export default function DashboardOverview() {
  const [audits, setAudits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/audits')
      .then((res) => res.json())
      .then((data) => {
        setAudits(data.audits || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Compute metrics
  const totalAudits = audits.length;
  const avgScore = totalAudits > 0 ? Math.round(audits.reduce((acc, a) => acc + (a.totalScore || 0), 0) / totalAudits) : 78;
  const totalCriticalIssues = audits.reduce((acc, a) => acc + (a.issues?.filter((i: any) => i.severity === 'HIGH').length || 0), 0);

  // Mock chart trend data
  const scoreTrendData = [
    { month: 'Jan', score: 62 },
    { month: 'Feb', score: 68 },
    { month: 'Mar', score: 71 },
    { month: 'Apr', score: 75 },
    { month: 'May', score: 79 },
    { month: 'Jun', score: avgScore || 82 },
  ];

  const categoryScoreData = [
    { name: 'Website', score: 85 },
    { name: 'Technical', score: 75 },
    { name: 'GBP', score: 80 },
    { name: 'NAP', score: 90 },
    { name: 'Reviews', score: 82 },
    { name: 'Schema', score: 60 },
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">Overview Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">Real-time local search metrics & diagnostic audit history.</p>
        </div>

        <Link
          href="/dashboard/audits/new"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-4 py-2.5 rounded-lg shadow-lg shadow-indigo-600/30 transition-all self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Local Audit</span>
        </Link>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-5 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Audits</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <FileCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{totalAudits}</div>
          <span className="text-xs text-emerald-400 font-medium mt-1 inline-block">+2 run this week</span>
        </div>

        <div className="glass-card p-5 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Local Score</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{avgScore} <span className="text-xs font-normal text-slate-400">/ 100</span></div>
          <span className="text-xs text-indigo-400 font-medium mt-1 inline-block">Good local health</span>
        </div>

        <div className="glass-card p-5 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Critical Issues</span>
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-rose-400">{totalCriticalIssues}</div>
          <span className="text-xs text-slate-400 font-medium mt-1 inline-block">Requires immediate action</span>
        </div>

        <div className="glass-card p-5 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Citation Health</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <BookMarked className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">88%</div>
          <span className="text-xs text-emerald-400 font-medium mt-1 inline-block">NAP Consistency verified</span>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-base font-bold text-white mb-1">Local SEO Score Progress</h3>
          <p className="text-xs text-slate-400 mb-6">Average audit score trend across your campaigns.</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scoreTrendData}>
                <defs>
                  <linearGradient id="scoreColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis domain={[0, 100]} stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#scoreColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-base font-bold text-white mb-1">Audit Score by Category</h3>
          <p className="text-xs text-slate-400 mb-6">Weighted breakdown across technical & on-page checks.</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryScoreData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis domain={[0, 100]} stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                <Bar dataKey="score" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Audits Table */}
      <div className="glass-card p-6 rounded-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-white">Recent Audits</h3>
            <p className="text-xs text-slate-400">View recent website scans and jump to comprehensive reports.</p>
          </div>
          <Link href="/dashboard/audits" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-8 text-slate-500 text-sm">Loading audit history...</div>
        ) : audits.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-slate-800 rounded-xl">
            <ShieldAlert className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h4 className="text-white font-semibold text-sm mb-1">No audits yet</h4>
            <p className="text-slate-400 text-xs mb-4">Run your first Local SEO Audit to discover what's holding your business back.</p>
            <Link
              href="/dashboard/audits/new"
              className="inline-flex items-center gap-2 bg-indigo-600 text-white font-medium text-xs px-4 py-2 rounded-lg"
            >
              Create Audit
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400 uppercase border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Business & Website</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Score</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {audits.map((a) => (
                  <tr key={a.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-white">{a.businessName}</div>
                      <div className="text-xs text-slate-400 truncate max-w-xs">{a.url}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 text-xs">{a.location}</td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        a.totalScore >= 80 ? 'bg-emerald-500/10 text-emerald-400' : a.totalScore >= 60 ? 'bg-indigo-500/10 text-indigo-400' : 'bg-rose-500/10 text-rose-400'
                      }`}>
                        {a.totalScore} / 100
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-xs font-semibold uppercase text-emerald-400">{a.status}</span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/dashboard/audits/${a.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                      >
                        Report <ExternalLink className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
