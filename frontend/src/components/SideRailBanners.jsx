import React from 'react';
import { ArrowRight, CalendarDays, Radio, Trophy } from 'lucide-react';

const pageCopy = {
  matches: {
    eyebrow: 'Live cricket',
    title: 'Every ball, in real time',
    text: 'Follow live scores and match momentum as it happens.',
    icon: Radio,
  },
  schedule: {
    eyebrow: 'Match calendar',
    title: 'Plan the perfect match day',
    text: 'Fixtures, venues and start times in one polished schedule.',
    icon: CalendarDays,
  },
  fixtures: {
    eyebrow: 'Fixtures',
    title: 'Every match, every date',
    text: 'Browse upcoming fixtures, formats, venues and match start times.',
    icon: CalendarDays,
  },
  series: {
    eyebrow: 'Series centre',
    title: 'Follow the biggest contests',
    text: 'Explore tournaments, live action and latest results.',
    icon: Trophy,
  },
  news: {
    eyebrow: 'Cricket desk',
    title: 'Stories beyond the score',
    text: 'Breaking news, analysis and moments from around the world.',
    icon: Trophy,
  },
  rankings: {
    eyebrow: 'ICC rankings',
    title: 'See who rules the game',
    text: 'Team and player rankings, all in one place.',
    icon: Trophy,
  },
  players: {
    eyebrow: 'Player watch',
    title: 'Meet the stars',
    text: 'National squads and complete career profiles.',
    icon: Trophy,
  },
  admin: {
    eyebrow: 'Control room',
    title: 'Run the match',
    text: 'Manage fixtures, players and live match coverage.',
    icon: Trophy,
  },
};

export default function SideRailBanners({
  activeTab,
  liveMatchCount = 0,
  upcomingMatchCount = 0,
  seriesCount = 0,
  featuredMatch,
  onNavigate,
  children,
}) {
  const copy = pageCopy[activeTab] || pageCopy.matches;
  const Icon = copy.icon;
  const teamA = featuredMatch?.teamA?.shortName || featuredMatch?.teamA?.name;
  const teamB = featuredMatch?.teamB?.shortName || featuredMatch?.teamB?.name;
  const today = new Intl.DateTimeFormat('en', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(new Date());

  const navigate = (event, tab) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(tab);
  };

  return (
    <div className="app-content-layout">
      <aside className="app-side-rail app-side-rail--left" aria-label="Cricket shortcuts">
        <a
          href={activeTab === 'matches' ? '/schedule' : '/matches'}
          onClick={(event) => navigate(event, activeTab === 'matches' ? 'schedule' : 'matches')}
          className="app-side-banner app-side-banner--left"
        >
          <div className="app-side-banner__glow" aria-hidden="true" />
          <div className="app-side-banner__topline">
            <span className="app-side-banner__pulse">
              {featuredMatch?.status === 'LIVE' && <span aria-hidden="true" />}
              {copy.eyebrow}
            </span>
            <Icon className="h-4 w-4" />
          </div>
          <div className="app-side-banner__content">
            <h2>{copy.title}</h2>
            <p>{copy.text}</p>
          </div>
          {featuredMatch && (
            <div className="app-side-banner__match">
              <span>{teamA || 'Team A'}</span>
              <strong>vs</strong>
              <span>{teamB || 'Team B'}</span>
            </div>
          )}
          <span className="app-side-banner__action">
            {activeTab === 'matches' ? 'View schedule' : 'Open live scores'}
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </a>
      </aside>

      <div className="app-content-main">{children}</div>

      <aside className="app-side-rail app-side-rail--right" aria-label="Match day statistics">
        <a
          href="/series"
          onClick={(event) => navigate(event, 'series')}
          className="app-side-banner app-side-banner--right"
        >
          <div className="app-side-banner__glow" aria-hidden="true" />
          <div className="app-side-banner__topline">
            <span>{today}</span>
            <Trophy className="h-4 w-4" />
          </div>
          <div className="app-side-banner__stats">
            <div>
              <strong>{liveMatchCount}</strong>
              <span>Live</span>
            </div>
            <div>
              <strong>{upcomingMatchCount}</strong>
              <span>Upcoming</span>
            </div>
            <div>
              <strong>{seriesCount}</strong>
              <span>Series</span>
            </div>
          </div>
          <div className="app-side-banner__content">
            <h2>Your cricket, one view</h2>
            <p>Scores, series and stories curated for match day.</p>
          </div>
          <span className="app-side-banner__action">
            Explore series
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </a>
      </aside>
    </div>
  );
}
