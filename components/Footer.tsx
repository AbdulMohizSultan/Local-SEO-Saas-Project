'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#04070e] border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-heading font-extrabold text-xl text-white mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <MapPin className="w-4 h-4" />
              </div>
              <span>Local<span className="text-indigo-400">Rank</span> Audit</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Production-ready Local SEO audit SaaS for agencies, SEO professionals, and multi-location business owners.
            </p>
            <div className="text-xs text-slate-500">© 2026 LocalRank Audit. All rights reserved.</div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="#features" className="hover:text-white transition-colors">Local SEO Engine</Link></li>
              <li><Link href="#pricing" className="hover:text-white transition-colors">Pricing & Plans</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
              <li><Link href="/dashboard/audits/new" className="hover:text-white transition-colors">Run Audit</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Features</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><span className="hover:text-white transition-colors">Google Business Audit</span></li>
              <li><span className="hover:text-white transition-colors">Local Schema Parser</span></li>
              <li><span className="hover:text-white transition-colors">NAP Citation Verification</span></li>
              <li><span className="hover:text-white transition-colors">PDF Report Exporter</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact & Support</h4>
            <p className="text-sm text-slate-400 mb-2">Need agency integration?</p>
            <p className="text-sm font-semibold text-indigo-400">support@localrankaudit.com</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
