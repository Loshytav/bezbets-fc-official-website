import React, { useState } from 'react';
import { ClubCrest } from './ClubCrest';
import { Radio, Menu, X, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  onOpenMatchCenter: () => void;
  activeSection: string;
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMatchCenter,
  activeSection,
  cartCount,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Team', href: '#squad' },
    { label: 'Matches', href: '#fixtures' },
    { label: 'Tables', href: '#tables' },
    { label: 'BEZ TV', href: '#bezplus' },
    { label: 'News', href: '#news' },
    { label: 'Shop', href: '#shop' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0D]/95 backdrop-blur-md text-white border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-18">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          className="flex items-center gap-3 text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
          aria-label="Bezbets FC Homepage"
        >
          <ClubCrest size={40} />
          <span className="font-athletic text-2xl sm:text-3xl font-black uppercase tracking-tight text-white leading-none">
            Bezbets <span className="text-[#F5C542]">FC</span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          className="hidden md:flex items-center gap-7 text-xs font-bold uppercase tracking-widest text-neutral-300"
          aria-label="Primary Navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`hover:text-[#F5C542] transition-colors relative py-1 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#D4AF37] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left ${
                activeSection === link.label.toLowerCase() ? 'text-[#F5C542] after:scale-x-100' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Cart & Primary Match Center Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenCart}
            className="relative p-2.5 text-neutral-200 hover:text-[#F5C542] hover:bg-white/5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            aria-label={`Shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#D4AF37] text-[#09090B] font-black text-[11px] w-5 h-5 rounded-full flex items-center justify-center font-athletic border border-[#09090B]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenMatchCenter}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#09090B] bg-[#D4AF37] hover:bg-[#F5C542] rounded-md transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C542]"
          >
            <Radio className="w-4 h-4" />
            Match Center
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-neutral-200 hover:bg-white/10 rounded-md focus-visible:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#121216] border-t border-[#D4AF37]/20 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-bold uppercase tracking-wider text-neutral-200 hover:text-[#F5C542] hover:bg-white/5 rounded"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenMatchCenter();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 mt-2 text-xs font-bold uppercase tracking-wider text-[#09090B] bg-[#D4AF37] rounded-md"
          >
            <Radio className="w-4 h-4" />
            Open Match Center
          </button>
        </div>
      )}
    </header>
  );
};
