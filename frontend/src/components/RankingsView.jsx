import React, { useState } from 'react';
import { Award, Trophy, Users, Shield, ExternalLink, Info } from 'lucide-react';

export default function RankingsView({ teams = [], players = [], onSelectPlayer }) {
  const [selectedFormat, setSelectedFormat] = useState('test');
  const formatLabel = selectedFormat === 't20' ? 'T20I' : selectedFormat.toUpperCase();
  const iccFormat = selectedFormat === 't20' ? 't20i' : selectedFormat;
  const teamRankingsUrl = `https://www.icc-cricket.com/rankings/team-rankings/mens/${iccFormat}`;
  const battingRankingsUrl = `https://www.icc-cricket.com/rankings/batting/mens/${iccFormat}`;
  const bowlingRankingsUrl = `https://www.icc-cricket.com/rankings/bowling/mens/${iccFormat}`;

  const sortedTeams = [...teams].sort((a, b) => {
    const rankA = a.ranking?.[selectedFormat]?.rank || 99;
    const rankB = b.ranking?.[selectedFormat]?.rank || 99;
    return rankA - rankB;
  });
  const playerRankings = [
    { type: 'Batting', field: `${selectedFormat}Batting` },
    { type: 'Bowling', field: `${selectedFormat}Bowling` },
  ].map(category => ({
    ...category,
    players: players
      .filter(player => Number(player.iccRank?.[category.field]) > 0)
      .sort((a, b) => Number(a.iccRank[category.field]) - Number(b.iccRank[category.field])),
  }));
  const topTeam = sortedTeams[0];
  const topBatter = playerRankings.find(category => category.type === 'Batting')?.players[0];
  const topBowler = playerRankings.find(category => category.type === 'Bowling')?.players[0];

  return (
    <div className="rankings-page py-6 max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
      {/* Header Banner */}
      <div className="rankings-page-heading bg-[#142833] p-5 rounded-2xl border border-[#203746] flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span>Official ICC International Cricket Rankings</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Updated team standings and player rankings across Test, One Day Internationals, and T20Is.
          </p>
          <a
            href={teamRankingsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-500"
          >
            View official ICC rankings
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Format Switcher */}
        <div className="flex items-center space-x-1.5 bg-[#0e1d25] p-1 rounded-xl border border-[#223947]">
          {['test', 'odi', 't20'].map(fmt => (
            <button
              key={fmt}
              onClick={() => setSelectedFormat(fmt)}
              aria-pressed={selectedFormat === fmt}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase transition ${
                selectedFormat === fmt
                  ? 'bg-[#009270] text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {fmt === 't20' ? 'T20I' : fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Ranking Summary */}
      <div className="rankings-summary grid grid-cols-1 gap-3 md:grid-cols-3">
        {[
          { label: 'No. 1 Team', value: topTeam?.name || '—', detail: topTeam?.ranking?.[selectedFormat]?.rating ? `Rating ${topTeam.ranking[selectedFormat].rating}` : 'Team ranking', icon: Shield },
          { label: 'Top Batter', value: topBatter?.name || 'No ranked player', detail: topBatter?.role || 'Batting ranking', icon: Users },
          { label: 'Top Bowler', value: topBowler?.name || 'No ranked player', detail: topBowler?.role || 'Bowling ranking', icon: Award },
        ].map(card => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rankings-summary-card rounded-2xl border border-[#203746] bg-[#142833] px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{card.label}</p>
                  <p className="truncate text-sm font-extrabold text-white">{card.value}</p>
                  <p className="text-[11px] text-slate-400">{card.detail}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <section className="rankings-about rounded-2xl border border-[#203746] bg-[#142833] px-5 py-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-400">
            <Info className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-white">About these rankings</h3>
            <p className="mt-1 max-w-4xl text-xs leading-5 text-slate-400">
              ICC rankings use match results and team or player performance to calculate points across formats.
              Team ratings compare overall strength, while batting and bowling tables measure individual performance.
              Rankings can change after every recognized international match.
            </p>
          </div>
        </div>
      </section>

      {/* Team Rankings Table */}
      <div className="rankings-team-table bg-[#142833] rounded-2xl border border-[#203746] overflow-hidden shadow-lg">
        <div className="px-5 py-4 border-b border-[#203746] flex items-center justify-between">
          <h3 className="font-bold text-sm text-white flex items-center space-x-2">
            <Award className="w-4 h-4 text-emerald-400" />
            <span className="uppercase tracking-wider">ICC Men's {selectedFormat.toUpperCase()} Team Standings</span>
          </h3>
          <span className="text-xs text-slate-400">Leading the World</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0e1d25] text-slate-400 border-b border-[#203746]">
              <tr>
                <th className="py-3 px-4 w-16 text-center">Rank</th>
                <th className="py-3 px-4">Team</th>
                <th className="py-3 px-4">Captain</th>
                <th className="py-3 px-4">Coach</th>
                <th className="py-3 px-4 text-right">Rating</th>
                <th className="py-3 px-4 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e3442]">
              {sortedTeams.map((team, idx) => {
                const rk = team.ranking?.[selectedFormat] || { rank: idx + 1, rating: 100, points: 2500 };
                return (
                  <tr key={team.id} className="hover:bg-[#18313f] transition">
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full font-black text-xs ${
                        idx === 0 
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                          : idx === 1
                            ? 'bg-slate-300/20 text-slate-200 border border-slate-400/40'
                            : idx === 2
                              ? 'bg-amber-700/20 text-amber-500 border border-amber-700/40'
                              : 'text-slate-400'
                      }`}>
                        {rk.rank || idx + 1}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={team.flag}
                          alt={team.name}
                          className="w-6 h-4 object-cover rounded shadow border border-slate-700"
                        />
                        <a
                          href={teamRankingsUrl}
                          target="_blank"
                          rel="noreferrer"
                          title={`View the official ICC ${formatLabel} team rankings`}
                          className="font-extrabold text-sm text-white hover:text-emerald-300"
                        >
                          {team.name}
                        </a>
                        <span className="text-slate-500 text-[11px]">({team.shortName})</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-300 font-medium">
                      {team.captain || '—'}
                    </td>
                    <td className="py-3 px-4 text-slate-300 font-medium">
                      {team.coach || '—'}
                    </td>
                    <td className="py-3 px-4 text-right font-extrabold text-emerald-400 text-sm">
                      {rk.rating}
                    </td>
                    <td className="py-3 px-4 text-right text-slate-300 font-mono">
                      {rk.points?.toLocaleString() || '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {playerRankings.map(category => (
          <section key={category.type} className="rankings-player-panel overflow-hidden rounded-2xl border border-[#203746] bg-[#142833] shadow-lg">
            <div className="border-b border-[#203746] px-5 py-4">
              <h3 className="flex items-center space-x-2 text-sm font-bold text-white">
                <Users className="h-4 w-4 text-emerald-400" />
                <span className="uppercase tracking-wider">ICC Men's {selectedFormat.toUpperCase()} {category.type} Rankings</span>
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#203746] bg-[#0e1d25] text-slate-400">
                  <tr>
                    <th className="w-16 px-4 py-3 text-center">Rank</th>
                    <th className="px-4 py-3">Player</th>
                    <th className="px-4 py-3">Country</th>
                    <th className="px-4 py-3">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e3442]">
                  {category.players.length > 0 ? category.players.map(player => (
                    <tr key={player.id} className="hover:bg-[#18313f]">
                      <td className="px-4 py-3 text-center font-black text-emerald-400">
                        #{player.iccRank[category.field]}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectPlayer?.(player)}
                            className="text-left font-bold text-white hover:text-emerald-300"
                          >
                            {player.name}
                          </button>
                          <a
                            href={category.type === 'Batting' ? battingRankingsUrl : bowlingRankingsUrl}
                            target="_blank"
                            rel="noreferrer"
                            title={`View official ICC ${category.type.toLowerCase()} rankings`}
                            aria-label={`View official ICC ${category.type.toLowerCase()} rankings`}
                            className="text-slate-400 hover:text-emerald-400"
                          >
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-300">{player.country}</td>
                      <td className="px-4 py-3 text-slate-300">{player.role || '—'}</td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="4" className="px-4 py-6 text-center text-slate-400">
                        No {category.type.toLowerCase()} rankings are available for this format.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
