import React, { useState, useEffect } from 'react';
import { X, Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { Match } from '../types/football';
import { ClubCrest } from './ClubCrest';

interface MatchCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  match: Match;
}

interface PitchPlayer {
  id: string;
  name: string;
  number: number;
  position: string;
  x: number;
  y: number;
  rating: number;
  goals?: number;
  assists?: number;
}

export const MatchCenterModal: React.FC<MatchCenterModalProps> = ({
  isOpen,
  onClose,
  match,
}) => {
  const [activeTab, setActiveTab] = useState<'lineup' | 'stats' | 'commentary' | 'poster'>('lineup');
  const [simRunning, setSimRunning] = useState(false);
  const [matchMinute, setMatchMinute] = useState(match.status === 'finished' ? 90 : 0);
  const [homeScore, setHomeScore] = useState(match.homeScore ?? 0);
  const [awayScore, setAwayScore] = useState(match.awayScore ?? 0);
  const [selectedPlayer, setSelectedPlayer] = useState<PitchPlayer | null>(null);

  useEffect(() => {
    setMatchMinute(match.status === 'finished' ? 90 : 0);
    setHomeScore(match.homeScore ?? 0);
    setAwayScore(match.awayScore ?? 0);
    setSimRunning(false);
    setActiveTab('lineup');
  }, [match]);

  const lineup: PitchPlayer[] = [
    { id: 'p-dion', name: 'Dion', number: 1, position: 'GK', x: 10, y: 50, rating: 8.4 },
    { id: 'p-kingdom', name: 'Kingdom (Star)', number: 4, position: 'LB / CB', x: 26, y: 20, rating: 9.0, assists: 1 },
    { id: 'p-prince', name: 'Prince', number: 2, position: 'CB', x: 25, y: 50, rating: 8.3 },
    { id: 'p-tino', name: 'Tino', number: 3, position: 'RB / CB', x: 26, y: 80, rating: 8.1 },
    { id: 'p-bradley', name: 'Bradley', number: 6, position: 'DM / CM', x: 45, y: 34, rating: 8.2 },
    { id: 'p-panashe', name: 'Panashe', number: 5, position: 'DM / CM', x: 45, y: 66, rating: 8.2 },
    { id: 'p-nigel', name: 'Nigel', number: 11, position: 'LM', x: 64, y: 18, rating: 8.4 },
    { id: 'p-mcnicosamuel', name: 'Sam', number: 7, position: 'CAM', x: 62, y: 50, rating: 8.8, goals: 1 },
    { id: 'p-tafadzwa', name: 'Tafadzwa', number: 10, position: 'RM', x: 64, y: 82, rating: 8.5 },
    { id: 'p-stewart', name: 'Stewart', number: 8, position: 'ST', x: 84, y: 34, rating: 8.7, goals: 1 },
    { id: 'p-moses', name: 'Moses', number: 9, position: 'ST', x: 84, y: 66, rating: 8.7 },
  ];

  const substitutions = ['Mavado', 'Tapiwa', 'Elias', 'Mandla', 'Leeroy', 'Diony', 'Tanaka', 'Kingsley', 'Ishmael'];

  const [commentary, setCommentary] = useState([
    { minute: 89, text: 'GOAL! Mandlenkosi Sibanda seals the 2-0 Black & Gold away victory against NBSZ at Portuguese Club!', highlight: true },
    { minute: 40, text: 'GOAL! Samuel Mcnico fires Bezbets FC ahead in the 40th minute wearing our new Black & Gold strip!', highlight: true },
    { minute: 20, text: 'Star of the Matchday #4 Kingdom Moyo anchors the back three ahead of today’s Dental FC test at St Columba’s.', highlight: false },
    { minute: 1, text: `Matchday coverage from ${match.venue} — Managers Lotuence Dube & Mduduzi Mashanda.`, highlight: false },
  ]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (simRunning) {
      interval = setInterval(() => {
        setMatchMinute((prev) => {
          if (prev >= 90) {
            setSimRunning(false);
            return 90;
          }
          const next = prev + 1;
          if (next === 25 && awayScore === 0) {
            setAwayScore((s) => s + 1);
            setCommentary((c) => [
              { minute: 25, text: 'GOAL! Moses J Dviti (#9) finishes clinically after a line-breaking pass from Samuel Mcnico!', highlight: true },
              ...c,
            ]);
          } else if (next === 64) {
            setAwayScore((s) => s + 1);
            setCommentary((c) => [
              { minute: 64, text: 'GOAL! Stewart Mhaka (#8) doubles the Black & Gold lead with a crisp left-footed strike!', highlight: true },
              ...c,
            ]);
          }
          return next;
        });
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [simRunning, awayScore]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl bg-[#121217] border border-[#D4AF37]/40 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col text-white">
        <div className="bg-[#0B0B0F] text-white p-4 sm:p-6 border-b border-white/10 shrink-0">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F5C542]">
              <Activity className="w-4 h-4" />
              <span>Bulawayo Bezbets FC Match Center</span>
              <span className="text-white/30">·</span>
              <span className="text-neutral-300">{match.venue}</span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Close match center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="pt-4 flex items-center justify-between max-w-2xl mx-auto">
            <div className="flex items-center gap-3 sm:gap-4 text-right flex-1 justify-end">
              {match.isHome ? (
                <>
                  <div>
                    <div className="font-athletic text-lg sm:text-2xl font-bold uppercase text-white">
                      Bulawayo Bezbets FC
                    </div>
                    <div className="text-[11px] text-neutral-400">{match.date}</div>
                  </div>
                  <ClubCrest size={48} />
                </>
              ) : (
                <>
                  <div>
                    <div className="font-athletic text-lg sm:text-2xl font-bold uppercase text-white">
                      {match.opponent}
                    </div>
                    <div className="text-[11px] text-neutral-400">{match.date}</div>
                  </div>
                  <div className="text-3xl sm:text-4xl">{match.opponentBadge}</div>
                </>
              )}
            </div>

            <div className="px-4 sm:px-8 text-center shrink-0">
              {match.status === 'finished' || simRunning || matchMinute > 0 ? (
                <div className="flex items-center justify-center gap-2 font-athletic text-3xl sm:text-5xl font-black text-white tabular-nums">
                  <span className={match.isHome ? 'text-[#F5C542]' : 'text-white'}>{homeScore}</span>
                  <span className="text-white/40">-</span>
                  <span className={!match.isHome ? 'text-[#F5C542]' : 'text-white'}>{awayScore}</span>
                </div>
              ) : (
                <div className="font-athletic text-3xl sm:text-4xl font-black text-[#F5C542]">
                  VS
                </div>
              )}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 mt-1 rounded bg-[#181820] border border-[#D4AF37]/30 text-xs font-bold text-[#F5C542] font-athletic">
                {match.status === 'finished' ? 'FULL TIME' : matchMinute > 0 ? `${matchMinute}' MIN` : match.time}
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 text-left flex-1 justify-start">
              {match.isHome ? (
                <>
                  <div className="text-3xl sm:text-4xl">{match.opponentBadge}</div>
                  <div>
                    <div className="font-athletic text-lg sm:text-2xl font-bold uppercase text-white">
                      {match.opponent}
                    </div>
                    <div className="text-[11px] text-neutral-400">{match.competition}</div>
                  </div>
                </>
              ) : (
                <>
                  <ClubCrest size={48} />
                  <div>
                    <div className="font-athletic text-lg sm:text-2xl font-bold uppercase text-white">
                      Bulawayo Bezbets FC
                    </div>
                    <div className="text-[11px] text-neutral-400">{match.competition}</div>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 flex flex-wrap items-center justify-between gap-3 text-xs border-t border-white/10">
            <div className="flex items-center gap-2">
              {match.status !== 'finished' && (
                <>
                  <button
                    onClick={() => setSimRunning(!simRunning)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded font-bold uppercase tracking-wider text-xs transition-colors ${
                      simRunning
                        ? 'bg-amber-400 text-[#09090B] hover:bg-amber-300'
                        : 'bg-[#D4AF37] text-[#09090B] hover:bg-[#F5C542]'
                    }`}
                  >
                    {simRunning ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    {simRunning ? 'Pause Sim' : 'Simulate Match'}
                  </button>

                  <button
                    onClick={() => {
                      setMatchMinute(0);
                      setHomeScore(0);
                      setAwayScore(0);
                      setSimRunning(false);
                    }}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center gap-1 bg-[#181820] p-1 rounded-lg border border-white/10">
              {(['lineup', 'stats', 'commentary', ...(match.posterImage ? ['poster' as const] : [])] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
                    activeTab === tab
                      ? 'bg-[#D4AF37] text-[#09090B]'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {tab === 'lineup' ? 'Lineup' : tab === 'stats' ? 'Stats' : tab === 'commentary' ? 'Feed' : 'Match Poster'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-[#0D0D12]">
          {activeTab === 'lineup' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span className="font-athletic text-[#F5C542] font-bold text-sm uppercase tracking-wide">
                  Bezbets FC Starting XI (Managers: Lotuence Dube &amp; Mduduzi Mashanda)
                </span>
                <span>Click any player node for details</span>
              </div>

              <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-xl overflow-hidden bg-gradient-to-b from-[#132219] to-[#0C1710] border border-[#D4AF37]/40 shadow-inner p-4">
                <div className="absolute inset-2 border border-[#D4AF37]/30 rounded" />
                <div className="absolute top-2 bottom-2 left-1/2 w-0.5 bg-[#D4AF37]/25 -translate-x-1/2" />
                <div className="absolute top-1/2 left-1/2 w-24 h-24 rounded-full border border-[#D4AF37]/25 -translate-x-1/2 -translate-y-1/2" />

                {lineup.map((player) => (
                  <button
                    key={player.id}
                    onClick={() => setSelectedPlayer(player)}
                    style={{ left: `${player.x}%`, top: `${player.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group focus:outline-none"
                  >
                    <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#111116] border-2 border-[#D4AF37] flex items-center justify-center text-[#F5C542] font-athletic font-black text-xs sm:text-sm shadow-lg group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#09090B] transition-all">
                      {player.number}
                    </div>
                    <span className="mt-1 px-1.5 py-0.5 rounded bg-black/80 text-white font-athletic text-[11px] font-bold group-hover:bg-[#D4AF37] group-hover:text-[#09090B] transition-colors whitespace-nowrap">
                      {player.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="bg-[#14141B] p-3.5 rounded-xl border border-white/10 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-athletic font-bold uppercase tracking-wider text-[#F5C542] mr-1">
                  Substitutions:
                </span>
                {substitutions.map((sub) => (
                  <span
                    key={sub}
                    className="px-2.5 py-0.5 rounded bg-[#0B0B0F] border border-white/15 font-semibold text-neutral-200"
                  >
                    {sub}
                  </span>
                ))}
              </div>

              {selectedPlayer && (
                <div className="p-4 bg-[#14141B] border border-[#D4AF37]/30 rounded-xl flex flex-wrap items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#D4AF37] text-[#09090B] flex items-center justify-center font-athletic font-black text-2xl">
                      #{selectedPlayer.number}
                    </div>
                    <div>
                      <div className="font-athletic text-xl font-black uppercase text-white">
                        {selectedPlayer.name} ({selectedPlayer.position})
                      </div>
                      <div className="text-xs text-neutral-400">Match Form Rating: {selectedPlayer.rating}/10</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="space-y-4 max-w-2xl mx-auto bg-[#14141B] p-6 rounded-xl border border-white/10">
              {[
                { label: 'Possession', home: `${match.possession?.[0] ?? 60}%`, away: `${match.possession?.[1] ?? 40}%`, homePct: match.possession?.[0] ?? 60 },
                { label: 'Expected Goals (xG)', home: `${match.xg?.[0] ?? 2.35}`, away: `${match.xg?.[1] ?? 0.85}`, homePct: 73 },
                { label: 'Total Shots', home: `${match.shots?.[0] ?? 16}`, away: `${match.shots?.[1] ?? 7}`, homePct: 70 },
                { label: 'Shots on Target', home: `${match.shotsOnTarget?.[0] ?? 8}`, away: `${match.shotsOnTarget?.[1] ?? 3}`, homePct: 73 },
              ].map((stat, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="font-athletic text-[#F5C542] font-bold text-sm tabular-nums">
                      {stat.home}
                    </span>
                    <span className="text-neutral-400 uppercase tracking-wider text-[11px]">
                      {stat.label}
                    </span>
                    <span className="font-athletic text-white font-bold text-sm tabular-nums">
                      {stat.away}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-[#0B0B0F] rounded-full overflow-hidden flex">
                    <div style={{ width: `${stat.homePct}%` }} className="bg-[#D4AF37] h-full" />
                    <div style={{ width: `${100 - stat.homePct}%` }} className="bg-neutral-600 h-full" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'commentary' && (
            <div className="space-y-3 max-w-2xl mx-auto">
              {commentary.map((entry, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-lg border text-xs sm:text-sm flex gap-3 ${
                    entry.highlight
                      ? 'bg-[#17171F] border-[#D4AF37] text-white shadow-sm'
                      : 'bg-[#14141B] border-white/10 text-neutral-300'
                  }`}
                >
                  <span className="font-athletic font-black text-[#F5C542] text-base shrink-0 tabular-nums">
                    {entry.minute}'
                  </span>
                  <p className="leading-relaxed">{entry.text}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'poster' && (match.posterImage || match.lineupPoster) && (
            <div className="flex flex-wrap justify-center gap-6">
              {match.posterImage && (
                <img
                  src={match.posterImage}
                  alt={`${match.opponent} Official Match Graphic`}
                  className="max-h-[500px] rounded-xl border border-[#D4AF37]/30 shadow-md object-contain bg-[#0B0B0F]"
                />
              )}
              {match.lineupPoster && (
                <img
                  src={match.lineupPoster}
                  alt={`${match.opponent} Starting XI Graphic`}
                  className="max-h-[500px] rounded-xl border border-[#D4AF37]/30 shadow-md object-contain bg-[#0B0B0F]"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
