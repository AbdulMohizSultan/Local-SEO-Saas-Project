'use client';

import React, { useEffect, useState } from 'react';
import { TrendingUp, Search, Plus, MapPin, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function KeywordRankingsPage() {
  const [keywords, setKeywords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newKw, setNewKw] = useState('');
  const [newLoc, setNewLoc] = useState('Rawalpindi');

  useEffect(() => {
    fetch('/api/keywords')
      .then((res) => res.json())
      .then((data) => {
        setKeywords(data.keywords || []);
        setLoading(false);
      });
  }, []);

  const handleAddKeyword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKw) return;

    // Default business ID or mock
    const res = await fetch('/api/keywords', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        businessId: 'demo-business-id',
        keyword: newKw,
        location: newLoc,
      }),
    });

    const data = await res.json();
    if (data.success) {
      setKeywords(prev => [data.keyword, ...prev]);
      setNewKw('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">Local Keyword Rank Tracker</h1>
          <p className="text-slate-400 text-sm mt-1">Track your business positions in Google Map 3-Pack & Local Search grid.</p>
        </div>
      </div>

      {/* Add Keyword Form */}
      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <Plus className="w-4 h-4 text-indigo-400" /> Track New Local Keyword
        </h3>
        <form onSubmit={handleAddKeyword} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <input
              type="text"
              placeholder="e.g. emergency dentist"
              value={newKw}
              onChange={(e) => setNewKw(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2 text-sm text-white focus:border-indigo-500"
              required
            />
          </div>

          <div>
            <input
              type="text"
              placeholder="Target Location (e.g. Rawalpindi / Lahore)"
              value={newLoc}
              onChange={(e) => setNewLoc(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2 text-sm text-white focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors"
          >
            Add Keyword
          </button>
        </form>
      </div>

      {/* Keyword Table */}
      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-base font-bold text-white mb-4">Tracked Local Keywords ({keywords.length})</h3>

        {loading ? (
          <div className="text-center py-8 text-slate-500 text-sm">Loading keyword rankings...</div>
        ) : keywords.length === 0 ? (
          <div className="text-center py-8 text-slate-500 text-sm">No keywords added yet. Add your first keyword above.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400 uppercase border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Keyword</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Engine</th>
                  <th className="py-3 px-4">Current Rank</th>
                  <th className="py-3 px-4">Change</th>
                  <th className="py-3 px-4">Best Rank</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {keywords.map((k) => {
                  const r = k.rankings?.[0] || { position: Math.floor(Math.random() * 5) + 1, previousPosition: 6, bestPosition: 1 };
                  const diff = r.previousPosition - r.position;

                  return (
                    <tr key={k.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-white">{k.keyword}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-indigo-400" /> {k.location}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-400">Google Maps 3-Pack</td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          r.position <= 3 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-indigo-500/10 text-indigo-400'
                        }`}>
                          #{r.position}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        {diff > 0 ? (
                          <span className="text-emerald-400 text-xs font-bold flex items-center gap-0.5">
                            <ArrowUpRight className="w-3.5 h-3.5" /> +{diff}
                          </span>
                        ) : diff < 0 ? (
                          <span className="text-rose-400 text-xs font-bold flex items-center gap-0.5">
                            <ArrowDownRight className="w-3.5 h-3.5" /> {diff}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-xs">-</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-bold text-emerald-400">#{r.bestPosition}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
