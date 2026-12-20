import { MATCHES, PLAYERS, NEWS_ARTICLES, YOUTUBE_LIVE_EMBED, YOUTUBE_LIVE_URL, SPONSOR_LOGO_IMAGE } from '../data/mockData';
import { PLAYER_CUTOUTS } from '../data/cutouts';
import type { Match } from '../types/football';

/** Paths in the shared data are written for the site root; this page lives one folder down. */
export const fix = (u?: string) => (!u ? '' : u.startsWith('./') ? '../' + u.slice(2) : u);
export const asset = (p: string) => `${import.meta.env.DEV ? '/' : '../'}assets/next/${p}`;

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
  cutout: PLAYER_CUTOUTS[p.id] ? fix(PLAYER_CUTOUTS[p.id]) : '',
  photo: p.isPlaceholderPhoto ? '' : fix(p.image),
}));

export const stories = NEWS_ARTICLES.map((a) => ({ ...a, image: fix(a.image) }));
