import React, { useState } from 'react';
import { ExternalLink, X, Tv, Crown } from 'lucide-react';

export default function Footer({ onOpenAdmin, onSelectTournament, onNavigateTab }) {
  const [infoModal, setInfoModal] = useState(null);
  const currentYear = new Date().getFullYear();

  const mobileAppLinks = [
    {
      label: 'Android App (Play Store)',
      href: 'https://play.google.com/store/apps/details?id=com.cricbuzz.android',
    },
    {
      label: 'iOS App (App Store)',
      href: 'https://apps.apple.com/in/app/cricbuzz-live-cricket-scores/id360466413',
    },
  ];

  const appModals = [
    {
      id: 'plus',
      label: 'CrickPulse Plus Membership',
      title: 'CrickPulse Plus Membership',
      icon: Crown,
      description:
        'Ad-free live ball-by-ball commentary, exclusive editorial analysis from cricket legends, and deep match analytics.',
      highlights: [
        'Zero-latency live scorecards & ball-by-ball SSE stream',
        'Exclusive match reports & biomechanics breakdowns',
        'Full Test, ODI & T20I career archives',
      ],
    },
    {
      id: 'tv',
      label: 'Smart TV Match App',
      title: 'CrickPulse Smart TV Match App',
      icon: Tv,
      description:
        'Follow live match centers, wagon wheels, and big-screen scorecards on Android TV, Apple TV, and Fire TV.',
      highlights: [
        '4K live scorecard companion mode',
        'Multi-match ticker overlay for simultaneous fixtures',
        'Instant wicket & boundary alerts',
      ],
    },
  ];

  const tournaments = [
    { id: 'champions-trophy', label: `International Cricket Demo ${currentYear}` },
    { id: 'ipl', label: 'Indian Premier League (IPL)' },
    { id: 'wtc', label: 'World Test Championship (WTC)' },
    { id: 'ashes', label: 'The Ashes Series' },
  ];

  return (
    <>
      <footer className="bg-[#0b1820] border-t border-[#1b2f3c] text-xs text-slate-400 mt-12 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-7 h-7 rounded bg-[#009270] flex items-center justify-center font-black text-sm text-white">
                  cp
                </div>
                <span className="text-lg font-black text-white">
                  Crick<span className="text-emerald-400">Pulse</span>
                </span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                The world&apos;s premier cricket portal. Live scores, comprehensive ball-by-ball commentary, player statistics, and match coverage.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">Mobile & Apps</h4>
              <ul className="space-y-2">
                {mobileAppLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 hover:text-emerald-400 transition"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="w-3 h-3 opacity-70" />
                    </a>
                  </li>
                ))}
                {appModals.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setInfoModal(item)}
                      className="hover:text-emerald-400 transition text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">Explore Cricket</h4>
              <ul className="space-y-2">
                {[
                  ['matches', 'Live scores'],
                  ['fixtures', 'Match fixtures'],
                  ['schedule', 'Match schedule'],
                  ['series', 'Series & tournaments'],
                  ['news', 'Latest news'],
                  ['rankings', 'ICC rankings'],
                  ['players', 'Players & stats'],
                ].map(([tab, label]) => (
                  <li key={tab}>
                    <a
                      href={`/${tab}`}
                      onClick={(event) => {
                        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                        if (onNavigateTab) {
                          event.preventDefault();
                          onNavigateTab(tab);
                        }
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="hover:text-emerald-400 transition text-left"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">Tournaments</h4>
              <ul className="space-y-2">
                {tournaments.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectTournament?.(t.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="hover:text-emerald-400 transition text-left"
                    >
                      {t.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">Engineering & Admin</h4>
              <ul className="space-y-2">
                <li><span className="text-emerald-400 font-semibold">React + Node + Express + MongoDB</span></li>
                <li><span className="text-slate-400">Server-Sent Events (SSE) Live Feed</span></li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenAdmin?.();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30 hover:bg-amber-500/30 transition text-[11px]"
                  >
                    Admin login
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[#162732] flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[11px] gap-2">
            <span>© {currentYear} CrickPulse. Built with React, Tailwind CSS, Express & MongoDB.</span>
            <span className="flex items-center space-x-1">
              <span>Powered by</span>
              <span className="text-emerald-400 font-bold">Node.js Live Engine</span>
            </span>
          </div>
        </div>
      </footer>

      {infoModal && (
        <div className="footer-info-modal fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#11222c] border border-[#223947] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setInfoModal(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-2.5 text-emerald-400">
              <infoModal.icon className="w-5 h-5" />
              <h3 className="text-base font-black text-white">{infoModal.title}</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{infoModal.description}</p>
            <ul className="space-y-1.5 text-xs text-slate-300 bg-[#0e1d25] p-3.5 rounded-xl border border-[#1e3442]">
              {infoModal.highlights.map((h) => (
                <li key={h} className="flex items-start space-x-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="px-4 py-2 rounded-xl bg-[#009270] hover:bg-[#00a676] text-white text-xs font-bold transition"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
