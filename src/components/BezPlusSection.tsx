import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, Sparkles, X, Clock, Eye } from 'lucide-react';
import { VideoItem } from '../types/football';
import { YOUTUBE_LIVE_EMBED, YOUTUBE_LIVE_URL } from '../data/mockData';

interface BezPlusSectionProps {
  videos: VideoItem[];
  activeVideoId: string | null;
  onSelectVideo: (video: VideoItem) => void;
}

export const BezPlusSection: React.FC<BezPlusSectionProps> = ({ videos }) => {
  const [modalVideo, setModalVideo] = useState<VideoItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(35);

  const handleOpenVideo = (video: VideoItem) => {
    setModalVideo(video);
    setIsPlaying(true);
    setPlaybackProgress(15);
  };

  return (
    <section id="bezplus" className="py-16 sm:py-20 bg-[#0A0A0E] text-white relative overflow-hidden border-b border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F5C542]">
              <Sparkles className="w-4 h-4" />
              <span>BEZ TV · Matchday Action &amp; Touchline Gallery</span>
            </div>
            <h2 className="font-athletic text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mt-1">
              On The Pitch &amp; In The Huddle
            </h2>
          </div>

          <div className="text-neutral-400 text-xs max-w-sm sm:text-right">
            Real matchday footage from Portuguese Club, Raylton Recreation Centre, and touchline briefings.
          </div>
        </div>

        {/* Live match stream */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 rounded-xl overflow-hidden border border-red-500/40 bg-black shadow-2xl">
            <div className="aspect-video w-full">
              <iframe
                src={YOUTUBE_LIVE_EMBED}
                title="Bezbets FC vs Eastern FC live stream"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-red-600 text-white text-[11px] font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" /> Live Stream
            </div>
            <h3 className="font-athletic text-3xl font-black uppercase leading-none">
              Bezbets FC <span className="text-[#F5C542]">vs</span> Eastern FC
            </h3>
            <p className="text-neutral-300 text-sm">
              Sunday 20 December 2026 · Kick-off 16:00HRS · Raylton Recreation Club, Bulawayo.
              The stream goes live at kick-off. Until then the player shows the countdown.
            </p>
            <a
              href={YOUTUBE_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 rounded-md transition-colors"
            >
              <Play className="w-4 h-4 fill-current" /> Watch on YouTube
            </a>
          </div>
        </div>

        {/* Featured Team Field Banner */}
        <div className="mt-8 relative rounded-xl overflow-hidden border border-[#D4AF37]/25 bg-[#13131A] group">
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full relative">
            <img
              src={videos[0].thumbnail}
              alt={videos[0].title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/60 to-transparent" />

            <button
              onClick={() => handleOpenVideo(videos[0])}
              className="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D4AF37] hover:bg-[#F5C542] text-[#09090B] flex items-center justify-center shadow-2xl transition-all group-hover:scale-110"
              aria-label="Play featured video"
            >
              <Play className="w-8 h-8 fill-current ml-1" />
            </button>

            <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-[#F5C542] inline-block">
                  BEZ TV Matchday Feature
                </span>
                <h3 className="font-athletic text-2xl sm:text-4xl font-black uppercase text-white leading-tight">
                  {videos[0].title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2">
                  {videos[0].description}
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs text-neutral-300 font-semibold shrink-0">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#F5C542]" />
                  {videos[0].duration}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-[#F5C542]" />
                  {videos[0].views}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              onClick={() => handleOpenVideo(video)}
              className="cursor-pointer group bg-[#14141B] rounded-xl border border-white/10 hover:border-[#D4AF37]/60 overflow-hidden transition-all flex flex-col justify-between shadow-lg"
            >
              <div className="relative aspect-[16/10] bg-black overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors" />

                <span className="absolute bottom-2 right-2 bg-black/85 px-2 py-0.5 rounded text-[11px] font-bold text-[#F5C542] tabular-nums border border-white/10">
                  {video.duration}
                </span>

                <div className="absolute inset-0 m-auto w-11 h-11 rounded-full bg-[#D4AF37] text-[#09090B] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
              </div>

              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#F5C542]">
                    {video.category}
                  </div>
                  <h4 className="font-athletic text-lg font-bold uppercase text-white group-hover:text-[#F5C542] transition-colors leading-snug line-clamp-2 mt-0.5">
                    {video.title}
                  </h4>
                </div>

                <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-2 border-t border-white/10">
                  <span>{video.views}</span>
                  <span>{video.releaseDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Player Modal */}
      {modalVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md">
          <div className="relative w-full max-w-4xl bg-[#131318] border border-[#D4AF37]/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            <div className="p-4 bg-[#D4AF37] text-[#09090B] flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>BEZ TV · {modalVideo.category}</span>
              </div>
              <button
                onClick={() => setModalVideo(null)}
                className="p-1.5 text-[#09090B]/80 hover:text-[#09090B] rounded-lg transition-colors"
                aria-label="Close video player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full bg-black overflow-hidden flex items-center justify-center">
              <img
                src={modalVideo.thumbnail}
                alt={modalVideo.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              <div className="absolute bottom-0 inset-x-0 p-4 space-y-2 bg-gradient-to-t from-black via-black/80 to-transparent">
                <div
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                    setPlaybackProgress(pct);
                  }}
                  className="w-full h-1.5 bg-white/30 rounded-full cursor-pointer relative"
                >
                  <div
                    style={{ width: `${playbackProgress}%` }}
                    className="h-full bg-[#D4AF37] rounded-full relative"
                  >
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-[#F5C542] rounded-full shadow" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-white text-xs">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-1 hover:text-[#F5C542] transition-colors"
                    >
                      {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                    </button>

                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-1 hover:text-[#F5C542] transition-colors"
                    >
                      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>

                    <span className="text-neutral-300 font-athletic text-sm tabular-nums">
                      02:45 / {modalVideo.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="bg-[#D4AF37] text-[#09090B] font-black text-[10px] px-2 py-0.5 rounded font-athletic uppercase">
                      HD
                    </span>
                    <button className="p-1 hover:text-[#F5C542]">
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 bg-[#131318] space-y-2">
              <h3 className="font-athletic text-2xl font-bold uppercase text-white">
                {modalVideo.title}
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {modalVideo.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
