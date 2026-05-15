import { GameMetadata } from "../types/game";

export const GAMES: GameMetadata[] = [
  {
    id: "snake",
    title: "Snake Retro",
    description: "Classic snake game with a neon twist. Eat pixels to grow longer.",
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80",
    category: "Arcade",
    path: "/games/snake",
    isPopular: true
  },
  {
    id: "tictactoe",
    title: "Tic Tac Toe",
    description: "Battle against a friend in this timeless strategy game.",
    thumbnail: "./img/tictactoe.png",
    category: "Board",
    path: "/games/tictactoe",
    isPopular: true
  },
  {
    id: "memory",
    title: "Neon Memory",
    description: "Test your memory by matching pairs of neon symbols.",
    thumbnail: "https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?auto=format&fit=crop&w=400&q=80",
    category: "Puzzle",
    path: "/games/memory",
    isPopular: true
  },
  {
    id: "2048",
    title: "2048 Cube",
    description: "Merge numbers to reach the legendary 2048 tile.",
    thumbnail: "https://images.unsplash.com/photo-1553481187-be93c21490a9?auto=format&fit=crop&w=400&q=80",
    category: "Puzzle",
    path: "/games/2048",
    isPopular: true
  },
  {
    id: "sudoku",
    title: "Sudoku Master",
    description: "Classical logic puzzle for the sharpest minds.",
    thumbnail: "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?auto=format&fit=crop&w=400&q=80",
    category: "Puzzle",
    path: "/games/sudoku"
  },
  {
    id: "connect4",
    title: "Connect Four",
    description: "Drop tokens into slots to connect four and win.",
    thumbnail: "https://images.unsplash.com/photo-1611891487122-207579d67d98?auto=format&fit=crop&w=400&q=80",
    category: "Board",
    path: "/games/connect4"
  },
  {
    id: "connectfour",
    title: "Connect Core",
    description: "Align four of your logic units to override the grid.",
    thumbnail: "https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=400&q=80",
    category: "Strategy",
    path: "/games/connectfour",
    isPopular: true
  },
  {
    id: "runner",
    title: "Neon Runner",
    description: "Endless 3D-inspired runner through a cyberpunk city.",
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80",
    category: "Action",
    path: "/games/runner",
    isPopular: true
  },
  {
    id: "minesweeper",
    title: "Data Sweeper",
    description: "Clear the grid without triggering the hidden logic bombs.",
    thumbnail: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?auto=format&fit=crop&w=400&q=80",
    category: "Puzzle",
    path: "/games/minesweeper"
  }
];
