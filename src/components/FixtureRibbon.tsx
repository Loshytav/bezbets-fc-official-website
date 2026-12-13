import React, { useState, useEffect } from 'react';
import { Match } from '../types/football';
import { Calendar, MapPin, ChevronRight, Ticket } from 'lucide-react';
import { ClubCrest } from './ClubCrest';

interface FixtureRibbonProps {
  nextMatch: Match;
  onOpenMatchCenter: () => void;
  onOpenTickets: (match: Match) => void;
}

export const FixtureRibbon: React.FC<FixtureRibbonProps> = ({
  nextMatch,
  onOpenMatchCenter,
  onOpenTickets,
}) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const compute = () => {
      const difference = nextMatch.timestamp - Date.now();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };
    compute();
    const timer = setInterval(compute, 1000);
    return () => clearInterval(timer);
  }, [nextMatch.timestamp]);

  const isFinished = nextMatch.status === 'finished';
  const bezbetsGoals = nextMatch.isHome ? (nextMatch.homeScore ?? 0) : (nextMatch.awayScore ?? 0);
  const opponentGoals = nextMatch.isHome ? (nextMatch.awayScore ?? 0) : (nextMatch.homeScore ?? 0);
  const resultLabel = bezbetsGoals > opponentGoals ? 'Full Time · Win · 3 Pts' : bezbetsGoals === opponentGoals ? 'Full Time · Draw · 1 Pt' : 'Full Time · Defeat';
  const resultColor = bezbetsGoals > opponentGoals ? 'text-emerald-400' : bezbetsGoals === opponentGoals ? 'text-[#F5C542]' : 'text-neutral-400';
  const bezbetsScorerText = nextMatch.scorers
    ?.filter((s) => s.team === 'bezbets')
    .map((s) => (s.minute ? `${s.player} ${s.minute}'` : s.player))
    .join(', ');

  return (
    <div className="bg-[#111116] border-b border-[#D4AF37]/20 text-white py-2.5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
            <span className="font-athletic text-[#F5C542] font-bold text-sm tracking-wider uppercase">
              {isFinished ? 'Latest Result' : 'Matchday'}
            </span>
            <span className="text-neutral-600">·</span>
            <span className="text-neutral-200 font-semibold">{nextMatch.competition}</span>
            <span className="text-neutral-600">·</span>
            <span className="text-neutral-400">{nextMatch.round}</span>
          </div>

          <div className="flex items-center gap-3 bg-[#191920] px-3 py-1 rounded border border-[#D4AF37]/25">
            {nextMatch.isHome ? (
              <>
                <div className="flex items-center gap-1.5 font-athletic font-bold text-white text-sm">
                  <ClubCrest size={20} />
                  <span>BEZBETS FC</span>
                </div>
                <span className="font-athletic font-black text-[#F5C542] text-sm tabular-nums">
                  {isFinished ? `${nextMatch.homeScore} - ${nextMatch.awayScore}` : 'VS'}
                </span>
                <div className="flex items-center gap-1.5 font-athletic font-bold text-white text-sm">
                  <span className="text-base">{nextMatch.opponentBadge}</span>
                  <span>{nextMatch.opponent.toUpperCase()}</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-1.5 font-athletic font-bold text-white text-sm">
                  <span className="text-base">{nextMatch.opponentBadge}</span>
                  <span>{nextMatch.opponent.toUpperCase()}</span>
                </div>
                <span className="font-athletic font-black text-[#F5C542] text-sm tabular-nums">
                  {isFinished ? `${nextMatch.homeScore} - ${nextMatch.awayScore}` : 'VS'}
                </span>
                <div className="flex items-center gap-1.5 font-athletic font-bold text-white text-sm">
                  <ClubCrest size={20} />
                  <span>BEZBETS FC</span>
                </div>
              </>
            )}
          </div>

          <div className="hidden xl:flex items-center gap-3 text-neutral-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
              {nextMatch.date}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              {nextMatch.venue}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          {isFinished ? (
            <div className="flex items-center gap-2 font-athletic font-bold text-neutral-200">
              <span className={`${resultColor} text-xs uppercase tracking-wider`}>
                {resultLabel}
              </span>
              {bezbetsScorerText && (
                <span className="text-xs text-[#F5C542] font-bold">
                  Goal: {bezbetsScorerText}
                </span>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 font-athletic font-bold text-neutral-200">
              <span className="text-neutral-400 text-[11px] uppercase tracking-wider mr-1">Kickoff</span>
              <div className="flex items-center gap-1 tabular-nums text-sm">
                <span className="bg-[#1C1C24] px-2 py-0.5 rounded text-white font-extrabold border border-[#D4AF37]/20">
                  {String(timeLeft.days).padStart(2, '0')}d
                </span>
                <span className="text-neutral-600">:</span>
                <span className="bg-[#1C1C24] px-2 py-0.5 rounded text-white font-extrabold border border-[#D4AF37]/20">
                  {String(timeLeft.hours).padStart(2, '0')}h
                </span>
                <span className="text-neutral-600">:</span>
                <span className="bg-[#1C1C24] px-2 py-0.5 rounded text-white font-extrabold border border-[#D4AF37]/20">
                  {String(timeLeft.minutes).padStart(2, '0')}m
                </span>
                <span className="text-neutral-600">:</span>
                <span className="bg-[#1C1C24] px-2 py-0.5 rounded text-[#F5C542] font-extrabold border border-[#D4AF37]/30">
                  {String(timeLeft.seconds).padStart(2, '0')}s
                </span>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            {!isFinished && (
              <button
                onClick={() => onOpenTickets(nextMatch)}
                className="flex items-center gap-1 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-neutral-100 bg-white/5 hover:bg-white/15 border border-white/15 rounded transition-colors whitespace-nowrap shrink-0"
              >
                <Ticket className="w-3 h-3 text-[#F5C542]" />
                Match Pass
              </button>
            )}
            <button
              onClick={onOpenMatchCenter}
              className="flex items-center gap-1 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#09090B] bg-[#D4AF37] hover:bg-[#F5C542] rounded transition-colors whitespace-nowrap shrink-0"
            >
              {isFinished ? 'Match Stats' : 'Preview'}
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
