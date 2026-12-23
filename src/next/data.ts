import { MATCHES, PLAYERS, NEWS_ARTICLES, YOUTUBE_LIVE_EMBED, YOUTUBE_LIVE_URL, SPONSOR_LOGO_IMAGE } from '../data/mockData';
import { PLAYER_CUTOUTS } from '../data/cutouts';
import type { Match } from '../types/football';

export const BASE = import.meta.env.BASE_URL;
export const fix = (u?: string) => u ?? '';
export const asset = (p: string) => `${BASE}assets/next/${p}`;
export const asset2 = (p: string) => `${BASE}assets/next2/${p}`;

/** Cut-outs made from the December 2026 photo set; they take priority over the older ones. */
const NEW_CUTS = ['p-tino', 'p-nigel', 'p-mandla', 'p-leeroy', 'p-diony', 'p-kingsley', 'p-mduduzi', 'p-michael', 'p-elias', 'p-moses', 'p-dion', 'p-stewart', 'p-tanaka', 'p-prince'];
// New matchday photos for players who had no photo yet.
const NEW_PHOTOS: Record<string, string> = { 'p-blessed': 'album-eastern/04.jpg' };

export const LIVE_EMBED = YOUTUBE_LIVE_EMBED;
export const LIVE_URL = YOUTUBE_LIVE_URL;
export const SPONSOR = fix(SPONSOR_LOGO_IMAGE);

export const ourGoals = (m: Match) => (m.isHome ? m.homeScore ?? 0 : m.awayScore ?? 0);
export const theirGoals = (m: Match) => (m.isHome ? m.awayScore ?? 0 : m.homeScore ?? 0);

export const nextMatch = [...MATCHES].filter((m) => m.status !== 'finished').sort((a, b) => a.timestamp - b.timestamp)[0];
export const results = [...MATCHES].filter((m) => m.status === 'finished').sort((a, b) => b.timestamp - a.timestamp);

export const record = results.reduce(
  (r, m) => {
    const us = ourGoals(m), them = theirGoals(m);
    r.played++; r.scored += us; r.conceded += them;
    if (us > them) r.won++; else if (us === them) r.drawn++; else r.lost++;
    return r;
  },
  { played: 0, won: 0, drawn: 0, lost: 0, scored: 0, conceded: 0 },
);

export const squad = PLAYERS.filter((p) => !p.isCoach).map((p) => ({
  ...p,
  cutout: NEW_CUTS.includes(p.id) ? asset2(`cut/${p.id}.webp`) : PLAYER_CUTOUTS[p.id] ? fix(PLAYER_CUTOUTS[p.id]) : '',
  photo: NEW_PHOTOS[p.id] ? asset2(NEW_PHOTOS[p.id]) : p.isPlaceholderPhoto ? '' : fix(p.image),
}));

export { COACHING_STAFF } from '../data/mockData';
export const stories = NEWS_ARTICLES.map((a) => ({ ...a, image: fix(a.image) }));
