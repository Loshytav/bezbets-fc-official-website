import React, { useState } from 'react';
import { Calendar, MapPin, ChevronRight, Ticket, Video, Radio, Image as ImageIcon, X } from 'lucide-react';
import { Match } from '../types/football';
import { ClubCrest } from './ClubCrest';

interface FixturesSectionProps {
  matches: Match[];
  onOpenMatchCenter: (match: Match) => void;
  onOpenTickets: (match: Match) => void;
  onWatchHighlights: (match: Match) => void;
}

export const FixturesSection: React.FC<FixturesSectionProps> = ({
  matches,
  onOpenMatchCenter,
  onOpenTickets,
  onWatchHighlights,
}) => {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'results'>('all');
  const [posterPreview, setPosterPreview] = useState<{ title: string; image: string } | null>(null);

  const displayedMatches =
    filter === 'all'
      ? matches
      : matches.filter((m) => (filter === 'upcoming' ? m.status === 'upcoming' : m.status === 'finished'));

  return (
    <section id="fixtures" className="py-16 bg-[#0D0D12] border-b border-[#D4AF37]/15 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#F5C542]">
              Bulawayo Match Calendar · Nov – Dec 2026
            </div>
            <h2 className="font-athletic text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mt-1">
              Fixtures &amp; Results
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#16161D] rounded-lg border border-white/10 self-start sm:self-auto">
            {(['all', 'upcoming', 'results'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab
                    ? 'bg-[#D4AF37] text-[#09090B]'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {tab === 'all' ? 'All Matches' : tab === 'upcoming' ? 'Upcoming' : 'Results'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedMatches.map((match) => (
            <div
              key={match.id}
              className="bg-[#14141B] rounded-xl border border-white/10 hover:border-[#D4AF37]/50 transition-all overflow-hidden flex flex-col justify-between shadow-lg"
            >
              <div className="p-4 px-5 border-b border-white/10 bg-[#0B0B0F] text-white flex items-center justify-between text-xs">
                <span className="font-bold text-[#F5C542] uppercase tracking-wider">
                  {match.competition}
                </span>
                <span className="text-neutral-300 font-semibold">{match.round}</span>
              </div>

              {/* Official Match Poster Graphic Thumbnail */}
              {match.posterImage && (
                <div className="relative aspect-[4/4] bg-[#0A0A0E] overflow-hidden border-b border-white/10 group">
                  <img
                    src={match.posterImage}
                    alt={`${match.opponent} Match Graphic`}
                    referrerPolicy="no-referrer"
                    onClick={() =>
                      setPosterPreview({
                        title: `${match.opponent} · ${match.date}`,
                        image: match.posterImage!,
                      })
                    }
                    className="w-full h-full object-contain cursor-pointer group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-2 right-2 flex items-center gap-1.5">
                    {match.lineupPoster && (
                      <button
                        type="button"
                        onClick={() =>
                          setPosterPreview({
                            title: `Starting XI vs ${match.opponent}`,
                            image: match.lineupPoster!,
                          })
                        }
                        className="bg-[#D4AF37] hover:bg-[#F5C542] text-[#09090B] px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow"
                      >
                        Starting XI
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setPosterPreview({
                          title: `${match.opponent} · ${match.date}`,
                          image: match.posterImage!,
                        })
                      }
                      className="bg-black/85 hover:bg-black text-white border border-white/20 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow"
                    >
                      <ImageIcon className="w-3 h-3 text-[#F5C542]" />
                      Poster
                    </button>
                  </div>
                </div>
              )}

              <div className="p-6 space-y-5 flex-1">
                <div className="flex items-center justify-between gap-3">
                  {/* Left Side (Home Team) */}
                  <div className="flex flex-col items-center text-center flex-1">
                    {match.isHome ? (
                      <>
                        <ClubCrest size={42} />
                        <span className="font-athletic font-bold text-white text-sm mt-2 uppercase leading-tight">
                          Bulawayo Bezbets FC
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="w-10 h-10 rounded-full bg-[#1C1C24] border border-white/15 flex items-center justify-center text-xl">
                          {match.opponentBadge}
                        </div>
                        <span className="font-athletic font-bold text-white text-sm mt-2 uppercase leading-tight">
                          {match.opponent}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Center Score / VS */}
                  <div className="text-center px-2 shrink-0">
                    {match.status === 'finished' ? (() => {
                      const bezbetsScore = match.isHome ? (match.homeScore ?? 0) : (match.awayScore ?? 0);
                      const oppScore = match.isHome ? (match.awayScore ?? 0) : (match.homeScore ?? 0);
                      const didWin = bezbetsScore > oppScore;
                      const didDraw = bezbetsScore === oppScore;

                      return (
                        <div>
                          <div className="font-athletic text-3xl font-black text-white tabular-nums tracking-wider">
                            <span className={match.isHome ? 'text-[#F5C542]' : 'text-neutral-300'}>
                              {match.homeScore}
                            </span>
                            <span className="text-neutral-600 mx-1.5">-</span>
                            <span className={!match.isHome ? 'text-[#F5C542]' : 'text-neutral-300'}>
                              {match.awayScore}
                            </span>
                          </div>
                          <div
                            className={`text-[10px] font-bold uppercase tracking-wider mt-0.5 ${
                              didWin
                                ? 'text-emerald-400'
                                : didDraw
                                ? 'text-[#F5C542]'
                                : 'text-neutral-400'
                            }`}
                          >
                            {didWin ? 'Full Time · Win' : didDraw ? 'Full Time · Draw' : 'Full Time · Loss'}
                          </div>
                        </div>
                      );
                    })() : (
                      <div>
                        <div className="font-athletic text-2xl font-black text-[#F5C542] uppercase tracking-wider">
                          VS
                        </div>
                        <div className="text-xs text-neutral-300 font-bold mt-1">
                          {match.time}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Side (Away Team) */}
                  <div className="flex flex-col items-center text-center flex-1">
                    {match.isHome ? (
                      <>
                        <div className="w-10 h-10 rounded-full bg-[#1C1C24] border border-white/15 flex items-center justify-center text-xl">
                          {match.opponentBadge}
                        </div>
                        <span className="font-athletic font-bold text-white text-sm mt-2 uppercase leading-tight">
                          {match.opponent}
                        </span>
                      </>
                    ) : (
                      <>
                        <ClubCrest size={42} />
                        <span className="font-athletic font-bold text-white text-sm mt-2 uppercase leading-tight">
                          Bulawayo Bezbets FC
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Goalscorers summary */}
                {match.scorers && match.scorers.some((s) => s.team === 'bezbets') && (
                  <div className="p-2.5 rounded-lg bg-[#0B0B0F] border border-[#D4AF37]/20 text-[11px] text-neutral-200">
                    <span className="font-bold uppercase text-[#F5C542] block mb-0.5">
                      Bezbets Scorers:
                    </span>
                    <span className="font-semibold">
                      {match.scorers
                        .filter((s) => s.team === 'bezbets')
                        .map((s) => (s.minute ? `${s.player} (${s.minute}')` : s.player))
                        .join(' · ')}
                    </span>
                  </div>
                )}

                <div className="space-y-1.5 pt-2 text-xs text-neutral-400 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="font-medium text-neutral-300">{match.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="truncate font-medium text-neutral-300">{match.venue}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#0B0B0F] border-t border-white/10 flex items-center justify-between gap-2">
                {match.status === 'finished' ? (
                  <>
                    <button
                      onClick={() => onWatchHighlights(match)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded text-xs font-bold uppercase tracking-wider text-neutral-200 bg-[#181820] border border-white/15 hover:border-[#D4AF37] transition-colors"
                    >
                      <Video className="w-3.5 h-3.5 text-[#F5C542]" />
                      Action
                    </button>
                    <button
                      onClick={() => onOpenMatchCenter(match)}
                      className="flex-1 flex items-center justify-center gap-1 py-2 px-3 rounded text-xs font-bold uppercase tracking-wider text-[#09090B] bg-[#D4AF37] hover:bg-[#F5C542] transition-colors"
                    >
                      Match Stats
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => onOpenTickets(match)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded text-xs font-bold uppercase tracking-wider text-neutral-200 bg-[#181820] border border-white/15 hover:border-[#D4AF37] transition-colors"
                    >
                      <Ticket className="w-3.5 h-3.5 text-[#F5C542]" />
                      Match Pass
                    </button>
                    <button
                      onClick={() => onOpenMatchCenter(match)}
                      className="flex-1 flex items-center justify-center gap-1 py-2 px-3 rounded text-xs font-bold uppercase tracking-wider text-[#09090B] bg-[#D4AF37] hover:bg-[#F5C542] transition-colors"
                    >
                      <Radio className="w-3.5 h-3.5" />
                      Match Center
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Match Poster Lightbox */}
      {posterPreview && (
        <div
          onClick={() => setPosterPreview(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-xl w-full bg-[#131318] border border-[#D4AF37]/40 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="p-4 bg-[#D4AF37] text-[#09090B] flex items-center justify-between">
              <span className="font-athletic font-black uppercase tracking-wider text-sm">
                {posterPreview.title}
              </span>
              <button
                onClick={() => setPosterPreview(null)}
                className="p-1 text-[#09090B]/80 hover:text-[#09090B]"
                aria-label="Close match poster"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={posterPreview.image}
              alt={posterPreview.title}
              className="w-full max-h-[80vh] object-contain bg-[#09090B]"
            />
          </div>
        </div>
      )}
    </section>
  );
};
