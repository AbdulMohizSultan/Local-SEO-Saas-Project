'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, PlusCircle, ExternalLink, ShieldAlert } from 'lucide-react';

export default function MyAuditsPage() {
  const [audits, setAudits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/audits')
      .then((res) => res.json())
      .then((data) => {
        setAudits(data.audits || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = audits.filter(a =>
    a.businessName.toLowerCase().includes(search.toLowerCase()) ||
    a.url.toLowerCase().includes(search.toLowerCase()) ||
    a.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">My Local Audits</h1>
          <p className="text-slate-400 text-sm mt-1">Manage and inspect all completed local search audits.</p>
        </div>

        <Link
          href="/dashboard/audits/new"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-4 py-2.5 rounded-lg shadow-lg shadow-indigo-600/30 transition-all self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Local Audit</span>
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="glass-card p-4 rounded-xl flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Filter audits by business name, URL or city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent border-none text-sm text-white focus:outline-none w-full"
        />
      </div>

      {/* Table */}
      <div className="glass-card p-6 rounded-2xl">
        {loading ? (
          <div className="text-center py-12 text-slate-500 text-sm">Loading audit records...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-slate-800 rounded-xl">
            <ShieldAlert className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h4 className="text-white font-semibold text-sm mb-1">No matching audits found</h4>
            <p className="text-slate-400 text-xs mb-4">Run a new Local SEO audit to start tracking diagnostic performance.</p>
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
                  <th className="py-3 px-4">Business Name & URL</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Score</th>
                  <th className="py-3 px-4">Created Date</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filtered.map((a) => (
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
                    <td className="py-3.5 px-4 text-slate-400 text-xs">
                      {new Date(a.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/dashboard/audits/${a.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                      >
                        View Report <ExternalLink className="w-3 h-3" />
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
