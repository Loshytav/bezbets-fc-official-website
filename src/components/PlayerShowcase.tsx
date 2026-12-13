import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowLeft, ArrowUpRight, Shirt } from 'lucide-react';
import { Player, Match } from '../types/football';
import { PLAYER_CUTOUTS } from '../data/cutouts';
import { ClubCrest } from './ClubCrest';

/**
 * Squad showcase modelled on the reference design:
 *  - BROWSE: tall player cards in a sliding carousel. The centre card is enlarged, the player's
 *    head breaks out of the top of the card, a big shirt-number badge sits on the shoulder and the
 *    name is set huge underneath. Side cards are smaller and dimmer.
 *  - DETAIL: full player profile (name + number, stats panel, form curve, next matches),
 *    big portrait on the right, prev/next arrows and progress rings.
 */

const CARD_W = 300;
const CARD_H = 400;
const HEAD = 46; // how far the head rises above the card
const CARD_POLY = 'polygon(0 26px, 26px 0, calc(100% - 26px) 0, 100% 26px, 100% 344px, 50% 400px, 0 344px)';
const PHOTO_POLY = `polygon(0 0, 100% 0, 100% ${HEAD + 344}px, 50% ${HEAD + CARD_H}px, 0 ${HEAD + 344}px)`;
const RAYS =
  'repeating-conic-gradient(from 0deg at 50% 108%, rgba(245,197,66,0.075) 0deg 5deg, transparent 5deg 11deg)';

export type ShowcaseMode = 'browse' | 'detail';

interface PlayerShowcaseProps {
  players: Player[];
  matches: Match[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  mode: ShowcaseMode;
  onModeChange: (mode: ShowcaseMode) => void;
  onOpenCard: (player: Player) => void;
}

const splitName = (name: string) => {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return { first: 'Bezbets FC', last: parts[0] };
  return { first: parts.slice(0, -1).join(' '), last: parts[parts.length - 1] };
};

/** How many cards are visible on each side of the centre card for the current viewport. */
function useReach() {
  const [reach, setReach] = useState(2);
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setReach(w >= 1100 ? 2 : w >= 720 ? 1 : 0);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return reach;
}

/** Gold silhouette used until a player has a real cut-out photo. */
const Silhouette: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 200 260" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="silhouette-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F5C542" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.12" />
      </linearGradient>
    </defs>
    <circle cx="100" cy="92" r="34" fill="url(#silhouette-gold)" />
    <path d="M22 260 C22 196 58 158 100 158 C142 158 178 196 178 260 Z" fill="url(#silhouette-gold)" />
  </svg>
);

const ringRadius = 36;
const ringCircumference = 2 * Math.PI * ringRadius;

const Ring: React.FC<{ value: number; label: string; stroke: string }> = ({ value, label, stroke }) => (
  <div className="flex flex-col items-center text-center gap-1.5">
    <div className="relative w-[84px] h-[84px] flex items-center justify-center">
      <svg className="w-[84px] h-[84px] -rotate-90" viewBox="0 0 88 88">
        <circle cx="44" cy="44" r={ringRadius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
        <motion.circle
          cx="44"
          cy="44"
          r={ringRadius}
          fill="none"
          stroke={stroke}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={ringCircumference}
          initial={{ strokeDashoffset: ringCircumference }}
          animate={{ strokeDashoffset: ringCircumference * (1 - value / 100) }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          key={`${label}-${value}`}
        />
      </svg>
      <span className="absolute font-athletic text-xl font-black text-white tabular-nums">{value}%</span>
    </div>
    <span className="text-[11px] font-semibold text-neutral-300 max-w-[96px] leading-tight">{label}</span>
  </div>
);

export const PlayerShowcase: React.FC<PlayerShowcaseProps> = ({
  players,
  matches,
  activeIndex,
  onIndexChange,
  mode,
  onModeChange,
  onOpenCard,
}) => {
  const reach = useReach();
  const len = players.length;
  const active = players[activeIndex] ?? players[0];

  const step = (delta: number) => {
    if (len === 0) return;
    onIndexChange((((activeIndex + delta) % len) + len) % len);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'Enter' && mode === 'browse') onModeChange('detail');
    else if (e.key === 'Escape' && mode === 'detail') onModeChange('browse');
  };

  if (!active) return null;

  const offsetOf = (i: number) => {
    let off = (((i - activeIndex) % len) + len) % len;
    if (off > len / 2) off -= len;
    return off;
  };

  // Derived telemetry (same formulas the site already used)
  const minutesPlayed = active.appearances * 78;
  const conversionRate =
    active.roleGroup === 'Goalkeeper'
      ? Math.min(92, Math.round(((active.cleanSheets ?? 4) / Math.max(1, active.appearances)) * 100))
      : Math.min(88, Math.round(((active.goals + active.assists) / Math.max(1, active.appearances)) * 45) + 12);
  const impactScore = Math.min(96, 68 + Math.round((active.appearances + active.goals + active.assists) * 0.55));
  const soonMatches = matches.slice(0, 2);
  const activeCutout = PLAYER_CUTOUTS[active.id];
  const { first: activeFirst, last: activeLast } = splitName(active.fullName);

  return (
    <div className="pt-8 pb-6 outline-none" tabIndex={0} onKeyDown={onKeyDown} aria-label="Squad showcase">
      <AnimatePresence mode="wait" initial={false}>
        {mode === 'browse' ? (
          <motion.div
            key="browse"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-end justify-between gap-4 mb-2">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#F5C542]">
                  Bulawayo Bezbets FC · Season 2026
                </div>
                <h2 className="font-athletic text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
                  First Team Squad
                </h2>
              </div>
              <div className="font-athletic text-sm font-bold tracking-widest text-neutral-400 tabular-nums">
                <span className="text-[#F5C542]">{String(activeIndex + 1).padStart(2, '0')}</span> /{' '}
                {String(len).padStart(2, '0')}
              </div>
            </div>

            {/* Carousel stage */}
            <motion.div
              className="relative h-[560px] sm:h-[610px] select-none touch-pan-y"
              onPanEnd={(_, info) => {
                if (info.offset.x < -60) step(1);
                else if (info.offset.x > 60) step(-1);
              }}
            >
              {/* Stadium glow behind the centre card */}
              <div
                className="pointer-events-none absolute left-1/2 top-[40px] -translate-x-1/2 w-[620px] h-[520px] rounded-full opacity-40 blur-3xl"
                style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.38) 0%, transparent 68%)' }}
              />

              {players.map((p, i) => {
                const off = offsetOf(i);
                const abs = Math.abs(off);
                const visible = abs <= reach;
                const isCenter = off === 0;
                const x = off === 0 ? 0 : Math.sign(off) * (abs === 1 ? 292 : 500);
                const scale = isCenter ? 1 : abs === 1 ? 0.7 : 0.5;
                const y = isCenter ? 0 : abs === 1 ? 34 : 64;
                const cutout = PLAYER_CUTOUTS[p.id];
                const { first, last } = splitName(p.fullName);

                return (
                  <motion.div
                    key={p.id}
                    className="absolute left-1/2 top-[84px] cursor-pointer"
                    style={{
                      width: CARD_W,
                      marginLeft: -CARD_W / 2,
                      zIndex: 30 - abs * 10,
                      pointerEvents: visible ? 'auto' : 'none',
                    }}
                    initial={false}
                    animate={{
                      x,
                      y,
                      scale: visible ? scale : 0.4,
                      opacity: !visible ? 0 : isCenter ? 1 : abs === 1 ? 0.82 : 0.5,
                    }}
                    whileHover={visible && !isCenter ? { opacity: 1 } : undefined}
                    transition={{ type: 'spring', stiffness: 210, damping: 27 }}
                    onClick={() => (isCenter ? onModeChange('detail') : onIndexChange(i))}
                  >
                    <div className="relative" style={{ height: CARD_H }}>
                      {/* Card body (chamfered top, pointed bottom) */}
                      <div
                        style={{
                          filter: isCenter
                            ? 'drop-shadow(0 0 1.5px rgba(245,197,66,0.95)) drop-shadow(0 26px 44px rgba(212,175,55,0.22))'
                            : 'drop-shadow(0 0 1px rgba(212,175,55,0.5))',
                        }}
                        className="absolute inset-0"
                      >
                        <div
                          className="absolute inset-0"
                          style={{
                            clipPath: CARD_POLY,
                            background: `${RAYS}, linear-gradient(180deg, #2b2410 0%, #17140c 45%, #0c0c10 100%)`,
                          }}
                        >
                          {!cutout && (
                            <>
                              <Silhouette className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[86%]" />
                              <div className="absolute top-8 left-1/2 -translate-x-1/2 opacity-40">
                                <ClubCrest size={58} />
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Player cut-out: clipped at the card bottom but free to rise above the top */}
                      {cutout && (
                        <div
                          className="absolute left-0 right-0 overflow-hidden"
                          style={{ top: -HEAD, height: CARD_H + HEAD, clipPath: PHOTO_POLY }}
                        >
                          <img
                            src={cutout}
                            alt={p.fullName}
                            draggable={false}
                            className="w-full h-full object-cover object-top"
                          />
                          <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#09090B] via-[#09090B]/55 to-transparent" />
                        </div>
                      )}
                      {!cutout && (
                        <div
                          className="absolute left-0 right-0 bottom-0 h-[46%] bg-gradient-to-t from-[#09090B] via-[#09090B]/50 to-transparent"
                          style={{ clipPath: CARD_POLY }}
                        />
                      )}

                      {/* Side cards: number + name inside the shield */}
                      {!isCenter && (
                        <div className="absolute bottom-9 inset-x-3 text-center z-10">
                          <div className="w-10 h-10 mx-auto mb-1.5 rounded-full bg-gradient-to-br from-[#F5C542] to-[#B68D1B] text-[#09090B] font-athletic font-black text-lg flex items-center justify-center shadow-lg tabular-nums">
                            {p.number}
                          </div>
                          <div className="font-athletic text-lg font-extrabold uppercase text-white truncate leading-tight">
                            {p.name}
                          </div>
                        </div>
                      )}

                      {/* Centre card: shoulder badge + oversized name */}
                      {isCenter && (
                        <>
                          <motion.div
                            key={`badge-${p.id}`}
                            initial={{ scale: 0, rotate: -25 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                            className="absolute -top-[34px] -right-5 z-30 w-[96px] h-[96px] rounded-full bg-gradient-to-br from-[#F5C542] via-[#D4AF37] to-[#A87D12] text-[#09090B] flex items-center justify-center font-athletic text-[54px] font-black shadow-[0_14px_34px_rgba(212,175,55,0.45)] border-[3px] border-[#0A0A0D] tabular-nums"
                          >
                            {p.number}
                          </motion.div>

                          <div className="absolute z-30 text-center" style={{ top: CARD_H - 74, left: -90, right: -90 }}>
                            <div className="text-[13px] font-semibold uppercase tracking-[0.34em] text-white/85">
                              {first}
                            </div>
                            <h3
                              className="font-athletic font-black uppercase tracking-tight text-white leading-[0.9] drop-shadow-[0_6px_18px_rgba(0,0,0,0.7)] whitespace-nowrap"
                              style={{ fontSize: last.length > 9 ? 58 : last.length > 7 ? 68 : 80 }}
                            >
                              {last}
                            </h3>
                            <div className="mt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5C542]">
                              {p.position} · Tap to open profile
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Rotated position label, like the reference */}
              {reach >= 1 && (
                <div
                  className="absolute z-40 hidden md:flex items-center justify-center w-6 h-48 pointer-events-none"
                  style={{ left: 'calc(50% + 154px)', top: 190 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={active.roleGroup}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      className="-rotate-90 whitespace-nowrap font-athletic text-sm font-bold uppercase tracking-[0.34em] text-[#D4AF37]"
                    >
                      {active.roleGroup}s
                    </motion.span>
                  </AnimatePresence>
                </div>
              )}

              {/* Arrows */}
              <button
                onClick={() => step(-1)}
                className="absolute left-0 sm:left-2 top-[300px] z-50 w-11 h-11 rounded-full bg-[#17171F]/90 hover:bg-[#D4AF37] text-white hover:text-[#09090B] border border-white/15 flex items-center justify-center transition-colors backdrop-blur"
                aria-label="Previous player"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => step(1)}
                className="absolute right-0 sm:right-2 top-[300px] z-50 w-11 h-11 rounded-full bg-[#17171F]/90 hover:bg-[#D4AF37] text-white hover:text-[#09090B] border border-white/15 flex items-center justify-center transition-colors backdrop-blur"
                aria-label="Next player"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative"
          >
            <button
              onClick={() => onModeChange('browse')}
              className="mb-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#15151B] hover:bg-[#D4AF37] text-neutral-200 hover:text-[#09090B] border border-white/10 text-[11px] font-bold uppercase tracking-widest transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to squad
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* LEFT: identity + telemetry */}
              <motion.div
                key={`info-${active.id}`}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 160, damping: 22 }}
                className="lg:col-span-7 space-y-6 order-2 lg:order-1"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 rounded bg-[#D4AF37] text-[#09090B] font-athletic font-black text-xs uppercase tracking-widest">
                      {active.roleGroup}
                    </span>
                    <span className="text-xs font-semibold text-neutral-300">
                      {active.nationality} · {active.position}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <h2 className="font-athletic text-5xl sm:text-6xl xl:text-7xl font-black uppercase tracking-tight text-white leading-[0.95]">
                      <span className="block text-lg sm:text-xl font-semibold tracking-[0.3em] text-white/80 mb-1">
                        {activeFirst}
                      </span>
                      {activeLast}
                    </h2>
                    <div className="relative w-16 h-16 rounded-full bg-[#17171F] border-2 border-[#D4AF37] flex flex-col items-center justify-center shrink-0 shadow-[0_0_28px_rgba(212,175,55,0.3)]">
                      <Shirt className="w-5 h-5 text-[#D4AF37]/70 absolute top-1.5" />
                      <span className="font-athletic font-black text-xl text-[#F5C542] mt-3 tabular-nums">
                        {active.number}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-neutral-300 leading-relaxed max-w-xl">{active.bio}</p>
                </div>

                {/* Frosted telemetry panel */}
                <div className="rounded-2xl p-5 sm:p-6 space-y-6 border border-[#D4AF37]/25 bg-[#13131A]/80 backdrop-blur shadow-2xl">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-white/10">
                    {[
                      { label: 'Minutes Played', value: minutesPlayed, gold: false },
                      { label: 'Appearances', value: active.appearances, gold: true },
                      {
                        label: active.roleGroup === 'Goalkeeper' ? 'Clean Sheets' : 'Goals',
                        value: active.roleGroup === 'Goalkeeper' ? active.cleanSheets ?? 0 : active.goals,
                        gold: false,
                      },
                      { label: 'Assists', value: active.assists, gold: false },
                    ].map((s) => (
                      <div key={s.label} className="space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                          {s.label}
                        </div>
                        <div
                          className={`font-athletic text-4xl font-black tabular-nums ${
                            s.gold ? 'text-[#F5C542]' : 'text-white'
                          }`}
                        >
                          {s.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pb-5 border-b border-white/10">
                    <div className="sm:col-span-5 space-y-2">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                        Season Form Curve
                      </div>
                      <svg viewBox="0 0 180 42" className="w-full h-11 overflow-visible">
                        <motion.path
                          key={`form-${active.id}`}
                          d="M 4 30 Q 26 24 44 26 T 82 18 T 122 20 T 156 10 L 176 8"
                          fill="none"
                          stroke="#D4AF37"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.1, ease: 'easeOut' }}
                        />
                        <circle cx="176" cy="8" r="3.5" fill="#F5C542" />
                      </svg>
                    </div>
                    <div className="sm:col-span-7 grid grid-cols-3 gap-3 text-center sm:text-left">
                      <div>
                        <div className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">
                          DOB / Age
                        </div>
                        <div className="font-athletic text-xl font-bold text-white tabular-nums">
                          {active.dob || (active.age ? `${active.age} yrs` : 'First Team')}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">
                          Best Foot
                        </div>
                        <div className="font-athletic text-xl font-bold text-[#F5C542]">
                          {active.bestFoot || 'Balanced'}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">
                          Kit Number
                        </div>
                        <div className="font-athletic text-xl font-bold text-white tabular-nums">
                          #{active.number}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                      Match Schedule
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {soonMatches.map((m) => (
                        <div
                          key={m.id}
                          className="p-3 rounded-xl bg-[#0B0B0F] border border-white/10 flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <ClubCrest size={26} />
                            <span className="font-athletic font-bold uppercase text-white truncate">Bezbets</span>
                          </div>
                          <div className="text-center shrink-0 px-2">
                            <div className="font-athletic font-black text-sm text-[#F5C542] tabular-nums">
                              {m.status === 'finished' ? `${m.homeScore} - ${m.awayScore}` : m.time.replace(' CAT', '')}
                            </div>
                            <div className="text-[9px] uppercase text-neutral-500">
                              {m.status === 'finished' ? 'FT' : m.date.split(',').pop()?.trim().replace(/ 2026$/, '')}
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 min-w-0 justify-end">
                            <span className="font-athletic font-bold uppercase text-neutral-200 truncate">
                              {m.opponentShort}
                            </span>
                            <span className="text-base">{m.opponentBadge}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onOpenCard(active)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#F5C542] text-[#09090B] font-bold text-xs uppercase tracking-wider shadow-lg transition-colors"
                >
                  Open official player card
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>

              {/* RIGHT: portrait + arrows + rings */}
              <div className="lg:col-span-5 order-1 lg:order-2 relative flex items-end justify-center gap-4 min-h-[420px] lg:min-h-[640px]">
                <div
                  className="pointer-events-none absolute left-1/2 bottom-6 -translate-x-1/2 w-[420px] h-[420px] rounded-full opacity-60 blur-2xl"
                  style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.45) 0%, transparent 66%)' }}
                />
                <div className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 font-athletic font-black text-[200px] leading-none text-transparent select-none"
                  style={{ WebkitTextStroke: '2px rgba(212,175,55,0.22)' }}>
                  {active.number}
                </div>

                <motion.div
                  key={`photo-${active.id}`}
                  initial={{ opacity: 0, x: 60, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  transition={{ type: 'spring', stiffness: 140, damping: 22 }}
                  className="relative z-10 w-full max-w-[340px] h-[460px] lg:h-[620px]"
                >
                  {activeCutout ? (
                    <div
                      className="absolute inset-0"
                      style={{
                        WebkitMaskImage: 'linear-gradient(to bottom, #000 62%, transparent 96%)',
                        maskImage: 'linear-gradient(to bottom, #000 62%, transparent 96%)',
                      }}
                    >
                      <img
                        src={activeCutout}
                        alt={active.fullName}
                        draggable={false}
                        className="w-full h-[165%] object-cover object-top drop-shadow-[0_18px_40px_rgba(0,0,0,0.6)]"
                      />
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-end justify-center">
                      <Silhouette className="w-[88%]" />
                    </div>
                  )}
                </motion.div>

                <div className="relative z-20 flex lg:flex-col items-center gap-6 shrink-0 self-center">
                  <div className="flex lg:flex-col gap-2">
                    <button
                      onClick={() => step(-1)}
                      className="w-10 h-10 rounded-full bg-[#17171F] hover:bg-[#D4AF37] text-white hover:text-[#09090B] border border-white/15 flex items-center justify-center transition-colors"
                      aria-label="Previous player"
                    >
                      <ChevronLeft className="w-5 h-5 lg:rotate-90" />
                    </button>
                    <button
                      onClick={() => step(1)}
                      className="w-10 h-10 rounded-full bg-[#17171F] hover:bg-[#D4AF37] text-white hover:text-[#09090B] border border-white/15 flex items-center justify-center transition-colors"
                      aria-label="Next player"
                    >
                      <ChevronRight className="w-5 h-5 lg:rotate-90" />
                    </button>
                  </div>
                  <Ring
                    value={conversionRate}
                    stroke="#F5C542"
                    label={active.roleGroup === 'Goalkeeper' ? 'Clean Sheet Rate' : 'Goal Involvement'}
                  />
                  <Ring value={impactScore} stroke="#D4AF37" label="Matchday Impact" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
