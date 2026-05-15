import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bomb, Flag, RefreshCcw } from "lucide-react";
import { cn } from "../lib/utils";

interface Cell {
  isMine: boolean;
  revealed: boolean;
  flagged: boolean;
  neighbors: number;
}

export default function Minesweeper({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
  const GRID_SIZE = 10;
  const MINE_COUNT = 15;
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  const initGrid = () => {
    const newGrid: Cell[][] = Array(GRID_SIZE).fill(null).map(() => 
      Array(GRID_SIZE).fill(null).map(() => ({
        isMine: false,
        revealed: false,
        flagged: false,
        neighbors: 0
      }))
    );

    // Place mines
    let placed = 0;
    while (placed < MINE_COUNT) {
      const r = Math.floor(Math.random() * GRID_SIZE);
      const c = Math.floor(Math.random() * GRID_SIZE);
      if (!newGrid[r][c].isMine) {
        newGrid[r][c].isMine = true;
        placed++;
      }
    }

    // Calculate neighbors
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (!newGrid[r][c].isMine) {
          let count = 0;
          for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
              if (r + i >= 0 && r + i < GRID_SIZE && c + j >= 0 && c + j < GRID_SIZE) {
                if (newGrid[r + i][c + j].isMine) count++;
              }
            }
          }
          newGrid[r][c].neighbors = count;
        }
      }
    }
    setGrid(newGrid);
    setGameOver(false);
    setWon(false);
  };

  useEffect(() => {
    initGrid();
  }, []);

  const reveal = (r: number, c: number) => {
    if (gameOver || won || grid[r][c].revealed || grid[r][c].flagged) return;

    const newGrid = [...grid.map(row => [...row])];
    
    if (newGrid[r][c].isMine) {
      setGameOver(true);
      revealAllMines(newGrid);
      return;
    }

    const floodFill = (row: number, col: number) => {
      if (row < 0 || row >= GRID_SIZE || col < 0 || col >= GRID_SIZE || newGrid[row][col].revealed || newGrid[row][col].flagged) return;
      
      newGrid[row][col].revealed = true;
      onScoreUpdate(10);

      if (newGrid[row][col].neighbors === 0) {
        for (let i = -1; i <= 1; i++) {
          for (let j = -1; j <= 1; j++) {
            floodFill(row + i, col + j);
          }
        }
      }
    };

    floodFill(r, c);
    setGrid(newGrid);
    checkWin(newGrid);
  };

  const revealAllMines = (currentGrid: Cell[][]) => {
    const newGrid = currentGrid.map(row => row.map(cell => ({
      ...cell,
      revealed: cell.isMine ? true : cell.revealed
    })));
    setGrid(newGrid);
  };

  const toggleFlag = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    if (gameOver || won || grid[r][c].revealed) return;
    const newGrid = [...grid.map(row => [...row])];
    newGrid[r][c].flagged = !newGrid[r][c].flagged;
    setGrid(newGrid);
  };

  const checkWin = (currentGrid: Cell[][]) => {
    const allRevealed = currentGrid.every(row => 
      row.every(cell => cell.isMine || cell.revealed)
    );
    if (allRevealed) {
      setWon(true);
      onScoreUpdate(500);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 flex space-x-8 text-[10px] font-black uppercase tracking-widest text-gray-500">
        <div className="flex items-center space-x-2">
          <Bomb className="w-3 h-3" />
          <span>Active Nodes: {MINE_COUNT}</span>
        </div>
        <div className="flex items-center space-x-2 text-neon-cyan">
          <RefreshCcw className="w-3 h-3 cursor-pointer" onClick={initGrid} />
          <span>Sync Core</span>
        </div>
      </div>

      <div 
        className="grid gap-1 p-2 bg-white/5 border border-white/10 rounded-2xl"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
      >
        {grid.map((row, r) => row.map((cell, c) => (
          <motion.div
            key={`${r}-${c}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => reveal(r, c)}
            onContextMenu={(e) => toggleFlag(e, r, c)}
            className={cn(
              "w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg cursor-pointer transition-all border",
              cell.revealed 
                ? "bg-white/5 border-white/5 text-xs font-bold" 
                : "bg-white/10 border-white/10 hover:bg-white/20",
              cell.isMine && cell.revealed && "bg-red-500/20 border-red-500/50",
              cell.flagged && "text-neon-magenta"
            )}
          >
            <AnimatePresence mode="wait">
              {cell.revealed ? (
                <motion.span
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key="val"
                  className={cn(
                    cell.neighbors === 1 && "text-blue-400",
                    cell.neighbors === 2 && "text-green-400",
                    cell.neighbors === 3 && "text-red-400",
                    cell.neighbors >= 4 && "text-purple-400"
                  )}
                >
                  {cell.isMine ? <Bomb className="w-4 h-4 text-red-500" /> : (cell.neighbors || "")}
                </motion.span>
              ) : cell.flagged ? (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0 }}
                  key="flag"
                >
                  <Flag className="w-4 h-4" />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        )))}
      </div>

      <AnimatePresence>
        {(gameOver || won) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <h3 className={cn(
              "text-2xl font-black italic uppercase tracking-tighter mb-4",
              won ? "text-neon-cyan" : "text-red-500"
            )}>
              {won ? "CORE SYNC SUCCESSFUL" : "SYSTEM FAILURE: MINE TRIPPED"}
            </h3>
            <button 
              onClick={initGrid}
              className="px-8 py-3 bg-white text-black font-black uppercase rounded-xl tracking-tighter hover:scale-105 transition-transform"
            >
              Re-Initialize
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
