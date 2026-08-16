'use client';

import React from 'react';
import { Users2, ShieldCheck, Trophy, ArrowUpRight } from 'lucide-react';

export default function CompetitorsPage() {
  const competitors = [
    { name: 'Apex Dental Studio (Your Business)', score: 82, rating: 4.8, reviews: 48, citations: 18, isMain: true },
    { name: 'City Dental Clinic Lahore', score: 74, rating: 4.5, reviews: 34, citations: 12, isMain: false },
    { name: 'Smile Care Medical', score: 68, rating: 4.2, reviews: 22, citations: 10, isMain: false },
    { name: 'Gulberg Dental Practice', score: 61, rating: 3.9, reviews: 15, citations: 8, isMain: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">Competitor Benchmarking Matrix</h1>
        <p className="text-slate-400 text-sm mt-1">Compare your website & GBP signals against top local competitors in your city.</p>
      </div>

      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-base font-bold text-white mb-4">Local Search Competitor Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-slate-400 uppercase border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Business Name</th>
                <th className="py-3 px-4">Local SEO Score</th>
                <th className="py-3 px-4">Google Rating</th>
                <th className="py-3 px-4">Review Count</th>
                <th className="py-3 px-4">Citation Count</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {competitors.map((c) => (
                <tr key={c.name} className={c.isMain ? 'bg-indigo-600/10 font-semibold' : 'hover:bg-white/5'}>
                  <td className="py-4 px-4 text-white flex items-center gap-2">
                    {c.isMain && <Trophy className="w-4 h-4 text-amber-400" />}
                    <span>{c.name}</span>
                  </td>
                  <td className="py-4 px-4 font-extrabold text-indigo-400">{c.score} / 100</td>
                  <td className="py-4 px-4 text-emerald-400 font-bold">{c.rating} ★</td>
                  <td className="py-4 px-4 text-slate-300">{c.reviews} reviews</td>
                  <td className="py-4 px-4 text-slate-300">{c.citations} active</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
