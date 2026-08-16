'use client';

import React from 'react';
import { Star, MessageSquare, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function ReviewsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">Google Review Audit & Health Module</h1>
        <p className="text-slate-400 text-sm mt-1">Audit 5-star review velocity, owner response rate, and sentiment health.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-xl text-center">
          <span className="text-xs font-semibold text-slate-400 block mb-1">Average Rating</span>
          <span className="text-3xl font-extrabold text-emerald-400">4.8 ★</span>
        </div>
        <div className="glass-card p-5 rounded-xl text-center">
          <span className="text-xs font-semibold text-slate-400 block mb-1">Total Reviews</span>
          <span className="text-3xl font-extrabold text-white">48</span>
        </div>
        <div className="glass-card p-5 rounded-xl text-center">
          <span className="text-xs font-semibold text-slate-400 block mb-1">30-Day New Reviews</span>
          <span className="text-3xl font-extrabold text-indigo-400">+6</span>
        </div>
        <div className="glass-card p-5 rounded-xl text-center">
          <span className="text-xs font-semibold text-slate-400 block mb-1">Response Rate</span>
          <span className="text-3xl font-extrabold text-white">85%</span>
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl space-y-4">
        <h3 className="text-base font-bold text-white">Review Optimization Recommendations</h3>
        <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong>Maintain Review Velocity:</strong> Requesting 3-5 new Google reviews monthly keeps your map listing fresh in local algorithms.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong>Keyword Seeding:</strong> Encourage clients to mention specific services (e.g. "teeth whitening in Gulberg") inside review text.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong>Fast Owner Responses:</strong> Reply to all reviews within 48 hours to boost conversion trust.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
