import React from 'react';
import { ArrowRight, CalendarDays, Newspaper, Radio, Trophy, Users } from 'lucide-react';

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
  'fixtures-live': {
    eyebrow: 'Live fixtures',
    title: 'Every live match, together',
    text: 'Jump into current matches and follow the action ball by ball.',
    icon: Radio,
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
        <a
          href="/news"
          onClick={(event) => navigate(event, 'news')}
          className="app-side-banner app-side-banner--secondary app-side-banner--news"
        >
          <div className="app-side-banner__glow" aria-hidden="true" />
          <div className="app-side-banner__topline">
            <span>Cricket desk</span>
            <Newspaper className="h-4 w-4" />
          </div>
          <div className="app-side-banner__content">
            <h2>News beyond the score</h2>
            <p>Reports, analysis and the biggest moments from around cricket.</p>
          </div>
          <span className="app-side-banner__action">
            Read latest news
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </a>
        <a
          href="/players"
          onClick={(event) => navigate(event, 'players')}
          className="app-side-banner app-side-banner--secondary app-side-banner--players"
        >
          <div className="app-side-banner__glow" aria-hidden="true" />
          <div className="app-side-banner__topline">
            <span>Player watch</span>
            <Users className="h-4 w-4" />
          </div>
          <div className="app-side-banner__content">
            <h2>Meet the stars</h2>
            <p>Explore player profiles, squads and career stats.</p>
          </div>
          <span className="app-side-banner__action">
            Browse players
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </a>
      </aside>

      <div className="app-content-main">{children}</div>

      <aside className="app-side-rail app-side-rail--right" aria-label="Match day statistics">
        <div className="app-side-banner app-side-banner--right">
          <div className="app-side-banner__glow" aria-hidden="true" />
          <div className="app-side-banner__topline">
            <span>{today}</span>
            <Trophy className="h-4 w-4" />
          </div>
          <div className="app-side-banner__stats">
            <a
              href="/fixtures/live"
              onClick={(event) => navigate(event, 'fixtures-live')}
              aria-label={`View ${liveMatchCount} live matches`}
            >
              <strong>{liveMatchCount}</strong>
              <span>Live</span>
            </a>
            <a
              href="/schedule"
              onClick={(event) => navigate(event, 'schedule')}
              aria-label={`View ${upcomingMatchCount} upcoming matches`}
            >
              <strong>{upcomingMatchCount}</strong>
              <span>Upcoming</span>
            </a>
            <a
              href="/series"
              onClick={(event) => navigate(event, 'series')}
              aria-label={`View ${seriesCount} series`}
            >
              <strong>{seriesCount}</strong>
              <span>Series</span>
            </a>
          </div>
          <div className="app-side-banner__content">
            <h2>Your cricket, one view</h2>
            <p>Scores, series and stories curated for match day.</p>
          </div>
          <a
            href="/series"
            onClick={(event) => navigate(event, 'series')}
            className="app-side-banner__action"
          >
            Explore series
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <a
          href="/schedule"
          onClick={(event) => navigate(event, 'schedule')}
          className="app-side-banner app-side-banner--secondary app-side-banner--calendar"
        >
          <div className="app-side-banner__glow" aria-hidden="true" />
          <div className="app-side-banner__topline">
            <span>Match calendar</span>
            <CalendarDays className="h-4 w-4" />
          </div>
          <div className="app-side-banner__content">
            <h2>Upcoming fixtures</h2>
            <p>{upcomingMatchCount} matches are queued for match day.</p>
          </div>
          <span className="app-side-banner__action">
            View schedule
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </a>
        <a
          href="/rankings"
          onClick={(event) => navigate(event, 'rankings')}
          className="app-side-banner app-side-banner--secondary app-side-banner--rankings"
        >
          <div className="app-side-banner__glow" aria-hidden="true" />
          <div className="app-side-banner__topline">
            <span>ICC rankings</span>
            <Trophy className="h-4 w-4" />
          </div>
          <div className="app-side-banner__content">
            <h2>World rankings</h2>
            <p>Track the leading teams and players across every format.</p>
          </div>
          <span className="app-side-banner__action">
            Check rankings
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </a>
      </aside>
    </div>
  );
}
