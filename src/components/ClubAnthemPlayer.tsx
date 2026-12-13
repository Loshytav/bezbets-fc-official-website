import React, { useState, useRef, useEffect } from 'react';
import { Music, Play, Pause, ChevronDown, ChevronUp } from 'lucide-react';

export const ClubAnthemPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef(false);

  const toggleAnthem = () => {
    if (isPlaying) {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
      setIsPlaying(false);
      isPlayingRef.current = false;
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      setIsPlaying(true);
      isPlayingRef.current = true;

      const melody = [
        { f: 261.63, d: 0.55 },
        { f: 329.63, d: 0.55 },
        { f: 392.00, d: 0.75 },
        { f: 523.25, d: 1.1 },
        { f: 493.88, d: 0.55 },
        { f: 392.00, d: 0.55 },
        { f: 440.00, d: 1.1 },
        { f: 392.00, d: 1.3 },
      ];

      let time = ctx.currentTime + 0.1;

      melody.forEach((note) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.f, time);
        gain.gain.setValueAtTime(0.001, time);
        gain.gain.exponentialRampToValueAtTime(0.18, time + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, time + note.d);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + note.d);
        time += note.d;
      });

      setTimeout(() => {
        if (isPlayingRef.current) {
          setIsPlaying(false);
          isPlayingRef.current = false;
        }
      }, (time - ctx.currentTime) * 1000);
    } catch {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <div className="bg-[#121217] text-white py-4 px-4 sm:px-6 lg:px-8 border-t border-b border-[#D4AF37]/25">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#F5C542]">
            <Music className={`w-5 h-5 ${isPlaying ? 'animate-bounce' : ''}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-athletic text-lg font-extrabold uppercase tracking-wide text-white">
                &ldquo;Black &amp; Gold Rising&rdquo; — Official Bezbets FC Anthem
              </span>
            </div>
            <div className="text-xs text-neutral-400">
              Club Matchday Walkout Theme · Est. 2026
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowLyrics(!showLyrics)}
            className="text-xs font-bold uppercase tracking-wider text-neutral-200 hover:text-[#F5C542] flex items-center gap-1 px-3 py-2 rounded bg-white/5 border border-white/15 transition-colors whitespace-nowrap shrink-0"
          >
            {showLyrics ? 'Hide Chant' : 'View Chant'}
            {showLyrics ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={toggleAnthem}
            className="flex items-center gap-2 px-4 py-2 rounded-md font-athletic font-bold uppercase text-xs tracking-wider bg-[#D4AF37] text-[#09090B] hover:bg-[#F5C542] transition-colors shadow-sm whitespace-nowrap shrink-0"
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            {isPlaying ? 'Pause Anthem' : 'Play Club Anthem'}
          </button>
        </div>
      </div>

      {showLyrics && (
        <div className="max-w-7xl mx-auto mt-4 pt-4 border-t border-[#D4AF37]/20 text-center">
          <p className="font-athletic text-xl font-bold text-[#F5C542] tracking-wide uppercase italic">
            &ldquo;In black and gold we take the field / United strong, we never yield /
            From first whistle to the final call / Bezbets FC, stand proud and tall!&rdquo;
          </p>
        </div>
      )}
    </div>
  );
};
