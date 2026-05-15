import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Gamepad2, RotateCcw } from "lucide-react";
import { cn } from "../lib/utils";

type Player = "X" | "O" | null;

export default function ConnectFour({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
  const ROWS = 6;
  const COLS = 7;
  const [board, setBoard] = useState<Player[][]>(
    Array(ROWS).fill(null).map(() => Array(COLS).fill(null))
  );
  const [currentPlayer, setCurrentPlayer] = useState<"X" | "O">("X");
  const [winner, setWinner] = useState<Player>(null);

  const checkWinner = (grid: Player[][], r: number, c: number) => {
    const player = grid[r][c];
    if (!player) return false;

    // Horizontal
    let count = 0;
    for (let i = -3; i <= 3; i++) {
      if (c + i >= 0 && c + i < COLS && grid[r][c + i] === player) {
        count++;
        if (count === 4) return true;
      } else count = 0;
    }

    // Vertical
    count = 0;
    for (let i = -3; i <= 3; i++) {
      if (r + i >= 0 && r + i < ROWS && grid[r + i][c] === player) {
        count++;
        if (count === 4) return true;
      } else count = 0;
    }

    // Diagonal \
    count = 0;
    for (let i = -3; i <= 3; i++) {
      if (r + i >= 0 && r + i < ROWS && c + i >= 0 && c + i < COLS && grid[r + i][c + i] === player) {
        count++;
        if (count === 4) return true;
      } else count = 0;
    }

    // Diagonal /
    count = 0;
    for (let i = -3; i <= 3; i++) {
      if (r + i >= 0 && r + i < ROWS && c - i >= 0 && c - i < COLS && grid[r + i][c - i] === player) {
        count++;
        if (count === 4) return true;
      } else count = 0;
    }

    return false;
  };

  const dropDisc = (colIndex: number) => {
    if (winner) return;

    const newBoard = [...board.map(row => [...row])];
    let rowIndex = -1;

    for (let r = ROWS - 1; r >= 0; r--) {
      if (newBoard[r][colIndex] === null) {
        newBoard[r][colIndex] = currentPlayer;
        rowIndex = r;
        break;
      }
    }

    if (rowIndex === -1) return;

    setBoard(newBoard);
    if (checkWinner(newBoard, rowIndex, colIndex)) {
      setWinner(currentPlayer);
      onScoreUpdate(200);
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  };

  const reset = () => {
    setBoard(Array(ROWS).fill(null).map(() => Array(COLS).fill(null)));
    setCurrentPlayer("X");
    setWinner(null);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-8 flex items-center space-x-6 text-[10px] font-black uppercase tracking-widest text-gray-500">
        <div className={cn("flex items-center space-x-2 transition-colors", currentPlayer === "X" ? "text-neon-cyan" : "")}>
          <div className="w-3 h-3 rounded-full bg-neon-cyan shadow-[0_0_5px_var(--color-neon-cyan)]" />
          <span>Subject 01</span>
        </div>
        <div className={cn("flex items-center space-x-2 transition-colors", currentPlayer === "O" ? "text-neon-purple" : "")}>
          <div className="w-3 h-3 rounded-full bg-neon-purple shadow-[0_0_5px_var(--color-neon-purple)]" />
          <span>Subject 02</span>
        </div>
        <button onClick={reset} className="hover:text-white transition-colors flex items-center space-x-2">
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="bg-white/5 border border-white/10 p-4 rounded-3xl relative">
        <div className="grid grid-cols-7 gap-3">
          {board[0].map((_, c) => (
            <div 
              key={c} 
              className="w-12 h-68 relative group cursor-pointer"
              onClick={() => dropDisc(c)}
            >
              {/* Drop area highlight */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              
              <div className="flex flex-col gap-3 h-full">
                {board.map((row, r) => (
                  <div 
                    key={r}
                    className="w-12 h-12 rounded-full border border-white/5 bg-black/40 flex items-center justify-center overflow-hidden"
                  >
                    <AnimatePresence>
                      {row[c] && (
                        <motion.div
                          initial={{ y: -300 }}
                          animate={{ y: 0 }}
                          transition={{ type: "spring", damping: 15 }}
                          className={cn(
                            "w-10 h-10 rounded-full shadow-inner",
                            row[c] === "X" ? "bg-neon-cyan shadow-[0_0_15px_var(--color-neon-cyan)]" : "bg-neon-purple shadow-[0_0_15px_var(--color-neon-purple)]"
                          )}
                        />
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {winner && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 text-center"
          >
            <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4 text-gradient">
              {winner === "X" ? "SUBJECT 01" : "SUBJECT 02"} OVERRIDE SUCCESSFUL
            </h3>
            <button 
              onClick={reset}
              className="px-8 py-3 bg-white text-black font-black uppercase rounded-xl tracking-tighter hover:scale-105 transition-transform"
            >
              Play Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
