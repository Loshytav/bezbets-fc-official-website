import React from 'react';
import { X, Crosshair, Calendar, Footprints, Award, Zap } from 'lucide-react';
import { Player } from '../types/football';
import { ClubCrest } from './ClubCrest';

interface PlayerModalProps {
  player: Player | null;
  onClose: () => void;
}

export const PlayerModal: React.FC<PlayerModalProps> = ({ player, onClose }) => {
  if (!player) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl bg-[#131318] border border-[#D4AF37]/40 rounded-2xl shadow-2xl overflow-hidden my-auto text-white">
        {/* Header bar */}
        <div className="flex items-center justify-between p-4 px-6 bg-[#D4AF37] text-[#09090B]">
          <div className="flex items-center gap-3">
            <ClubCrest size={30} />
            <span className="font-athletic text-sm uppercase tracking-wider font-black">
              {player.isCoach ? 'Player-Coach Official Dossier' : 'First Team Player Profile'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#09090B]/80 hover:text-[#09090B] hover:bg-black/10 rounded-lg transition-colors"
            aria-label="Close player profile"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Player Main Profile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8">
          {/* Left Column: Real Portrait Photo (col-span-5) */}
          <div className="md:col-span-5 relative rounded-xl overflow-hidden bg-[#0B0B0F] border border-white/10 min-h-[340px] flex flex-col justify-end shadow-md">
            <img
              src={player.image}
              alt={player.fullName}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover ${
                player.isPlaceholderPhoto ? 'object-center' : 'object-top'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/30 to-transparent" />

            <div className="relative z-10 p-5">
              <span className="font-athletic text-6xl font-black text-[#F5C542] leading-none drop-shadow">
                #{player.number}
              </span>
              <div className="font-athletic text-2xl font-black uppercase text-white mt-1">
                {player.fullName}
              </div>
              <div className="text-xs text-neutral-300 font-semibold mt-0.5">
                {player.position} · Bezbets FC
              </div>
            </div>
          </div>

          {/* Right Column: Official Vitals & Bio (col-span-7) */}
          <div className="md:col-span-7 space-y-6 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#F5C542]">
                Player &amp; Tactical Information
              </div>
              <h3 className="font-athletic text-3xl font-black uppercase text-white mt-1">
                {player.fullName}
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed mt-2">
                {player.bio}
              </p>
            </div>

            {/* Season Stats Grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#0B0B0F] p-3 rounded-lg border border-white/10 text-center">
                <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-neutral-400">
                  <Zap className="w-3 h-3 text-[#F5C542]" />
                  Apps
                </div>
                <div className="font-athletic text-2xl font-black text-white mt-1 tabular-nums">
                  {player.appearances}
                </div>
              </div>

              <div className="bg-[#0B0B0F] p-3 rounded-lg border border-white/10 text-center">
                <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-neutral-400">
                  <Crosshair className="w-3 h-3 text-[#F5C542]" />
                  {player.roleGroup === 'Goalkeeper' ? 'Clean Sheets' : 'Goals'}
                </div>
                <div className="font-athletic text-2xl font-black text-[#F5C542] mt-1 tabular-nums">
                  {player.roleGroup === 'Goalkeeper' ? player.cleanSheets : player.goals}
                </div>
              </div>

              <div className="bg-[#0B0B0F] p-3 rounded-lg border border-white/10 text-center">
                <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-neutral-400">
                  <Award className="w-3 h-3 text-[#D4AF37]" />
                  Assists
                </div>
                <div className="font-athletic text-2xl font-black text-white mt-1 tabular-nums">
                  {player.assists}
                </div>
              </div>
            </div>

            {/* Exact Provided Metadata Details */}
            <div className="bg-[#0B0B0F] p-4 rounded-xl border border-white/10 space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-neutral-400 font-medium flex items-center gap-1.5">
                  <Crosshair className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Registered Position
                </span>
                <span className="font-bold text-white uppercase">{player.position}</span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-neutral-400 font-medium flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Date of Birth / Age
                </span>
                <span className="font-bold text-white tabular-nums">
                  {player.dob
                    ? `${player.dob}${player.age ? ` (${player.age} yrs)` : ''}`
                    : player.age
                    ? `${player.age} years`
                    : 'First Team Squad'}
                </span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-neutral-400 font-medium flex items-center gap-1.5">
                  <Footprints className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Best Foot
                </span>
                <span className="font-bold text-[#F5C542] uppercase">
                  {player.bestFoot || 'Registered First Team'}
                </span>
              </div>

              <div className="flex justify-between py-1.5">
                <span className="text-neutral-400 font-medium">Club Sponsor</span>
                <span className="font-bold text-white">BEZBETS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
