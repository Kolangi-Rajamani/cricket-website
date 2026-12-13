import React, { useState, useEffect, useCallback } from 'react';

import Navbar from './components/Navbar.jsx';
import MatchTicker from './components/MatchTicker.jsx';
import MatchCenterModal from './components/MatchCenterModal.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import WelcomePage from './components/WelcomePage.jsx';
import PlayersDirectory from './components/PlayersDirectory.jsx';
import PlayerProfileModal from './components/PlayerProfileModal.jsx';
import RankingsView from './components/RankingsView.jsx';
import NewsSection from './components/NewsSection.jsx';
import Footer from './components/Footer.jsx';
import CricketHub from './components/CricketHub.jsx';
import SideRailBanners from './components/SideRailBanners.jsx';
import { Activity, ArrowRight, Flame, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react';
import { getPlayerAvatarFallback, TEAM_FLAG_FALLBACK, NEWS_COVER_FALLBACK } from './utils/fallbacks.js';

const API_BASE = '/api';
const PAGE_DATA_CACHE_KEY = 'crickpulse-page-data-v1';
const APP_TABS = ['matches', 'fixtures', 'fixtures-live', 'schedule', 'series', 'news', 'rankings', 'players', 'admin'];
const getTabFromPath = (pathname) => {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  if (normalizedPath === '/fixtures/live') return 'fixtures-live';
  return APP_TABS.find((tab) => normalizedPath === `/${tab}`) || null;
};

const readCachedPageData = () => {
  try {
    const cachedData = window.localStorage.getItem(PAGE_DATA_CACHE_KEY);
    if (!cachedData) return null;

    const parsedData = JSON.parse(cachedData);
    if (['matches', 'players', 'teams', 'news'].every((key) => Array.isArray(parsedData[key]))) {
      return parsedData;
    }

    console.warn('Ignoring invalid cached cricket page data.');
  } catch (error) {
    console.warn('Unable to read cached cricket page data:', error);
  }

  return null;
};

const cachePageData = (data) => {
  try {
    window.localStorage.setItem(PAGE_DATA_CACHE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Unable to cache cricket page data:', error);
  }
};

const TAB_PATHS = {
  'fixtures-live': '/fixtures/live',
  fixtures: '/fixtures',
  schedule: '/schedule',
  series: '/series',
};

const cleanTeamName = (name) => (
  typeof name === 'string' ? name.trim().replace(/\s+(?:11|88)$/i, '') : name
);

const getMatchId = (match) => match?._id ?? match?.id;

const normalizePlayer = (player) => ({
  ...player,
  country: cleanTeamName(player.country),
});

const normalizeTeam = (team) => (
  team
    ? { ...team, name: cleanTeamName(team.name), shortName: cleanTeamName(team.shortName) }
    : team
);

const cleanTeamReferences = (text, teams) => teams.reduce((result, team) => {
  const name = team?.name;
  const cleanName = cleanTeamName(name);
  return typeof result === 'string' && typeof name === 'string' && cleanName !== name
    ? result.split(name).join(cleanName)
    : result;
}, text);

const normalizeMatch = (match) => ({
  ...match,
  teamA: normalizeTeam(match.teamA),
  teamB: normalizeTeam(match.teamB),
  title: cleanTeamReferences(match.title, [match.teamA, match.teamB]),
  statusNote: cleanTeamReferences(match.statusNote, [match.teamA, match.teamB]),
  scorecard: match.scorecard
    ? {
        ...match.scorecard,
        inning1: match.scorecard.inning1
          ? { ...match.scorecard.inning1, team: cleanTeamName(match.scorecard.inning1.team) }
          : match.scorecard.inning1,
        inning2: match.scorecard.inning2
          ? { ...match.scorecard.inning2, team: cleanTeamName(match.scorecard.inning2.team) }
          : match.scorecard.inning2,
      }
    : match.scorecard,
});

export default function App() {
  const [activeTab, setActiveTab] = useState(() => getTabFromPath(window.location.pathname) || 'matches');
  const [showWelcomePage, setShowWelcomePage] = useState(() => window.location.pathname === '/');
  const [tickerFilter, setTickerFilter] = useState('ALL');
  const [cachedPageData] = useState(readCachedPageData);
  const [matches, setMatches] = useState(() => cachedPageData?.matches || []);
  const [players, setPlayers] = useState(() => cachedPageData?.players || []);
  const [teams, setTeams] = useState(() => cachedPageData?.teams || []);
  const [news, setNews] = useState(() => cachedPageData?.news || []);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [selectedNewsArticle, setSelectedNewsArticle] = useState(null);
  const [simulationStatus, setSimulationStatus] = useState({});
  const [simulationError, setSimulationError] = useState('');
  const [loading, setLoading] = useState(true);
  const [dataError, setDataError] = useState('');
  const [adminKey, setAdminKey] = useState('');
  const [adminKeyInput, setAdminKeyInput] = useState('');
  const [adminLoginError, setAdminLoginError] = useState('');
  const isAdmin = Boolean(adminKey);
  const liveMatches = matches.filter(match => match.status === 'LIVE');
  const featuredMatch = liveMatches.find(match => match.featured)
    || liveMatches[0]
    || matches.find(match => match.featured)
    || matches[0];
  const demoLiveMatchIds = matches
    .filter(match => match.isDemo && match.status === 'LIVE')
    .map(getMatchId)
    .filter(Boolean)
    .join(',');
  const isMatchSimulating = (match) => Boolean(simulationStatus[getMatchId(match)]);

  const navigateToTab = (tab) => {
    setShowWelcomePage(false);

    if (tab !== activeTab || showWelcomePage) {
      window.scrollTo(0, 0);
      const nextPath = TAB_PATHS[tab] || `/${tab}`;
      window.history.pushState(
        { ...(window.history.state || {}), cricbuzzTab: tab, cricbuzzWelcome: false },
        '',
        nextPath
      );
      setActiveTab(tab);
      return;
    }

    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const isWelcomePage = window.location.pathname === '/';
    const initialTab = getTabFromPath(window.location.pathname) || 'matches';
    window.history.replaceState(
      { ...(window.history.state || {}), cricbuzzTab: initialTab, cricbuzzWelcome: isWelcomePage },
      '',
      window.location.href
    );

    const handlePopState = () => {
      const tab = getTabFromPath(window.location.pathname);
      setActiveTab(tab || 'matches');
      setShowWelcomePage(window.location.pathname === '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const adminFetch = (url, options = {}) => fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      'X-Admin-Key': adminKey,
    },
  });

  useEffect(() => {
    const savedKey = window.sessionStorage.getItem('cricbuzz-admin-key');
    if (!savedKey) return undefined;

    let active = true;
    fetch(`${API_BASE}/admin/authenticate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: savedKey }),
    })
      .then(async (response) => {
        const result = await response.json();
        if (!active) return;
        if (response.ok && result.success) {
          setAdminKey(savedKey);
        } else {
          window.sessionStorage.removeItem('cricbuzz-admin-key');
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  // Load all initial data
  const fetchData = useCallback(async () => {
    try {
      const [matchesRes, playersRes, teamsRes, newsRes] = await Promise.all([
        fetch(`${API_BASE}/matches`).then(async (response) => {
          if (!response.ok) throw new Error(`Matches request failed (${response.status})`);
          return response.json();
        }),
        fetch(`${API_BASE}/players`).then(async (response) => {
          if (!response.ok) throw new Error(`Players request failed (${response.status})`);
          return response.json();
        }),
        fetch(`${API_BASE}/teams`).then(async (response) => {
          if (!response.ok) throw new Error(`Teams request failed (${response.status})`);
          return response.json();
        }),
        fetch(`${API_BASE}/news`).then(async (response) => {
          if (!response.ok) throw new Error(`News request failed (${response.status})`);
          return response.json();
        }),
      ]);

      if (![matchesRes, playersRes, teamsRes, newsRes].every((response) => response.success)) {
        throw new Error('The server returned incomplete cricket data.');
      }
      if (![matchesRes, playersRes, teamsRes, newsRes].every((response) => Array.isArray(response.data))) {
        throw new Error('The server returned cricket data in an invalid format.');
      }

      const cleanMatches = matchesRes.data.map(normalizeMatch);
      const cleanPlayers = playersRes.data.map(normalizePlayer);
      const cleanTeams = teamsRes.data.map(normalizeTeam);
      setMatches(cleanMatches);
      setPlayers(cleanPlayers);
      setTeams(cleanTeams);
      setNews(newsRes.data);
      cachePageData({
        matches: cleanMatches,
        players: cleanPlayers,
        teams: cleanTeams,
        news: newsRes.data,
      });
      setSelectedMatch(prev => {
        if (!prev) return null;
        const selectedId = getMatchId(prev);
        if (selectedId == null) return prev;
        return cleanMatches.find(match => getMatchId(match) === selectedId) || prev;
      });
      setDataError('');
    } catch (err) {
      console.error('Error fetching CrickPulse data:', err);
      setDataError('Live cricket data is temporarily unavailable. Please try again shortly.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    let active = true;
    if (!demoLiveMatchIds) {
      setSimulationStatus({});
      return () => {
        active = false;
      };
    }

    Promise.all(demoLiveMatchIds.split(',').map(async (matchId) => {
      const response = await fetch(`${API_BASE}/matches/${matchId}/simulation-status`);
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Simulation status request failed (${response.status})`);
      }
      return [matchId, Boolean(result.isSimulating)];
    }))
      .then((statuses) => {
        if (active) {
          setSimulationStatus(Object.fromEntries(statuses));
          setSimulationError('');
        }
      })
      .catch((error) => {
        console.error('Error fetching simulation status:', error);
        if (active) setSimulationError('Unable to load demo simulation status.');
      });

    return () => {
      active = false;
    };
  }, [demoLiveMatchIds]);

  useEffect(() => {
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, [fetchData]);

  // SSE Stream for instant ball updates
  const activeStreamMatchId = getMatchId(selectedMatch) || 'm1';
  useEffect(() => {
    let evtSource;
    try {
      evtSource = new EventSource(`${API_BASE}/matches/${activeStreamMatchId}/live-stream`);
      evtSource.onmessage = (event) => {
        try {
          const parsed = JSON.parse(event.data);
          if (parsed?.data) {
            const updatedMatch = normalizeMatch(parsed.data);
            const updatedMatchId = updatedMatch._id || updatedMatch.id;
            setMatches(prev => prev.map(m => (
              (m._id || m.id) === updatedMatchId ? updatedMatch : m
            )));
            setSelectedMatch(prev => {
              if (prev && getMatchId(prev) === updatedMatchId) {
                return updatedMatch;
              }
              return prev;
            });
          }
        } catch (e) {}
      };
    } catch (e) {}

    return () => {
      if (evtSource) evtSource.close();
    };
  }, [activeStreamMatchId]);

  // Admin Actions
  const handleScoreBall = async (matchId, ballData) => {
    const res = await adminFetch(`${API_BASE}/admin/matches/${matchId}/score-ball`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ballData)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    await fetchData();
    return data;
  };

  const handleSimulateBall = async (match = selectedMatch || featuredMatch) => {
    const matchId = getMatchId(match);
    if (!matchId) return { success: false, message: 'Select a live match first.' };

    try {
      const request = match.isDemo
        ? fetch(`${API_BASE}/matches/${matchId}/simulate-ball`, { method: 'POST' })
        : adminFetch(`${API_BASE}/admin/matches/${matchId}/simulate-ball`, { method: 'POST' });
      const response = await request;
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'Unable to simulate a ball.');
      setSimulationError('');
      await fetchData();
      return data;
    } catch (error) {
      setSimulationError(error.message);
      return { success: false, message: error.message };
    }
  };

  const handleToggleSimulation = async (match = selectedMatch || featuredMatch) => {
    const matchId = getMatchId(match);
    if (!matchId) {
      setSimulationError('Select a live match before starting the simulation.');
      return;
    }

    try {
      const request = match.isDemo
        ? fetch(`${API_BASE}/matches/${matchId}/simulation`, { method: 'POST' })
        : adminFetch(`${API_BASE}/admin/matches/${matchId}/toggle-simulation`, { method: 'POST' });
      const response = await request;
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'Unable to toggle the simulation.');
      setSimulationStatus(previous => ({ ...previous, [matchId]: Boolean(data.isSimulating) }));
      setSimulationError('');
      await fetchData();
    } catch (error) {
      setSimulationError(error.message);
    }
  };

  const handleCreateMatch = async (matchData) => {
    const res = await adminFetch(`${API_BASE}/admin/matches`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(matchData)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    await fetchData();
  };

  const handleDeleteMatch = async (matchId) => {
    const res = await adminFetch(`${API_BASE}/admin/matches/${matchId}`, {
      method: 'DELETE'
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    await fetchData();
  };

  const handleCreatePlayer = async (playerData) => {
    const res = await adminFetch(`${API_BASE}/admin/players`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(playerData)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    await fetchData();
  };

  const handleUpdatePlayer = async (playerId, playerData) => {
    const res = await adminFetch(`${API_BASE}/admin/players/${playerId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(playerData)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    await fetchData();
  };

  const handleDeletePlayer = async (playerId) => {
    const res = await adminFetch(`${API_BASE}/admin/players/${playerId}`, {
      method: 'DELETE'
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    await fetchData();
  };

  const handleCreateNews = async (newsData) => {
    const res = await adminFetch(`${API_BASE}/admin/news`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newsData)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    await fetchData();
  };

  const handleResetDatabase = async () => {
    const res = await adminFetch(`${API_BASE}/admin/reset`, { method: 'POST' });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    setSimulationStatus({});
    await fetchData();
  };

  const handleAdminLogin = async (event) => {
    event.preventDefault();
    setAdminLoginError('');

    try {
      const response = await fetch(`${API_BASE}/admin/authenticate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: adminKeyInput }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to authenticate admin.');
      }

      window.sessionStorage.setItem('cricbuzz-admin-key', adminKeyInput);
      setAdminKey(adminKeyInput);
      setAdminKeyInput('');
    } catch (error) {
      setAdminLoginError(error.message);
    }
  };

  const handleAdminLogout = () => {
    window.sessionStorage.removeItem('cricbuzz-admin-key');
    setAdminKey('');
    navigateToTab('matches');
  };

  const handleNavigateHome = () => {
    if (!showWelcomePage) {
      window.history.pushState(
        { ...(window.history.state || {}), cricbuzzTab: activeTab, cricbuzzWelcome: true },
        '',
        '/'
      );
    }
    setTickerFilter('ALL');
    setSelectedMatch(null);
    setShowWelcomePage(true);
  };

  const handleSelectTournament = (tournamentId) => {
    if (tournamentId === 'champions-trophy') {
      navigateToTab('matches');
      setTickerFilter('ALL');
      const m = matches.find(x => x.series?.toLowerCase().includes('champions trophy')) || matches[0];
      if (m) setSelectedMatch(m);
    } else if (tournamentId === 'ipl') {
      navigateToTab('matches');
      setTickerFilter('ALL');
      const m = matches.find(x => x.series?.toLowerCase().includes('premier league')) || matches[0];
      if (m) setSelectedMatch(m);
    } else if (tournamentId === 'wtc') {
      navigateToTab('rankings');
    } else if (tournamentId === 'ashes') {
      navigateToTab('matches');
      setTickerFilter('TEST');
    }
  };

  const navbar = (
    <Navbar
      activeTab={showWelcomePage ? null : activeTab}
      setActiveTab={navigateToTab}
      onNavigateHome={handleNavigateHome}
      liveMatchCount={liveMatches.length}
      upcomingMatchCount={matches.filter((match) => match.status === 'UPCOMING').length}
      matchCount={matches.length}
      featuredMatch={featuredMatch}
      matchFilter={tickerFilter}
      onMatchFilterChange={(filter) => {
        setTickerFilter(filter);
        if (activeTab !== 'matches' || showWelcomePage) navigateToTab('matches');
      }}
      isSimulating={isMatchSimulating(featuredMatch)}
      isAdmin={isAdmin}
      onOpenAdmin={() => navigateToTab('admin')}
      onAdminLogout={handleAdminLogout}
      onToggleSimulation={featuredMatch?.isDemo
        ? () => handleToggleSimulation(featuredMatch)
        : undefined}
    />
  );
  const hasPageData = matches.length > 0 || players.length > 0 || teams.length > 0 || news.length > 0;
  const dataNotice = dataError
    ? 'Could not refresh cricket data. Showing the last saved content, if available.'
    : loading && !hasPageData
      ? 'Loading cricket data...'
      : '';

  if (showWelcomePage) {
    return (
      <div className="min-h-screen flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
        {dataNotice && (
          <p
            role={dataError ? 'alert' : 'status'}
            className={`mx-auto mt-4 w-full max-w-7xl px-4 text-sm ${dataError ? 'text-amber-200' : 'text-slate-300'}`}
          >
            {dataNotice}
          </p>
        )}
        <WelcomePage
          onEnter={() => {
            setTickerFilter('ALL');
            navigateToTab('matches');
          }}
          onNavigate={navigateToTab}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0e1e25] text-slate-100 font-sans selection:bg-emerald-500 selection:text-white">
      {navbar}
      {dataNotice && (
        <p
          role={dataError ? 'alert' : 'status'}
          className={`mx-auto mt-4 w-full max-w-7xl px-4 text-sm ${dataError ? 'text-amber-200' : 'text-slate-300'}`}
        >
          {dataNotice}
        </p>
      )}
      <SideRailBanners
        activeTab={activeTab}
        liveMatchCount={liveMatches.length}
        upcomingMatchCount={matches.filter((match) => match.status === 'UPCOMING').length}
        seriesCount={new Set(matches.map((match) => match.series).filter(Boolean)).size}
        featuredMatch={featuredMatch}
        onNavigate={navigateToTab}
      >
        {activeTab === 'matches' && (
          <MatchTicker
            matches={matches}
            onSelectMatch={(m) => setSelectedMatch(m)}
            selectedMatchId={getMatchId(selectedMatch)}
            filter={tickerFilter}
            onFilterChange={setTickerFilter}
          />
        )}

        {/* Main View Area */}
        <main key={activeTab} className={`app-tab app-tab--${activeTab} flex-1`}>
        {activeTab === 'matches' && (
          <div className="matches-page max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
            {simulationError && (
              <p role="alert" className="rounded-xl border border-amber-500/30 bg-amber-950/30 px-4 py-3 text-sm text-amber-200">
                {simulationError}
              </p>
            )}
            {!loading && !dataError && matches.length === 0 && (
              <p role="status" className="rounded-xl border border-[#203746] bg-[#142833] px-4 py-3 text-sm text-slate-300">
                No match information is available right now.
              </p>
            )}
            {/* Live Featured Match Banner Card */}
            {featuredMatch && (
              <div className="match-featured-card relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#172c38] via-[#162e3d] to-[#12242e] border border-[#223947] p-5 sm:p-6 shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[#223947]">
                  <div className="flex items-center space-x-2">
                    <span className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/40">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                      <span>{featuredMatch.isDemo ? 'FEATURED DEMO MATCH' : 'FEATURED LIVE MATCH'}</span>
                    </span>
                    <span className="text-slate-400 text-xs font-semibold">{featuredMatch.series}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {featuredMatch.isDemo && (
                      <button
                        onClick={() => handleToggleSimulation(featuredMatch)}
                        className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold transition ${
                          isMatchSimulating(featuredMatch)
                            ? 'bg-red-500 text-white animate-pulse'
                            : 'bg-emerald-600/30 text-emerald-300 hover:bg-emerald-600/50 border border-emerald-500/30'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{isMatchSimulating(featuredMatch) ? 'Stop Demo Sim' : 'Start Demo Sim'}</span>
                      </button>
                    )}

                    <button
                      onClick={() => setSelectedMatch(featuredMatch)}
                      className="px-4 py-1 rounded-full bg-[#009270] hover:bg-[#00a676] text-white text-xs font-black transition shadow"
                    >
                      Open Live Match Centre
                    </button>
                  </div>
                </div>

                {/* Match Scoreboard Hero */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  {/* Team A */}
                  <div className="flex items-center justify-between p-4 rounded-xl bg-[#0e1d25]/70 border border-slate-800">
                    <div className="flex items-center space-x-3.5">
                      <img
                        src={featuredMatch.teamA?.flag}
                        alt={featuredMatch.teamA?.name}
                        className="w-12 h-8 object-cover rounded shadow border border-slate-700"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = TEAM_FLAG_FALLBACK;
                        }}
                      />
                      <div>
                        <h3 className="font-extrabold text-lg text-white">{featuredMatch.teamA?.name}</h3>
                        <span className="text-xs text-slate-400">{featuredMatch.teamA?.overs || '0.0'} Overs</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-white">{featuredMatch.teamA?.score || '0/0'}</div>
                      {featuredMatch.teamA?.crr && (
                        <span className="text-xs text-slate-400">CRR: {featuredMatch.teamA.crr}</span>
                      )}
                    </div>
                  </div>

                  {/* Team B */}
                  <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40">
                    <div className="flex items-center space-x-3.5">
                      <img
                        src={featuredMatch.teamB?.flag}
                        alt={featuredMatch.teamB?.name}
                        className="w-12 h-8 object-cover rounded shadow border border-slate-700"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = TEAM_FLAG_FALLBACK;
                        }}
                      />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-extrabold text-lg text-white">{featuredMatch.teamB?.name}</h3>
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                        </div>
                        <span className="text-xs text-slate-400">{featuredMatch.teamB?.overs || '0.0'} Overs</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-emerald-400">{featuredMatch.teamB?.score || '0/0'}</div>
                      {featuredMatch.teamB?.crr && (
                        <span className="text-xs text-slate-400">CRR: {featuredMatch.teamB.crr}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Status Note & Quick Commentary Highlight */}
                <div className="mt-4 pt-3 border-t border-[#203746] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="font-bold text-amber-300">
                    {featuredMatch.statusNote || featuredMatch.venue}
                  </div>

                  {featuredMatch.commentary?.[0] && (
                    <div className="text-slate-300 flex items-center space-x-2 bg-[#0e1d25]/60 px-3 py-1 rounded-lg border border-slate-800">
                      <span className="font-mono text-emerald-400 font-bold">{featuredMatch.commentary[0].ball} ov</span>
                      <span className="line-clamp-1">{featuredMatch.commentary[0].text}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <section className="relative isolate overflow-hidden rounded-2xl border border-amber-300/20 bg-[#172a31] px-5 py-6 sm:px-8 sm:py-7">
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-20 bg-cover bg-center opacity-35"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1800&q=85')" }}
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0a1c22] via-[#0a1c22]/90 to-[#0a1c22]/30" />
              <div className="max-w-2xl">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-300">Your cricket, your way</span>
                <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">The next big match is closer than you think.</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200">Explore upcoming fixtures, follow your favourite series, and get the context behind every score.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a href="/schedule" onClick={(event) => {
                    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    navigateToTab('schedule');
                  }} className="rounded-lg bg-[#009270] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#00a676]">
                    Explore schedule <TrendingUp className="ml-1 inline h-3.5 w-3.5" />
                  </a>
                  <a href="/series" onClick={(event) => {
                    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    navigateToTab('series');
                  }} className="rounded-lg border border-white/25 bg-black/20 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10">
                    Browse series
                  </a>
                </div>
              </div>
            </section>

            {news[0] && (
              <a
                href="/news"
                onClick={(event) => {
                  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  setSelectedNewsArticle(news[0]);
                  navigateToTab('news');
                }}
                aria-label={`Read story: ${news[0].title}`}
                className="home-news-spotlight group relative isolate flex min-h-56 items-end overflow-hidden rounded-2xl border border-emerald-900/10 p-5 shadow-lg transition sm:min-h-64 sm:p-8"
              >
                <img
                  src={news[0].coverImage || NEWS_COVER_FALLBACK}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = NEWS_COVER_FALLBACK;
                  }}
                />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071a14]/95 via-[#071a14]/75 to-[#071a14]/15" />
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-950/60 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                    {news[0].category || 'Latest story'}
                  </span>
                  <h2 className="mt-3 text-2xl font-black leading-tight text-white sm:text-3xl">
                    {news[0].title}
                  </h2>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-emerald-200 transition group-hover:text-white">
                    Read the full story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            )}

            {/* Quick Grid Sections: Recent News & Top Players */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left 2 Cols: News preview */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-white flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span>Top Cricket Headlines</span>
                  </h3>
                  <a
                    href="/news"
                    onClick={(event) => {
                      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      navigateToTab('news');
                    }}
                    className="text-xs font-semibold text-emerald-400 hover:underline"
                  >
                    View All News →
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {news.slice(0, 4).map(item => (
                    <div
                      key={item._id || item.id}
                      onClick={() => {
                        setSelectedNewsArticle(item);
                        navigateToTab('news');
                      }}
                      className="cursor-pointer group p-3.5 rounded-xl bg-[#142833] hover:bg-[#172e3d] border border-[#203746] hover:border-emerald-500/40 transition space-y-2.5 shadow"
                    >
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className="w-full h-36 object-cover rounded-lg group-hover:opacity-90 transition"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = NEWS_COVER_FALLBACK;
                        }}
                      />
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#009270] text-white">
                        {item.category}
                      </span>
                      <h4 className="font-bold text-xs text-white group-hover:text-emerald-300 transition line-clamp-2">
                        {item.title}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 1 Col: Top Star Players Widget */}
              <div className="space-y-4 bg-[#142833] p-5 rounded-2xl border border-[#203746]">
                <div className="flex items-center justify-between border-b border-[#203746] pb-2">
                  <h3 className="font-bold text-sm text-white flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    <span>Featured Cricketers</span>
                  </h3>
                  <a
                    href="/players"
                    onClick={(event) => {
                      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      navigateToTab('players');
                    }}
                    className="text-xs font-semibold text-emerald-400 hover:underline"
                  >
                    See All →
                  </a>
                </div>

                <div className="space-y-2.5">
                  {players.slice(0, 5).map(player => (
                    <div
                      key={player.id}
                      onClick={() => setSelectedPlayer(player)}
                      className="cursor-pointer group p-2.5 rounded-xl bg-[#0e1d25] hover:bg-[#162f3f] border border-[#1e3442] flex items-center justify-between text-xs transition"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={player.image || getPlayerAvatarFallback(player.name)}
                          alt={player.name}
                          className="w-10 h-10 rounded-full object-cover object-top border border-slate-700"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = getPlayerAvatarFallback(player.name);
                          }}
                        />
                        <div>
                          <div className="font-bold text-white group-hover:text-emerald-300 transition flex items-center space-x-1.5">
                            <span>{player.name}</span>
                            <img
                              src={player.countryFlag}
                              alt={player.country}
                              className="w-3.5 h-2.5 rounded"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = TEAM_FLAG_FALLBACK;
                              }}
                            />
                          </div>
                          <span className="text-[11px] text-slate-400">{player.role}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="font-mono text-emerald-400 font-extrabold text-xs">
                          {player.stats?.odi?.runs || player.stats?.test?.runs || 0} Runs
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {(activeTab === 'fixtures' || activeTab === 'fixtures-live' || activeTab === 'schedule' || activeTab === 'series') && (
          <CricketHub
            view={activeTab === 'fixtures' ? 'schedule' : activeTab === 'fixtures-live' ? 'live' : activeTab}
            matches={matches}
            onSelectMatch={setSelectedMatch}
            onNavigate={navigateToTab}
          />
        )}

        {/* TAB: NEWS */}
        {activeTab === 'news' && (
          <NewsSection
            news={news}
            initialArticle={selectedNewsArticle}
            onClearInitialArticle={() => setSelectedNewsArticle(null)}
          />
        )}

        {/* TAB: RANKINGS */}
        {activeTab === 'rankings' && (
          <RankingsView
            teams={teams}
            players={players}
            onSelectPlayer={setSelectedPlayer}
          />
        )}

        {/* TAB: PLAYERS DIRECTORY */}
        {activeTab === 'players' && (
          <PlayersDirectory
            players={players}
            onSelectPlayer={(p) => setSelectedPlayer(p)}
          />
        )}

        {/* TAB: ADMIN CONSOLE */}
        {activeTab === 'admin' && isAdmin && (
          <AdminDashboard
            matches={matches}
            players={players}
            teams={teams}
            news={news}
            onScoreBall={handleScoreBall}
            onSimulateBall={handleSimulateBall}
            isSimulating={isMatchSimulating(selectedMatch || featuredMatch)}
            onToggleSimulation={() => handleToggleSimulation(selectedMatch || featuredMatch)}
            onCreateMatch={handleCreateMatch}
            onDeleteMatch={handleDeleteMatch}
            onCreatePlayer={handleCreatePlayer}
            onUpdatePlayer={handleUpdatePlayer}
            onDeletePlayer={handleDeletePlayer}
            onCreateNews={handleCreateNews}
            onResetDatabase={handleResetDatabase}
          />
        )}
        {activeTab === 'admin' && !isAdmin && (
          <div className="mx-auto max-w-lg px-4 py-16">
            <form
              onSubmit={handleAdminLogin}
              className="admin-login-panel space-y-5 rounded-2xl border border-[#203746] bg-[#142833] p-6 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <ShieldAlert className="h-7 w-7 text-amber-400" />
                <div>
                  <h1 className="text-xl font-black text-white">Admin login</h1>
                  <p className="text-xs text-slate-400">This console is restricted to authorized administrators.</p>
                </div>
              </div>
              <label className="block space-y-1.5 text-xs font-semibold text-slate-300" htmlFor="admin-api-key">
                Admin key
                <input
                  id="admin-api-key"
                  type="password"
                  autoComplete="current-password"
                  value={adminKeyInput}
                  onChange={(event) => setAdminKeyInput(event.target.value)}
                  className="w-full rounded-lg border border-[#2a4354] bg-[#0e1d25] p-3 text-white focus:border-emerald-500 focus:outline-none"
                  required
                />
              </label>
              {adminLoginError && (
                <p role="alert" className="text-sm text-red-300">{adminLoginError}</p>
              )}
              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-500"
              >
                Sign in to admin console
              </button>
            </form>
          </div>
        )}
        </main>
      </SideRailBanners>

      {/* Match Center Modal Popup */}
      {selectedMatch && (
        <MatchCenterModal
          match={selectedMatch}
          onClose={() => setSelectedMatch(null)}
          onSimulateBall={selectedMatch.isDemo
            ? () => handleSimulateBall(selectedMatch)
            : isAdmin
              ? () => handleSimulateBall(selectedMatch)
              : undefined}
          isSimulating={isMatchSimulating(selectedMatch)}
          onToggleSimulation={selectedMatch.isDemo || isAdmin
            ? () => handleToggleSimulation(selectedMatch)
            : undefined}
        />
      )}

      {/* Player Profile Modal Popup */}
      {selectedPlayer && (
        <PlayerProfileModal
          player={selectedPlayer}
          onClose={() => setSelectedPlayer(null)}
        />
      )}

      {/* CrickPulse Footer */}
      <Footer
        onOpenAdmin={() => navigateToTab('admin')}
        onSelectTournament={handleSelectTournament}
        onNavigateTab={navigateToTab}
      />
    </div>
  );
}
