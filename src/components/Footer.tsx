import React from 'react';
import { ClubCrest } from './ClubCrest';
import { SPONSOR_LOGO_IMAGE } from '../data/mockData';
import { MapPin, Mail } from 'lucide-react';

interface FooterProps {
  onOpenTickets?: () => void;
  onOpenCart?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTickets, onOpenCart }) => {
  return (
    <footer className="bg-[#09090B] text-neutral-300 text-xs">
      {/* Principal Club Partner Strip */}
      <div className="bg-[#121217] border-t border-b border-[#D4AF37]/20 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-4">
          <div className="text-[11px] font-bold uppercase tracking-widest text-[#F5C542]">
            Official Principal Club Partner &amp; Match Sponsor
          </div>
          <div className="flex items-center justify-center gap-6">
            <div className="w-44 h-20 p-2 bg-white rounded-lg border border-[#D4AF37]/40 flex items-center justify-center shadow-md">
              <img
                src={SPONSOR_LOGO_IMAGE}
                alt="Bezbets Principal Sponsor"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Gold Accent Band */}
      <div className="bg-gradient-to-r from-[#B68D1B] via-[#F5C542] to-[#B68D1B] h-1.5 w-full" />

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <ClubCrest size={48} />
            <div>
              <span className="font-athletic text-3xl font-black uppercase text-white tracking-wider block leading-none">
                Bulawayo Bezbets <span className="text-[#F5C542]">FC</span>
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">
                Est. 2026 · More Than a Team. A Winning Spirit.
              </span>
            </div>
          </div>
          <p className="text-neutral-400 leading-relaxed max-w-sm">
            Official club platform of Bulawayo Bezbets FC. Sponsored by Bezbets. One Team · One Family · One Dream.
          </p>
          <div className="space-y-1.5 text-neutral-400 text-xs">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>Bulawayo, Zimbabwe · St Columba&apos;s High / Portuguese Club / Raylton</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>club@bezbetsfc.com</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-athletic font-bold text-sm uppercase tracking-wider text-[#F5C542]">
            First Team
          </h4>
          <ul className="space-y-2 text-neutral-400">
            <li><a href="#squad" className="hover:text-white transition-colors">Squad &amp; Shield Showcase</a></li>
            <li><a href="#fixtures" className="hover:text-white transition-colors">Fixtures &amp; Results</a></li>
            <li><a href="#news" className="hover:text-white transition-colors">Match Reports</a></li>
            <li><a href="#tables" className="hover:text-white transition-colors">League Standings</a></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-athletic font-bold text-sm uppercase tracking-wider text-[#F5C542]">
            Matchday
          </h4>
          <ul className="space-y-2 text-neutral-400">
            <li>
              <button onClick={onOpenTickets} className="hover:text-white transition-colors text-left">
                Next: Bezbets FC vs Eastern FC · Sun 20 Dec, 16:00
              </button>
            </li>
            <li><a href="#tables" className="hover:text-white transition-colors">Premier Shield Table</a></li>
            <li><a href="#bezplus" className="hover:text-white transition-colors">BEZ TV Highlights</a></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-athletic font-bold text-sm uppercase tracking-wider text-[#F5C542]">
            Club Store
          </h4>
          <ul className="space-y-2 text-neutral-400">
            <li><a href="#shop" className="hover:text-white transition-colors">Black &amp; Gold Away Kit</a></li>
            <li><a href="#shop" className="hover:text-white transition-colors">Jersey Personalizer</a></li>
            <li>
              <button onClick={onOpenCart} className="hover:text-white transition-colors">
                Shopping Bag
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Legal Bottom */}
      <div className="border-t border-white/10 py-6 px-4 sm:px-6 lg:px-8 bg-[#060608]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <div>
            © 2026 Bulawayo Bezbets FC. All rights reserved. Powered by Bezbets.
          </div>
          <div className="flex items-center gap-6">
            <a href="#news" className="hover:text-[#F5C542]">News</a>
            <a href="#fixtures" className="hover:text-[#F5C542]">Fixtures</a>
            <a href="#squad" className="hover:text-[#F5C542]">Squad</a>
            <a href="#shop" className="hover:text-[#F5C542]">Shop</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
