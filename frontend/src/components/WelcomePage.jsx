import React, { useEffect, useState } from 'react';
import { Activity, ArrowRight, Newspaper, Trophy, Users, CalendarDays, TrendingUp } from 'lucide-react';

const WELCOME_IMAGES = [
  '/images/welcome/live-batting.jpg',
  '/images/welcome/schedule-banner.jpg',
  '/images/welcome/schedule-stadium.jpg',
  '/images/welcome/series-trophy.jpg',
  '/images/welcome/rankings-team.jpg',
  '/images/welcome/news-match.jpg',
  '/images/players/shadab-khan.png',
];

const features = [
  {
    icon: Activity,
    tab: 'matches',
    eyebrow: 'BALL BY BALL',
    title: 'Every run. Every moment.',
    detail: 'Follow ongoing matches with live scores, match updates, and scorecards.',
    linkLabel: 'View live scores',
    image: '/images/welcome/live-batting.jpg',
  },
  {
    icon: CalendarDays,
    tab: 'fixtures',
    eyebrow: 'PLAN YOUR MATCH DAY',
    title: 'What’s coming up next?',
    detail: 'Find fixtures, venues, start times, and match formats in one place.',
    linkLabel: 'Explore schedule',
    image: '/images/welcome/schedule-stadium.jpg',
  },
  {
    icon: Trophy,
    tab: 'series',
    eyebrow: 'FOLLOW THE SERIES',
    title: 'Every tour and tournament.',
    detail: 'Keep track of the competitions shaping the cricket calendar.',
    linkLabel: 'Browse series',
    image: '/images/welcome/series-trophy.jpg',
  },
  {
    icon: Trophy,
    tab: 'rankings',
    eyebrow: 'THE BIG PICTURE',
    title: 'The game beyond the boundary.',
    detail: 'Compare international team standings and player rankings across formats.',
    linkLabel: 'View rankings',
    image: '/images/welcome/rankings-team.jpg',
  },
  {
    icon: Newspaper,
    tab: 'news',
    eyebrow: 'IN THE NEWS',
    title: 'Stay in the cricket conversation.',
    detail: 'Read the latest cricket headlines, match reports, and analysis.',
    linkLabel: 'Read cricket stories',
    image: '/images/welcome/news-match.jpg',
  },
  {
    icon: Users,
    tab: 'players',
    eyebrow: 'MEET THE PLAYERS',
    title: 'Get to know the stars.',
    detail: 'Browse international squads and player profiles.',
    linkLabel: 'Explore players',
    image: '/images/players/shadab-khan.png',
  },
];

export default function WelcomePage({ onEnter, onNavigate }) {
  const [imageCycle, setImageCycle] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setImageCycle((cycle) => (cycle + 1) % WELCOME_IMAGES.length);
    }, 15000);

    return () => window.clearInterval(intervalId);
  }, []);

  const getCardImage = (image) => {
    const startingIndex = WELCOME_IMAGES.indexOf(image);
    return WELCOME_IMAGES[(Math.max(startingIndex, 0) + imageCycle) % WELCOME_IMAGES.length];
  };

  return (
    <main className="welcome-page relative isolate flex flex-1 flex-col overflow-clip bg-[#07140f] text-white">
      <div
        aria-hidden="true"
        className="welcome-backdrop absolute inset-0 -z-20 bg-cover bg-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06130f]/95 via-[#06130f]/75 to-[#06130f]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07140f] via-transparent to-black/20"
      />

      <section className="welcome-hero relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-12 pt-8 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <button
            type="button"
            onClick={onEnter}
            className="welcome-hero-badge mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-950/40 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-200 backdrop-blur transition hover:border-emerald-300/60 hover:bg-emerald-900/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#21c997]" />
            The game starts here
          </button>
          <h1 className="welcome-hero-title text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            Welcome to
            <span className="block text-[#60a5fa]">CrickPulse.</span>
          </h1>
          <p className="welcome-hero-copy mt-6 max-w-xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
            Your front-row seat to the world of cricket. Get closer to the live
            action, the biggest stories, and everything in between.
          </p>
          <button
            type="button"
            onClick={onEnter}
            className="welcome-hero-cta group mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#009270] px-7 py-4 text-sm font-extrabold tracking-wide text-white shadow-xl shadow-emerald-950/40 transition hover:-translate-y-0.5 hover:bg-[#00a77f] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07140f]"
          >
            GO HOME PAGE
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="welcome-banners mt-12 grid gap-3 lg:grid-cols-2">
          <a
            href="/fixtures"
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onNavigate('schedule');
            }}
            className="welcome-banner welcome-banner--schedule group relative flex min-h-36 flex-col items-stretch justify-between gap-4 overflow-hidden rounded-2xl border border-sky-200/20 p-5 text-left transition hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-200 sm:flex-row sm:items-center sm:p-6"
          >
            <div className="relative z-10 max-w-md">
              <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-sky-200">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Your next match day
              </span>
              <h2 className="mt-2 text-xl font-black text-white sm:text-2xl">The cricket calendar, covered.</h2>
              <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-sky-200">
                Explore the schedule <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
            <img
              src={getCardImage('/images/welcome/schedule-banner.jpg')}
              alt=""
              aria-hidden="true"
              className="relative z-10 h-24 w-full shrink-0 rounded-xl border border-white/15 object-cover shadow-lg sm:mr-2 sm:h-28 sm:w-40"
              loading="lazy"
              decoding="async"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = '/images/welcome/schedule-stadium.jpg';
              }}
            />
          </a>
          <a
            href="/rankings"
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onNavigate('rankings');
            }}
            className="welcome-banner welcome-banner--rankings group relative flex min-h-36 flex-col items-stretch justify-between gap-4 overflow-hidden rounded-2xl border border-amber-200/20 p-5 text-left transition hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 sm:flex-row sm:items-center sm:p-6"
          >
            <div className="relative z-10 max-w-md">
              <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-200">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                The race to number one
              </span>
              <h2 className="mt-2 text-xl font-black text-white sm:text-2xl">See who rules every format.</h2>
              <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-amber-200">
                View ICC rankings <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
            <img
              src={getCardImage('/images/welcome/rankings-team.jpg')}
              alt=""
              aria-hidden="true"
              className="relative z-10 h-24 w-full shrink-0 rounded-xl border border-white/15 object-cover shadow-lg sm:mr-2 sm:h-28 sm:w-40"
              loading="lazy"
              decoding="async"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = '/images/welcome/series-trophy.jpg';
              }}
            />
          </a>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-10">
          {features.map(({ icon: Icon, tab, eyebrow, title, detail, linkLabel, image }) => (
            <a
              key={eyebrow}
              href={`/${tab}`}
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onNavigate(tab);
              }}
              className="welcome-feature-card group block overflow-hidden rounded-2xl border border-white/15 bg-[#07140f]/75 text-left shadow-lg backdrop-blur-md transition hover:-translate-y-1 hover:border-emerald-300/50 hover:bg-[#0b211a]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <div className="relative h-32 overflow-hidden sm:h-36">
                <img
                  src={getCardImage(image)}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#07140f]/55 to-transparent" />
              </div>
              <div className="p-5 sm:p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-[10px] font-extrabold tracking-[0.2em] text-emerald-300">
                  {eyebrow}
                </p>
                <h2 className="mt-2 text-lg font-bold text-white transition group-hover:text-emerald-100">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">{detail}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-emerald-300">
                  {linkLabel} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <footer className="welcome-footer relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pb-6 text-xs text-slate-300/80 sm:px-8 lg:px-12">
        <span>Made for the love of cricket.</span>
        <a
          href="/images/welcome/attribution.json"
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-white focus:outline-none focus-visible:underline"
        >
          Image credits
        </a>
        <span className="hidden sm:inline">Live scores · News · Rankings</span>
      </footer>
    </main>
  );
}

