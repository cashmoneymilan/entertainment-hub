export interface FootballiaCompetition {
  name: string;
  slug: string;
  category?: string;
}

export interface FootballiaMatch {
  slug: string;
  homeTeam: string;
  awayTeam: string;
  competition: string;
  season: string;
  date?: string;
  stage?: string;
  venue?: string;
  homeTeamLogo?: string;
  awayTeamLogo?: string;
  videoId?: string;
  views?: number;
  language?: string;
  rating?: number;
}

export interface FootballiaLineup {
  home: FootballiaPlayer[];
  away: FootballiaPlayer[];
  homeCoach?: FootballiaPlayer;
  awayCoach?: FootballiaPlayer;
}

export interface FootballiaPlayer {
  name: string;
  number?: number;
  country?: string;
  age?: number;
}
