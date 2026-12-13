import React from 'react';
import { ShieldAlert, Award, Users, Newspaper, Activity, Sparkles, CalendarDays, Trophy } from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  onNavigateHome,
  liveMatchCount = 2,
  upcomingMatchCount = 0,
  matchCount = 0,
  featuredMatch,
  matchFilter = 'ALL',
  onMatchFilterChange,
  isSimulating,
  isAdmin = false,
  onOpenAdmin,
  onAdminLogout,
  onToggleSimulation,
}) {
  const navItems = [
    { id: 'matches', label: 'Live Scores', icon: Activity, badge: `${liveMatchCount} LIVE` },
    { id: 'fixtures', label: 'Fixtures', icon: CalendarDays },
    { id: 'series', label: 'Series', icon: Trophy },
    { id: 'news', label: 'News & Stories', icon: Newspaper },
    { id: 'rankings', label: 'ICC Rankings', icon: Award },
    { id: 'players', label: 'Players & Stats', icon: Users },
    ...(isAdmin ? [{ id: 'admin', label: 'Admin Console', icon: ShieldAlert, highlight: true }] : []),
  ];
  const quickFilters = [
    { id: 'ALL', label: 'All matches', count: matchCount },
    { id: 'LIVE', label: 'Live now', count: liveMatchCount },
    { id: 'UPCOMING', label: 'Upcoming', count: upcomingMatchCount },
    { id: 'T20', label: 'T20' },
    { id: 'ODI', label: 'ODI' },
    { id: 'TEST', label: 'Test' },
  ];
  const isLive = featuredMatch?.status === 'LIVE';

  return (
    <header className="app-navbar sticky top-0 z-40 bg-[#0e1e25] border-b border-[#1b2f3c] shadow-lg">
      <div className="bg-[#009270] text-white px-4 py-1.5 text-xs font-medium flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5">
              <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-red-400 animate-ping' : 'bg-emerald-100'}`}></span>
              <span className="font-semibold tracking-wide uppercase text-[11px]">
                {isLive
                  ? featuredMatch.isDemo ? 'Live Demo Simulation' : 'Match Centre Live'
                  : 'Your cricket, all in one place'}
              </span>
            </span>
            <span className="hidden sm:inline text-emerald-100">|</span>
            <span className="hidden sm:inline text-emerald-100">
              {isLive
                ? `${featuredMatch.teamA?.shortName || featuredMatch.teamA?.name || 'Team A'} ${featuredMatch.teamA?.score || ''} vs ${featuredMatch.teamB?.shortName || featuredMatch.teamB?.name || 'Team B'} ${featuredMatch.teamB?.score || ''}`
                : 'Scores, stories and the moments that matter'}
            </span>
          </div>

          <div className="flex items-center space-x-3">
            {onToggleSimulation && featuredMatch?.isDemo && isLive && (
              <button
                onClick={onToggleSimulation}
                className={`flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition ${
                  isSimulating
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-emerald-900/60 hover:bg-emerald-900 text-white'
                }`}
                title="Run or stop the demo match simulation"
              >
                <Sparkles className="w-3 h-3" />
                <span>{isSimulating ? 'Demo Sim: Active' : 'Start Demo Sim'}</span>
              </button>
            )}
            <span className="hidden md:inline text-emerald-200 text-[11px]"></span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="app-navbar-content max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div className="flex items-center space-x-8">
            <button 
              type="button"
              onClick={onNavigateHome || (() => setActiveTab('matches'))}
              aria-label="Go to CrickPulse home"
              className="flex items-center space-x-2.5 group text-left"
            >
              <div className="w-9 h-9 rounded-lg bg-[#009270] flex items-center justify-center font-black text-xl text-white shadow-md group-hover:bg-[#00a676] transition">
                cp
              </div>
              <div>
                <span className="text-2xl font-black tracking-tight text-white group-hover:text-emerald-400 transition">
                  Crick<span className="text-[#60a5fa]">Pulse</span>
                </span>
              </div>
            </button>

            {/* Desktop Nav Links */}
            <nav aria-label="Main navigation" className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id
                  || (item.id === 'fixtures' && (activeTab === 'fixtures-live' || activeTab === 'schedule'))
                  || (item.id === 'matches' && activeTab === 'matches');
                return (
                  <a
                    key={item.id}
                  href={`/${item.id}`}
                  onClick={(event) => {
                    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    setActiveTab(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                    className={`app-primary-nav-link flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                      item.highlight 
                        ? isActive
                          ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                          : 'bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-500/30'
                        : isActive
                          ? 'bg-[#1b2f3c] text-emerald-400 font-semibold border-b-2 border-[#009270]'
                          : 'text-slate-300 hover:text-white hover:bg-[#152530]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="text-[10px] bg-red-500/20 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded font-bold">
                        {item.badge}
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Right Action Area */}
          <div className="flex items-center space-x-3">
            <button
              onClick={isAdmin ? onAdminLogout : onOpenAdmin}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold shadow"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{isAdmin ? 'Log out' : 'Admin login'}</span>
            </button>
          </div>
        </div>

        <nav aria-label="Mobile main navigation" className="app-mobile-nav lg:hidden flex items-center space-x-2 overflow-x-auto py-2 border-t border-[#1b2f3c] text-xs">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id
              || (item.id === 'fixtures' && (activeTab === 'fixtures-live' || activeTab === 'schedule'))
              || (item.id === 'matches' && activeTab === 'matches');
            return (
              <a
                key={item.id}
                href={`/${item.id}`}
                onClick={(event) => {
                  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  setActiveTab(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full whitespace-nowrap transition ${
                  isActive
                    ? 'bg-[#009270] text-white font-semibold'
                    : 'bg-[#152530] text-slate-300 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <nav aria-label="Quick match filters" className="app-quick-nav flex items-center gap-2 overflow-x-auto border-t px-4 py-2.5 sm:px-6">
          <span className="mr-1 hidden shrink-0 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400 sm:inline">
            Quick scores
          </span>
          {quickFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => onMatchFilterChange?.(filter.id)}
              aria-pressed={activeTab === 'matches' && matchFilter === filter.id}
              className="app-quick-nav-link inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition"
            >
              {filter.id === 'LIVE' && <span className="h-1.5 w-1.5 rounded-full bg-red-500" />}
              <span>{filter.label}</span>
              {typeof filter.count === 'number' && (
                <span className="app-quick-nav-count rounded-full px-1.5 py-0.5 text-[10px] leading-none">{filter.count}</span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
