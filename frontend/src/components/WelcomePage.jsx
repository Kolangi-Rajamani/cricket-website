import React from 'react';
import { Activity, ArrowRight, Newspaper, Trophy, Users } from 'lucide-react';

const features = [
  {
    icon: Activity,
    tab: 'matches',
    eyebrow: 'BALL BY BALL',
    title: 'Every run. Every moment.',
    detail: 'Follow live scores and match action as it happens.',
  },
  {
    icon: Trophy,
    tab: 'rankings',
    eyebrow: 'THE BIG PICTURE',
    title: 'The game beyond the boundary.',
    detail: 'Explore international team standings and player rankings.',
  },
  {
    icon: Newspaper,
    tab: 'news',
    eyebrow: 'IN THE NEWS',
    title: 'Stay in the cricket conversation.',
    detail: 'Catch up on the latest headlines and cricket updates.',
  },
  {
    icon: Users,
    tab: 'players',
    eyebrow: 'MEET THE PLAYERS',
    title: 'Get to know the stars.',
    detail: 'Browse international squads and player profiles.',
  },
];

export default function WelcomePage({ onEnter, onNavigate, onNavigateLive }) {
  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-[#07140f] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=2400&q=85')",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06130f]/95 via-[#06130f]/75 to-[#06130f]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07140f] via-transparent to-black/20"
      />

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#009270] text-lg font-black shadow-lg shadow-emerald-950/40">
            cb
          </div>
          <div>
            <div className="text-xl font-black tracking-tight sm:text-2xl">
              cric<span className="text-[#21c997]">buzz</span>
            </div>
            <div className="-mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-100/70">
              Cricket pulse
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <nav aria-label="Explore Cricbuzz" className="hidden items-center gap-1 sm:flex">
            {[
              { tab: 'matches', label: 'Live Scores' },
              { tab: 'news', label: 'News' },
              { tab: 'rankings', label: 'Rankings' },
              { tab: 'players', label: 'Players' },
            ].map(({ tab, label }) => (
              <button
                key={tab}
                type="button"
                onClick={() => onNavigate(tab)}
                className="rounded-lg px-2 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 sm:px-3"
              >
                {label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={onNavigateLive}
            aria-label="Live cricket, all in one place"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-2 text-[10px] font-bold tracking-wider text-white/90 backdrop-blur transition hover:border-emerald-300/50 hover:bg-emerald-950/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 sm:px-4 sm:text-xs"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-400" />
            <span className="sm:hidden">LIVE</span>
            <span className="hidden sm:inline">LIVE CRICKET, ALL IN ONE PLACE</span>
          </button>
        </div>
      </header>

      <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-12 pt-8 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <button
            type="button"
            onClick={onEnter}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-950/40 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-200 backdrop-blur transition hover:border-emerald-300/60 hover:bg-emerald-900/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#21c997]" />
            The game starts here
          </button>
          <h1 className="text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            Welcome to
            <span className="block text-[#35d5a4]">Cricbuzz Clone.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
            Your front-row seat to the world of cricket. Get closer to the live
            action, the biggest stories, and everything in between.
          </p>
          <button
            type="button"
            onClick={onEnter}
            className="group mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#009270] px-7 py-4 text-sm font-extrabold tracking-wide text-white shadow-xl shadow-emerald-950/40 transition hover:-translate-y-0.5 hover:bg-[#00a77f] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07140f]"
          >
            GO HOME PAGE
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:mt-16">
          {features.map(({ icon: Icon, tab, eyebrow, title, detail }) => (
            <button
              key={eyebrow}
              type="button"
              onClick={() => onNavigate(tab)}
              className="group rounded-2xl border border-white/15 bg-[#07140f]/55 p-5 text-left shadow-lg backdrop-blur-md transition hover:-translate-y-1 hover:border-emerald-300/50 hover:bg-[#0b211a]/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 sm:p-6"
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-[10px] font-extrabold tracking-[0.2em] text-emerald-300">
                {eyebrow}
              </p>
              <h2 className="mt-2 text-lg font-bold text-white transition group-hover:text-emerald-100">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">{detail}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-emerald-300">
                Explore section <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </section>

      <footer className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 pb-6 text-xs text-slate-300/80 sm:px-8 lg:px-12">
        <span>Made for the love of cricket.</span>
        <span className="hidden sm:inline">Live scores · News · Rankings</span>
      </footer>
    </main>
  );
}

