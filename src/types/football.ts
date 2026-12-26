export interface Player {
  id: string;
  name: string;
  fullName: string;
  number: number;
  position: string;
  roleGroup: 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward';
  isCoach?: boolean;
  isPlaceholderPhoto?: boolean;
  dob?: string;
  age?: number;
  bestFoot?: string;
  nationality: string;
  image: string;
  bio: string;
  appearances: number;
  goals: number;
  assists: number;
  cleanSheets?: number;
}

export type CoachingCategory =
  | 'Head Coach / Manager'
  | 'Assistant Coach'
  | 'Technical Manager';

export interface CoachStaffMember {
  id: string;
  name: string;
  role: string;
  category: CoachingCategory;
  isHeadCoach?: boolean;
  nationality: string;
  image: string;
  isPlaceholderPhoto?: boolean;
  bio: string;
  focusAreas: string[];
  joinedYear: string;
}

export interface Match {
  id: string;
  opponent: string;
  opponentShort: string;
  opponentBadge: string;
  competition: string;
  competitionShort: string;
  venue: string;
  isHome: boolean;
  /** Not billed as home or away (for example the year finale). isHome then only sets who is listed first. */
  neutral?: boolean;
  date: string;
  time: string;
  timestamp: number;
  status: 'upcoming' | 'live' | 'finished';
  homeScore?: number;
  awayScore?: number;
  stadiumName: string;
  round: string;
  ticketStatus: 'Available' | 'Selling Fast' | 'Free Entry';
  posterImage?: string;
  lineupPoster?: string;
  actionImage?: string;
  scorers?: { player: string; minute?: number; team: 'bezbets' | 'opponent' }[];
  possession?: [number, number];
  shots?: [number, number];
  shotsOnTarget?: [number, number];
  xg?: [number, number];
}

export interface NewsArticle {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  content: string[];
  category: 'First Team' | 'Match Report' | 'Coach Notes' | 'Club News';
  readTime: string;
  date: string;
  author: string;
  image: string;
  featured?: boolean;
}

export interface VideoItem {
  id: string;
  title: string;
  category: 'Highlights' | 'Inside Training' | 'Team Meeting' | 'Matchday';
  duration: string;
  thumbnail: string;
  views: string;
  description: string;
  releaseDate: string;
}

export interface LeagueRow {
  position: number;
  club: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  gd: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
  isCurrentClub?: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Home Kit' | 'Away Kit' | 'Training' | 'Accessories';
  image: string;
  badge?: string;
  description: string;
  customizable?: boolean;
}

export interface CartItem {
  product: Product;
  size: string;
  customName?: string;
  customNumber?: string;
  quantity: number;
}
