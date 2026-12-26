import React, { useState } from 'react';
import { Play, ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { NewsArticle } from '../types/football';
import {
  SPONSOR_LOGO_IMAGE,
  IMG_TEAM_FIELD,
  IMG_DENTAL_FULLTIME,
  IMG_EASTERN_HOME_DAY,
  IMG_EASTERN_FULLTIME,
  IMG_AFRICABET_SHOWDOWN,
  YOUTUBE_LIVE_EMBED,
  YOUTUBE_LIVE_URL,
  IMG_DENTAL_AWAY_DAY,
  IMG_DENTAL_LINEUP_STAR,
} from '../data/mockData';

interface HeroSectionProps {
  featuredArticle: NewsArticle;
  headlines: NewsArticle[];
  onReadArticle: (article: NewsArticle) => void;
  onWatchVideo: (videoId: string) => void;
  onOpenMatchCenter: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredArticle,
  headlines,
  onReadArticle,
  onWatchVideo,
  onOpenMatchCenter,
}) => {
  const [posterTab, setPosterTab] = useState<'live' | 'fixture' | 'result'>('fixture');

  return (
    <section className="bg-[#09090B] bg-dot-matrix pt-6 pb-12 sm:pb-16 border-b border-[#D4AF37]/15 relative overflow-hidden">
      {/* Subtle radial championship gold atmosphere */}
      <div
        className="pointer-events-none absolute -top-24 left-1/3 w-[620px] h-[420px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.45) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Editorial Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Feature Headline Card (col-span-8) */}
          <div className="lg:col-span-8 group relative rounded-xl overflow-hidden bg-[#121216] border border-[#D4AF37]/25 flex flex-col justify-end min-h-[460px] sm:min-h-[540px] shadow-2xl">
            <img
              src={IMG_TEAM_FIELD}
              alt="Bezbets FC squad on the pitch"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Measured Scrim for 4.5:1+ contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/85 via-transparent to-transparent" />

            <div className="relative z-10 p-6 sm:p-8 lg:p-10 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                <span className="text-[#F5C542]">{featuredArticle.kicker}</span>
                <span className="text-neutral-500">·</span>
                <span className="text-neutral-200 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Raylton Recreation Club
                </span>
              </div>

              <h1 className="font-athletic text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] max-w-3xl text-balance">
                {featuredArticle.title}
              </h1>

              <p className="text-neutral-300 text-sm sm:text-base max-w-2xl line-clamp-2 leading-relaxed">
                {featuredArticle.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onReadArticle(featuredArticle)}
                  className="px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#09090B] bg-[#D4AF37] hover:bg-[#F5C542] rounded-md transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 shadow-md"
                >
                  Read Team News
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={YOUTUBE_LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-black/60 hover:bg-black/85 border border-[#D4AF37]/40 hover:border-[#F5C542] rounded-md transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 backdrop-blur-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  Watch the replay on YouTube
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Matchday Poster / Lineup + Headlines (col-span-4) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-5">
            {/* Official Matchday Poster & Starting Lineup Card */}
            <div className="bg-[#131318] rounded-xl border border-[#D4AF37]/25 p-4 shadow-lg space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="font-athletic text-lg font-black uppercase tracking-tight text-white">
                  Final <span className="text-[#F5C542]">Showdown</span>
                </span>
                <span className="text-[11px] font-bold uppercase text-[#F5C542] flex items-center gap-1 tabular-nums">
                  <Calendar className="w-3.5 h-3.5" />
                  27 Dec · 16:00
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1 p-1 bg-[#0B0B0F] rounded-md border border-white/10">
                {([
                  ['fixture', 'Next Match'],
                  ['live', 'Replay'],
                  ['result', 'Eastern FT'],
                ] as const).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setPosterTab(key)}
                    className={`py-1.5 text-[11px] font-bold uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 ${
                      posterTab === key
                        ? 'bg-[#D4AF37] text-[#09090B]'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="rounded-lg overflow-hidden border border-[#D4AF37]/20 bg-[#0A0A0D]">
                {posterTab === 'live' ? (
                  <div className="aspect-video w-full">
                    <iframe
                      src={YOUTUBE_LIVE_EMBED}
                      title="Bezbets FC vs Eastern FC live stream"
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <img
                    src={posterTab === 'fixture' ? IMG_AFRICABET_SHOWDOWN : IMG_EASTERN_FULLTIME}
                    alt={
                      posterTab === 'fixture'
                        ? 'Final Showdown: Bezbets FC v AfricaBet Bulawayo FC, Sunday 27 December 2026, 16:00, Raylton Recreation Club'
                        : 'Full time: Bezbets FC 0-1 Eastern FC, Sunday 20 December 2026, Raylton Recreation Club'
                    }
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain"
                  />
                )}
              </div>
              {posterTab === 'live' && (
                <a
                  href={YOUTUBE_LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-[11px] font-bold uppercase tracking-wider text-neutral-400 hover:text-[#F5C542]"
                >
                  Stream not playing? Open it on YouTube ↗
                </a>
              )}

              <button
                onClick={onOpenMatchCenter}
                className="w-full py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-[#09090B] bg-[#D4AF37] hover:bg-[#F5C542] rounded-md transition-colors flex items-center justify-center gap-2"
              >
                Open Match Center
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Latest Headlines Compact Feed */}
            <div className="bg-[#131318] rounded-xl border border-white/10 p-4 shadow-lg flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <h2 className="font-athletic text-lg font-black uppercase tracking-tight text-white">
                  Latest Headlines
                </h2>
                <a href="#news" className="text-xs font-bold uppercase text-[#F5C542] hover:underline">
                  All News
                </a>
              </div>

              <div className="divide-y divide-white/10">
                {headlines.slice(0, 2).map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onReadArticle(item)}
                    className="py-2.5 cursor-pointer group flex gap-3 items-center"
                  >
                    <div className="w-14 h-14 rounded-md overflow-hidden bg-[#1D1D24] border border-white/10 shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#F5C542]">
                        {item.kicker}
                      </div>
                      <h3 className="font-athletic text-sm font-bold uppercase text-white group-hover:text-[#F5C542] transition-colors leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Club Snapshot Strip below Hero */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-xl bg-[#131318] border border-[#D4AF37]/20 shadow-lg items-center">
          <div className="space-y-0.5 border-r border-white/10 pr-4 last:border-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
              Latest Result
            </div>
            <div className="font-athletic text-xl font-black text-[#F5C542] tabular-nums truncate">
              Amastreetkidz 3 - 1 Bezbets <span className="text-xs font-semibold text-neutral-400">Hartsfield</span>
            </div>
          </div>

          <div className="space-y-0.5 border-r border-white/10 pr-4 last:border-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
              Previous Result
            </div>
            <div className="font-athletic text-xl font-black text-white tabular-nums truncate">
              Bezbets 0 - 1 Eastern <span className="text-xs font-semibold text-[#D4AF37]">Raylton</span>
            </div>
          </div>

          <div className="space-y-0.5 border-r border-white/10 pr-4 last:border-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
              Star of Matchday
            </div>
            <div className="font-athletic text-xl font-black text-white truncate">
              #4 Kingdom Moyo
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                Match Sponsor
              </div>
              <div className="font-athletic text-lg font-black text-[#F5C542]">
                BEZBETS
              </div>
            </div>
            <div className="bg-white/95 rounded px-2 py-1 shrink-0">
              <img
                src={SPONSOR_LOGO_IMAGE}
                alt="Bezbets Sponsor Logo"
                referrerPolicy="no-referrer"
                className="h-8 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
