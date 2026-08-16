'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  MapPin,
  LayoutDashboard,
  PlusCircle,
  FileCheck,
  TrendingUp,
  Users2,
  BookMarked,
  Star,
  CreditCard,
  ShieldAlert,
  LogOut
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' }),
    });
    router.push('/login');
  };

  const navItems = [
    { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { label: 'New Audit', href: '/dashboard/audits/new', icon: PlusCircle },
    { label: 'My Audits', href: '/dashboard/audits', icon: FileCheck },
    { label: 'Local Rankings', href: '/dashboard/rankings', icon: TrendingUp },
    { label: 'Competitors', href: '/dashboard/competitors', icon: Users2 },
    { label: 'Citations', href: '/dashboard/citations', icon: BookMarked },
    { label: 'Reviews', href: '/dashboard/reviews', icon: Star },
    { label: 'Billing & Plan', href: '/dashboard/billing', icon: CreditCard },
    { label: 'Admin Panel', href: '/dashboard/admin', icon: ShieldAlert },
  ];

  return (
    <div className="min-h-screen bg-[#090d16] text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#050811] border-r border-white/10 flex flex-col justify-between shrink-0 hidden md:flex">
        <div>
          <div className="h-20 px-6 flex items-center border-b border-white/10">
            <Link href="/dashboard" className="flex items-center gap-2 font-heading font-extrabold text-lg text-white">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                <MapPin className="w-4 h-4" />
              </div>
              <span>Local<span className="text-indigo-400">Rank</span></span>
            </Link>
          </div>

          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-600/15 text-indigo-300 border border-indigo-500/30 font-semibold'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-20 bg-[#090d16]/90 border-b border-white/10 px-6 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <h1 className="font-heading font-bold text-lg text-white">Dashboard Workspace</h1>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/audits/new"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs sm:text-sm px-3.5 py-2 rounded-lg shadow-lg shadow-indigo-500/20 transition-all"
            >
              + Create Audit
            </Link>
          </div>
        </header>

        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
