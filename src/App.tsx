import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { FixtureRibbon } from './components/FixtureRibbon';
import { HeroSection } from './components/HeroSection';
import { FixturesSection } from './components/FixturesSection';
import { SquadSection } from './components/SquadSection';
import { BezPlusSection } from './components/BezPlusSection';
import { NewsSection } from './components/NewsSection';
import { LeagueTableSection } from './components/LeagueTableSection';
import { StoreSection } from './components/StoreSection';
import { ClubAnthemPlayer } from './components/ClubAnthemPlayer';
import { MatchCenterModal } from './components/MatchCenterModal';
import { TicketsModal } from './components/TicketsModal';
import { PlayerModal } from './components/PlayerModal';
import { NewsModal } from './components/NewsModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

import {
  PLAYERS,
  COACHING_STAFF,
  MATCHES,
  NEWS_ARTICLES,
  VIDEOS,
  LEAGUE_TABLE,
  PRODUCTS,
} from './data/mockData';
import { Match, Player, NewsArticle, Product, CartItem } from './types/football';

export default function App() {
  const [matchCenterOpen, setMatchCenterOpen] = useState(false);
  const [activeMatch, setActiveMatch] = useState<Match>(MATCHES[0]);

  const [ticketsModalOpen, setTicketsModalOpen] = useState(false);
  const [ticketsMatch, setTicketsMatch] = useState<Match | null>(null);

  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: PRODUCTS[0],
      size: 'L',
      customName: 'MANGEZI',
      customNumber: '80',
      quantity: 1,
    },
  ]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = (product: Product, size: string, customName?: string, customNumber?: string) => {
    setCartItems((prev) => [
      ...prev,
      {
        product,
        size,
        customName,
        customNumber,
        quantity: 1,
      },
    ]);
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenTickets = (match: Match) => {
    setTicketsMatch(match);
    setTicketsModalOpen(true);
  };

  const handleOpenMatchCenterForMatch = (match: Match) => {
    setActiveMatch(match);
    setMatchCenterOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col font-sans selection:bg-[#D4AF37] selection:text-[#09090B]">
      <Navbar
        onOpenMatchCenter={() => setMatchCenterOpen(true)}
        activeSection=""
        cartCount={cartItems.reduce((acc, it) => acc + it.quantity, 0)}
        onOpenCart={() => setCartOpen(true)}
      />

      <FixtureRibbon
        nextMatch={MATCHES[0]}
        onOpenMatchCenter={() => setMatchCenterOpen(true)}
        onOpenTickets={handleOpenTickets}
      />

      <main className="flex-1">
        <HeroSection
          featuredArticle={NEWS_ARTICLES[0]}
          headlines={NEWS_ARTICLES.slice(1)}
          onReadArticle={(article) => setSelectedArticle(article)}
          onWatchVideo={(id) => {
            const v = VIDEOS.find((item) => item.id === id) || VIDEOS[0];
            setActiveVideoId(v.id);
            const el = document.getElementById('bezplus');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenMatchCenter={() => setMatchCenterOpen(true)}
        />

        <SquadSection
          players={PLAYERS}
          coachingStaff={COACHING_STAFF}
          matches={MATCHES}
          onSelectPlayer={(player) => setSelectedPlayer(player)}
        />

        <ClubAnthemPlayer />

        <FixturesSection
          matches={MATCHES}
          onOpenMatchCenter={handleOpenMatchCenterForMatch}
          onOpenTickets={handleOpenTickets}
          onWatchHighlights={() => {
            const el = document.getElementById('bezplus');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <BezPlusSection
          videos={VIDEOS}
          activeVideoId={activeVideoId}
          onSelectVideo={(video) => setActiveVideoId(video.id)}
        />

        <NewsSection
          articles={NEWS_ARTICLES}
          onSelectArticle={(article) => setSelectedArticle(article)}
        />

        <LeagueTableSection table={LEAGUE_TABLE} />

        <StoreSection
          products={PRODUCTS}
          onAddToCart={handleAddToCart}
        />
      </main>

      <Footer
        onOpenTickets={() => handleOpenTickets(MATCHES[0])}
        onOpenCart={() => setCartOpen(true)}
      />

      <MatchCenterModal
        isOpen={matchCenterOpen}
        onClose={() => setMatchCenterOpen(false)}
        match={activeMatch}
      />

      <TicketsModal
        isOpen={ticketsModalOpen}
        onClose={() => setTicketsModalOpen(false)}
        match={ticketsMatch}
      />

      <PlayerModal
        player={selectedPlayer}
        onClose={() => setSelectedPlayer(null)}
      />

      <NewsModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
