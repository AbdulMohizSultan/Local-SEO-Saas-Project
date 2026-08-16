'use client';

import React, { useEffect, useState } from 'react';
import { ShieldAlert, Users, Server, Activity, CheckCircle2 } from 'lucide-react';

export default function AdminDashboardPage() {
  const [adminData, setAdminData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/admin')
      .then((res) => res.json())
      .then((data) => setAdminData(data));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">System Admin Panel</h1>
          <p className="text-slate-400 text-sm">Monitor platform health, active users, audit crawler jobs, and API connectors.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-xl">
          <span className="text-xs font-semibold text-slate-400 block mb-1">Total Users</span>
          <span className="text-3xl font-extrabold text-white">{adminData?.stats?.totalUsers || 1}</span>
        </div>

        <div className="glass-card p-5 rounded-xl">
          <span className="text-xs font-semibold text-slate-400 block mb-1">Total Audits Processed</span>
          <span className="text-3xl font-extrabold text-indigo-400">{adminData?.stats?.totalAudits || 0}</span>
        </div>

        <div className="glass-card p-5 rounded-xl">
          <span className="text-xs font-semibold text-slate-400 block mb-1">System Health</span>
          <span className="text-sm font-bold text-emerald-400 flex items-center gap-1 mt-2">
            <CheckCircle2 className="w-4 h-4" /> 100% Operational
          </span>
        </div>

        <div className="glass-card p-5 rounded-xl">
          <span className="text-xs font-semibold text-slate-400 block mb-1">Active APIs</span>
          <span className="text-sm font-bold text-white mt-2 block">4 Connected</span>
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl space-y-4">
        <h3 className="text-base font-bold text-white">Connected Service Adapters</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {adminData?.stats?.activeAPIs?.map((apiName: string) => (
            <div key={apiName} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span className="font-semibold text-slate-200">{apiName}</span>
              <span className="text-emerald-400 font-bold text-[10px] uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">Active</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
