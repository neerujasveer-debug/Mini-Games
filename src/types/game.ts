export type GameCategory = "Puzzle" | "Arcade" | "Board" | "Strategy" | "Action";

export interface GameMetadata {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: GameCategory;
  path: string;
  isPopular?: boolean;
}

export interface ScoreEntry {
  username: string;
  score: number;
  gameId: string;
  date: string;
}
