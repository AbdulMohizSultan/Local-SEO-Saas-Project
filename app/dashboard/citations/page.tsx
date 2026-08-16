'use client';

import React, { useEffect, useState } from 'react';
import { BookMarked, Plus, CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';

export default function CitationsPage() {
  const [citations, setCitations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/citations')
      .then((res) => res.json())
      .then((data) => {
        setCitations(data.citations || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">Citation & NAP Audit Manager</h1>
          <p className="text-slate-400 text-sm mt-1">Track business directories, audit NAP consistency, and detect duplicate listings.</p>
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-base font-bold text-white mb-4">Tracked Directory Listings</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { directoryName: 'Google Business Profile', directoryUrl: 'https://maps.google.com', status: 'VERIFIED', notes: 'Exact NAP match on Google Maps.' },
            { directoryName: 'Yelp Local Directory', directoryUrl: 'https://yelp.com', status: 'VERIFIED', notes: 'Exact match verified.' },
            { directoryName: 'Bing Places for Business', directoryUrl: 'https://bingplaces.com', status: 'VERIFIED', notes: 'Synced with Bing search.' },
            { directoryName: 'Apple Business Connect', directoryUrl: 'https://businessconnect.apple.com', status: 'VERIFIED', notes: 'Apple Maps pin active.' },
            { directoryName: 'Facebook Business Page', directoryUrl: 'https://facebook.com', status: 'INCONSISTENT', notes: 'Phone formatting discrepancy.' },
            { directoryName: 'Foursquare Directory', directoryUrl: 'https://foursquare.com', status: 'NEEDS_REVIEW', notes: 'Ownership claim pending.' },
          ].map((c) => (
            <div key={c.directoryName} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white text-sm">{c.directoryName}</span>
                  <a href={c.directoryUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-xs text-slate-400 mt-1">{c.notes}</p>
              </div>

              <span className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-bold ${
                c.status === 'VERIFIED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
              }`}>
                {c.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
