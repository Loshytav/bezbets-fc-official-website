import React, { useState } from 'react';
import { ShoppingBag, Check, Sparkles } from 'lucide-react';
import { Product } from '../types/football';
import { SPONSOR_LOGO_IMAGE } from '../data/mockData';

interface StoreSectionProps {
  products: Product[];
  onAddToCart: (product: Product, size: string, customName?: string, customNumber?: string) => void;
}

export const StoreSection: React.FC<StoreSectionProps> = ({ products, onAddToCart }) => {
  const [selectedKit, setSelectedKit] = useState<'away' | 'home' | 'gk'>('away');
  const [jerseyView, setJerseyView] = useState<'front' | 'back'>('back');
  const [customName, setCustomName] = useState('MOYO');
  const [customNumber, setCustomNumber] = useState('4');
  const [selectedSize, setSelectedSize] = useState('L');
  const [addedToast, setAddedToast] = useState(false);

  const kitColors = {
    away: { bg: '#111116', trim: '#D4AF37', text: '#F5C542' },
    home: { bg: '#B91C1C', trim: '#FFFFFF', text: '#FFFFFF' },
    gk: { bg: '#18181B', trim: '#F5C542', text: '#FFFFFF' },
  };

  const handleAddCustomJersey = () => {
    const activeProduct = products.find((p) =>
      selectedKit === 'home'
        ? p.id === 'prod-home'
        : selectedKit === 'away'
        ? p.id === 'prod-away'
        : p.id === 'prod-gk'
    ) || products[0];

    onAddToCart(activeProduct, selectedSize, customName.toUpperCase(), customNumber);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  return (
    <section id="shop" className="py-16 sm:py-20 bg-[#0D0D12] border-b border-[#D4AF37]/15 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#F5C542]">
              Official Bezbets FC Club Store
            </div>
            <h2 className="font-athletic text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mt-1">
              Kits &amp; Official Merchandise
            </h2>
          </div>
          <div className="text-xs font-medium text-neutral-400">
            Featuring the official Black &amp; Gold Away Strip and custom player printing.
          </div>
        </div>

        {/* Live Jersey Customizer Studio */}
        <div className="mt-8 bg-[#13131A] rounded-2xl border border-[#D4AF37]/25 p-6 sm:p-8 lg:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Kit Preview */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center p-6 bg-[#0B0B0F] rounded-xl border border-white/10 relative min-h-[400px]">
              <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                <button
                  onClick={() => setSelectedKit('away')}
                  className={`px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
                    selectedKit === 'away'
                      ? 'bg-[#D4AF37] text-[#09090B]'
                      : 'bg-[#17171F] border border-white/15 text-neutral-300 hover:border-[#D4AF37]'
                  }`}
                >
                  Black &amp; Gold Away
                </button>
                <button
                  onClick={() => setSelectedKit('home')}
                  className={`px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
                    selectedKit === 'home'
                      ? 'bg-[#D4AF37] text-[#09090B]'
                      : 'bg-[#17171F] border border-white/15 text-neutral-300 hover:border-[#D4AF37]'
                  }`}
                >
                  Home Red
                </button>
                <button
                  onClick={() => setSelectedKit('gk')}
                  className={`px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
                    selectedKit === 'gk'
                      ? 'bg-[#D4AF37] text-[#09090B]'
                      : 'bg-[#17171F] border border-white/15 text-neutral-300 hover:border-[#D4AF37]'
                  }`}
                >
                  GK Black
                </button>

                <span className="text-neutral-600">|</span>

                <button
                  onClick={() => setJerseyView(jerseyView === 'back' ? 'front' : 'back')}
                  className="px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider bg-[#17171F] border border-[#D4AF37]/35 text-[#F5C542] hover:bg-[#D4AF37] hover:text-[#09090B] transition-colors"
                >
                  View: {jerseyView === 'back' ? 'Back' : 'Front (Sponsor)'}
                </button>
              </div>

              {/* SVG Jersey Silhouette */}
              <div className="relative w-64 sm:w-72 drop-shadow-[0_20px_40px_rgba(212,175,55,0.18)]">
                <svg viewBox="0 0 300 360" className="w-full h-auto" fill="none">
                  <path
                    d="M 90 20 L 40 70 L 65 110 L 95 90 L 95 340 L 205 340 L 205 90 L 235 110 L 260 70 L 210 20 C 180 35 120 35 90 20 Z"
                    fill={kitColors[selectedKit].bg}
                    stroke={kitColors[selectedKit].trim}
                    strokeWidth="4"
                  />
                  {/* Collar Trim */}
                  <path
                    d="M 120 25 C 135 42 165 42 180 25"
                    stroke={kitColors[selectedKit].trim}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  {/* Sleeve Cuffs */}
                  <path d="M 40 70 L 65 110" stroke={kitColors[selectedKit].trim} strokeWidth="8" />
                  <path d="M 260 70 L 235 110" stroke={kitColors[selectedKit].trim} strokeWidth="8" />

                  {jerseyView === 'back' ? (
                    <>
                      <text
                        x="150"
                        y="108"
                        textAnchor="middle"
                        fill={kitColors[selectedKit].text}
                        fontSize="22"
                        fontWeight="900"
                        fontFamily="Barlow Condensed, sans-serif"
                        letterSpacing="2"
                      >
                        {customName || 'BEZBETS FC'}
                      </text>
                      <text
                        x="150"
                        y="245"
                        textAnchor="middle"
                        fill={kitColors[selectedKit].text}
                        fontSize="126"
                        fontWeight="900"
                        fontFamily="Barlow Condensed, sans-serif"
                        letterSpacing="-4"
                      >
                        {customNumber || '4'}
                      </text>
                      <text
                        x="150"
                        y="315"
                        textAnchor="middle"
                        fill={kitColors[selectedKit].text}
                        opacity="0.85"
                        fontSize="11"
                        fontWeight="bold"
                        fontFamily="sans-serif"
                        letterSpacing="3"
                      >
                        BEZBETS FC EST. 2026
                      </text>
                    </>
                  ) : (
                    <>
                      <circle cx="178" cy="86" r="14" fill="#111116" stroke="#D4AF37" strokeWidth="1.5" />
                      <text
                        x="178"
                        y="89"
                        textAnchor="middle"
                        fill="#F5C542"
                        fontSize="7"
                        fontWeight="900"
                        fontFamily="sans-serif"
                      >
                        BFC
                      </text>
                      <rect x="106" y="135" width="88" height="44" rx="6" fill="#FFFFFF" />
                    </>
                  )}
                </svg>

                {jerseyView === 'front' && (
                  <div className="absolute top-[38.5%] left-1/2 -translate-x-1/2 w-[78px] h-[36px] flex items-center justify-center pointer-events-none">
                    <img
                      src={SPONSOR_LOGO_IMAGE}
                      alt="Bezbets Sponsor Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
              </div>

              <div className="text-center text-xs text-neutral-400 mt-3 font-medium">
                Official {selectedKit.toUpperCase()} Shirt · Sponsored by BEZBETS
              </div>
            </div>

            {/* Right Controls */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F5C542] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Official Kit Personalizer
                </span>
                <h3 className="font-athletic text-2xl sm:text-3xl font-black uppercase text-white mt-1">
                  Customize Your 2026 Match Shirt
                </h3>
                <p className="text-sm text-neutral-400 mt-1 leading-relaxed">
                  Print your own name and number or choose from our official Bezbets FC matchday squad.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Player Name (Max 12)
                  </label>
                  <input
                    type="text"
                    maxLength={12}
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value.toUpperCase())}
                    placeholder="E.G. MOYO"
                    className="w-full bg-[#0B0B0F] border border-white/15 rounded-lg px-4 py-2.5 text-white font-athletic font-bold text-lg tracking-wider uppercase focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Squad Number (1-99)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={customNumber}
                    onChange={(e) => setCustomNumber(e.target.value.slice(0, 2))}
                    placeholder="4"
                    className="w-full bg-[#0B0B0F] border border-white/15 rounded-lg px-4 py-2.5 text-white font-athletic font-bold text-lg tracking-wider focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Real Squad Quick Presets */}
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                  Matchday Starting XI Presets:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: 'MOYO', num: '4' },
                    { name: 'STEWART', num: '8' },
                    { name: 'MOSES', num: '9' },
                    { name: 'SAMUEL', num: '7' },
                    { name: 'TAFADZWA', num: '10' },
                    { name: 'BRADLEY', num: '6' },
                    { name: 'PANASHE', num: '5' },
                    { name: 'MANGEZI', num: '80' },
                  ].map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => {
                        setCustomName(preset.name);
                        setCustomNumber(preset.num);
                        setJerseyView('back');
                      }}
                      className="px-2.5 py-1 text-xs font-athletic font-bold uppercase tracking-wider rounded bg-[#0B0B0F] border border-white/15 hover:border-[#D4AF37] hover:text-[#F5C542] text-neutral-200 transition-colors"
                    >
                      #{preset.num} {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                  Select Size
                </label>
                <div className="flex items-center gap-2">
                  {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`w-11 h-11 rounded-lg font-athletic font-bold text-base transition-colors ${
                        selectedSize === sz
                          ? 'bg-[#D4AF37] text-[#09090B]'
                          : 'bg-[#0B0B0F] border border-white/15 text-neutral-300 hover:border-[#D4AF37]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-neutral-400 uppercase font-bold">Total Price</div>
                  <div className="font-athletic text-3xl font-black text-white tabular-nums">
                    $75.00 <span className="text-xs font-normal text-neutral-400">(incl. custom print)</span>
                  </div>
                </div>

                <button
                  onClick={handleAddCustomJersey}
                  className="px-6 py-3.5 bg-[#D4AF37] hover:bg-[#F5C542] text-[#09090B] font-black text-xs uppercase tracking-wider rounded-lg transition-colors shadow-md flex items-center gap-2 shrink-0"
                >
                  {addedToast ? (
                    <>
                      <Check className="w-4 h-4" />
                      Added to Bag!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      Add to Bag
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Store Products Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((prod) => (
            <div
              key={prod.id}
              className="bg-[#14141B] rounded-xl border border-white/10 hover:border-[#D4AF37]/50 overflow-hidden flex flex-col justify-between group shadow-lg transition-all"
            >
              <div className="relative aspect-[4/3] bg-[#0B0B0F] overflow-hidden">
                <img
                  src={prod.image}
                  alt={prod.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#F5C542]">
                    {prod.category} {prod.badge ? `· ${prod.badge}` : ''}
                  </div>
                  <h4 className="font-athletic text-lg font-bold uppercase text-white leading-tight mt-0.5">
                    {prod.name}
                  </h4>
                  <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
                    {prod.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="font-athletic text-2xl font-black text-white tabular-nums">
                    ${prod.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => onAddToCart(prod, 'L')}
                    className="p-2.5 bg-[#D4AF37] hover:bg-[#F5C542] text-[#09090B] rounded-lg transition-colors"
                    aria-label={`Add ${prod.name} to shopping bag`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
