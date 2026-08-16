'use client';

import React from 'react';
import { CreditCard, CheckCircle2, Zap } from 'lucide-react';

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">Billing & Subscription Management</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your active subscription plan and audit limits.</p>
      </div>

      <div className="glass-card p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Current Plan</span>
          <h2 className="text-2xl font-extrabold text-white mt-0.5">Pro Strategist Plan</h2>
          <p className="text-xs text-slate-400 mt-1">50 Audits / Month • Renews on September 1, 2026</p>
        </div>

        <div className="text-right">
          <div className="text-xs text-slate-400 mb-1">Audit Usage This Month</div>
          <div className="text-lg font-bold text-emerald-400">12 / 50 Audits Used</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-xl space-y-4">
          <h3 className="font-bold text-white text-base">Free Starter</h3>
          <div className="text-2xl font-extrabold text-white">$0 <span className="text-xs font-normal text-slate-400">/ mo</span></div>
          <p className="text-xs text-slate-400">3 Audits per month</p>
          <button className="w-full py-2 rounded-lg border border-slate-700 text-xs font-semibold text-slate-300">Downgrade</button>
        </div>

        <div className="glass-card p-6 rounded-xl space-y-4 border-indigo-500/50">
          <div className="text-xs font-bold text-indigo-400 uppercase">Active</div>
          <h3 className="font-bold text-white text-base">Pro Strategist</h3>
          <div className="text-2xl font-extrabold text-white">$49 <span className="text-xs font-normal text-slate-400">/ mo</span></div>
          <p className="text-xs text-slate-400">50 Audits per month + PDF Reports</p>
          <button className="w-full py-2 rounded-lg bg-indigo-600 text-xs font-semibold text-white">Current Active Plan</button>
        </div>

        <div className="glass-card p-6 rounded-xl space-y-4">
          <h3 className="font-bold text-white text-base">Agency Unlimited</h3>
          <div className="text-2xl font-extrabold text-white">$149 <span className="text-xs font-normal text-slate-400">/ mo</span></div>
          <p className="text-xs text-slate-400">Unlimited Audits + White Label PDF</p>
          <button className="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white">Upgrade Plan</button>
        </div>
      </div>
    </div>
  );
}
