import React from 'react';
import { ArrowRight, CalendarDays, MapPin, Radio, Trophy } from 'lucide-react';

const formatDate = (date) => date || 'Date to be confirmed';

function MatchCard({ match, onSelectMatch }) {
  const teams = `${match.teamA?.name || 'TBC'} vs ${match.teamB?.name || 'TBC'}`;

  return (
    <button
      type="button"
      onClick={() => onSelectMatch(match)}
      aria-label={`Open match centre for ${teams}${match.series ? ` in ${match.series}` : ''}`}
      title={`Open match centre for ${teams}`}
      className="cricket-match-card group w-full rounded-xl border border-[#203746] bg-[#10232d] p-4 text-left transition hover:border-emerald-500/50 hover:bg-[#142d38]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
          {match.matchFormat || 'International'}
        </span>
        <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
          match.status === 'LIVE'
            ? 'bg-red-500/15 text-red-300'
            : match.status === 'COMPLETED'
              ? 'bg-slate-700/70 text-slate-300'
              : 'bg-sky-500/15 text-sky-300'
        }`}>
          {match.status === 'LIVE' ? 'LIVE NOW' : match.status === 'COMPLETED' ? 'RESULT' : 'UPCOMING'}
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-extrabold text-white">
            {match.teamA?.name || 'TBC'} <span className="font-medium text-slate-500">vs</span> {match.teamB?.name || 'TBC'}
          </p>
          <p className="mt-1 truncate text-xs text-slate-400">{match.series}</p>
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 text-emerald-400 transition group-hover:translate-x-1" />
      </div>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-[#203746] pt-3 text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" />{formatDate(match.date)}{match.time ? ` · ${match.time}` : ''}</span>
        {match.venue && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{match.venue}</span>}
      </div>
      {(match.statusNote || match.teamA?.score || match.teamB?.score) && (
        <p className="mt-3 text-xs font-medium text-amber-200/90">
          {match.statusNote || `${match.teamA?.score || 'Yet to bat'} · ${match.teamB?.score || 'Yet to bat'}`}
        </p>
      )}
    </button>
  );
}

export default function CricketHub({ view, matches = [], onSelectMatch, onNavigate, onNavigateLive }) {
  const isSchedule = view === 'schedule';
  const groups = [...matches.reduce((series, match) => {
    const name = match.series || 'Other fixtures';
    const group = series.get(name) || [];
    group.push(match);
    series.set(name, group);
    return series;
  }, new Map())].sort(([nameA], [nameB]) => nameA.localeCompare(nameB));

  const fixtures = [...matches].sort((a, b) => {
    const dateA = Date.parse(a.date);
    const dateB = Date.parse(b.date);
    return Number.isNaN(dateA) || Number.isNaN(dateB) ? 0 : dateA - dateB;
  });
  const liveMatches = matches.filter((match) => match.status === 'LIVE');
  const upcomingMatches = matches.filter((match) => match.status === 'UPCOMING');
  const completedMatches = matches.filter((match) => match.status === 'COMPLETED');

  const handleLiveClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigateLive ? onNavigateLive() : onNavigate('matches');
  };

  return (
    <div className={`cricket-hub-page cricket-hub-page--${view} mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6`}>
      <section className="cricket-hub-hero relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-[#102720] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&q=80')" }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#071a14] via-[#071a14]/90 to-[#071a14]/35" />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-950/60 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-200">
            <Trophy className="h-3.5 w-3.5" /> The cricket calendar
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
            {isSchedule ? 'Every fixture. One place.' : 'Follow every series.'}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200">
            {isSchedule
              ? 'Plan your match day with upcoming fixtures, start times, venues, formats, and links to each match centre.'
              : 'Explore tournaments and international series, see what is live, and jump straight into the scorecards.'}
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
            <a
              href="/matches"
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onNavigate('matches');
              }}
              className="rounded-lg bg-[#009270] px-4 py-2 text-white transition hover:bg-[#00a676]"
            >
              Live scores <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
            </a>
            <a
              href={`/${isSchedule ? 'series' : 'schedule'}`}
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onNavigate(isSchedule ? 'series' : 'schedule');
              }}
              className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-white transition hover:bg-white/10"
            >
              {isSchedule ? 'Browse series' : 'View schedule'} <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
            </a>
          </div>
        </div>
        <div className="relative mt-7 grid max-w-xl grid-cols-3 gap-2 sm:mt-0 sm:absolute sm:bottom-7 sm:right-7 sm:w-80">
          {[
            { label: 'Fixtures', value: matches.length },
            { label: 'Live', value: matches.filter((match) => match.status === 'LIVE').length },
            { label: 'Series', value: groups.length },
          ].map((stat) => (
            <div key={stat.label} className="cricket-hub-stat rounded-xl border border-white/10 bg-black/25 px-3 py-2.5 backdrop-blur-sm">
              <p className="text-lg font-black text-white">{stat.value}</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <nav aria-label={`${isSchedule ? 'Schedule' : 'Series'} quick links`} className="grid gap-3 md:grid-cols-3">
        {[
          {
            id: 'fixtures',
            href: '/fixtures',
            label: 'Fixtures',
            count: fixtures.length,
            description: `${upcomingMatches.length} upcoming · ${completedMatches.length} finished`,
            icon: CalendarDays,
            target: 'fixtures',
          },
          {
            id: 'live',
            href: '/matches',
            label: 'Live matches',
            count: liveMatches.length,
            description: liveMatches.length ? 'Follow ball-by-ball action now' : 'No live match at the moment',
            icon: Radio,
            target: 'matches',
          },
          {
            id: 'series',
            href: '/series',
            label: 'Series',
            count: groups.length,
            description: `${groups.length} ${groups.length === 1 ? 'competition' : 'competitions'} in the current calendar`,
            icon: Trophy,
            target: 'series',
          },
        ].map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.id}
              href={link.href}
              onClick={link.id === 'live'
                ? handleLiveClick
                : (event) => {
                    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    onNavigate(link.target);
                  }}
              className="group flex items-start gap-3 rounded-xl border border-[#203746] bg-[#142833] p-4 transition hover:border-emerald-500/50 hover:bg-[#17333e]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-300">
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-bold text-white">{link.label}</span>
                  <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-300">{link.count}</span>
                </span>
                <span className="mt-1 block text-xs leading-5 text-slate-400">{link.description}</span>
              </span>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition group-hover:translate-x-1 group-hover:text-emerald-300" />
            </a>
          );
        })}
      </nav>

      {isSchedule ? (
        <section className="cricket-hub-list">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-lg font-black text-white">Matches & fixtures</h2>
              <p className="mt-1 text-xs text-slate-400">Select any fixture to open its match centre and scorecard.</p>
            </div>
            <span className="text-xs font-semibold text-slate-400">{fixtures.length} matches</span>
          </div>
          {fixtures.length ? (
            <div className="grid gap-3 lg:grid-cols-2">
              {fixtures.map((match) => <MatchCard key={match._id || match.id} match={match} onSelectMatch={onSelectMatch} />)}
            </div>
          ) : (
            <p className="rounded-xl border border-[#203746] bg-[#142833] px-4 py-6 text-sm text-slate-300">No fixtures are available right now. Check back soon for the next match schedule.</p>
          )}
        </section>
      ) : (
        <section className="cricket-hub-list">
          <div className="mb-4">
            <h2 className="text-lg font-black text-white">Series & tournaments</h2>
            <p className="mt-1 text-xs text-slate-400">A quick guide to the competitions in the current cricket calendar.</p>
          </div>
          {groups.length ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {groups.map(([name, seriesMatches]) => {
                const liveCount = seriesMatches.filter((match) => match.status === 'LIVE').length;
                const upcomingCount = seriesMatches.filter((match) => match.status === 'UPCOMING').length;
                const completedCount = seriesMatches.filter((match) => match.status === 'COMPLETED').length;
                const featuredMatch = seriesMatches.find((match) => match.status === 'LIVE') || seriesMatches[0];
                const actionLabel = liveCount
                  ? 'Open live match centre'
                  : featuredMatch.status === 'UPCOMING'
                    ? 'Open next match centre'
                    : 'Open latest result';
                const matchTeams = `${featuredMatch.teamA?.name || 'TBC'} vs ${featuredMatch.teamB?.name || 'TBC'}`;
                const formats = [...new Set(seriesMatches.map((match) => match.matchFormat).filter(Boolean))];
                const venues = [...new Set(seriesMatches.map((match) => match.venue).filter(Boolean))];
                return (
                  <article key={name} className="cricket-series-card rounded-2xl border border-[#203746] bg-[#142833] p-5 shadow-lg">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300">Series guide</p>
                        <h3 className="mt-2 text-base font-black text-white">{name}</h3>
                      </div>
                      <Trophy className="h-5 w-5 shrink-0 text-amber-300" />
                    </div>
                    <p className="mt-2 text-xs text-slate-400">
                      {seriesMatches.length} {seriesMatches.length === 1 ? 'match' : 'matches'} · {formats.join(' / ') || 'International cricket'}
                    </p>
                    <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-[#0f2029] p-3 text-center">
                      <div>
                        <p className={`text-sm font-black ${liveCount ? 'text-red-300' : 'text-slate-300'}`}>{liveCount}</p>
                        <p className="text-[9px] uppercase tracking-wider text-slate-500">Live</p>
                      </div>
                      <div>
                        <p className="text-sm font-black text-sky-300">{upcomingCount}</p>
                        <p className="text-[9px] uppercase tracking-wider text-slate-500">Upcoming</p>
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-300">{completedCount}</p>
                        <p className="text-[9px] uppercase tracking-wider text-slate-500">Finished</p>
                      </div>
                    </div>
                    <div className="mt-3 space-y-2 text-xs text-slate-400">
                      <p className="truncate"><span className="font-semibold text-slate-300">Featured match:</span> {matchTeams}</p>
                      {featuredMatch.date && (
                        <p className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-slate-500" />{featuredMatch.date}{featuredMatch.time ? ` · ${featuredMatch.time}` : ''}</p>
                      )}
                      {venues.length > 0 && (
                        <p className="inline-flex items-center gap-1.5 truncate"><MapPin className="h-3.5 w-3.5 shrink-0 text-slate-500" /><span className="truncate">{venues.join(' · ')}</span></p>
                      )}
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#203746] pt-3">
                      <span className={`text-xs font-semibold ${liveCount ? 'text-red-300' : 'text-slate-400'}`}>
                        {liveCount ? `${liveCount} live now` : 'Scores and fixtures'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate('matches');
                          onSelectMatch(featuredMatch);
                        }}
                        aria-label={`${actionLabel}: ${matchTeams} in ${name}`}
                        title={`${actionLabel}: ${matchTeams}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 hover:text-emerald-200"
                      >
                        {actionLabel} <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="rounded-xl border border-[#203746] bg-[#142833] px-4 py-6 text-sm text-slate-300">Series information will appear here when the cricket schedule is available.</p>
          )}
        </section>
      )}
    </div>
  );
}
