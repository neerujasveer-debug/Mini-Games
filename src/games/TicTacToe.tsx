import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

interface TicTacToeProps {
  onScoreUpdate: (score: number) => void;
}

export default function TicTacToeGame({ onScoreUpdate }: TicTacToeProps) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<string | null>(null);

  const calculateWinner = (squares: any[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (i: number) => {
    if (winner || board[i]) return;
    const newBoard = board.slice();
    newBoard[i] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);
    
    const gameWinner = calculateWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      onScoreUpdate(100);
    } else if (newBoard.every(square => square !== null)) {
      setWinner("Draw");
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  const Square = ({ index, ...props }: { index: number, [key: string]: any }) => (
    <button
      onClick={() => handleClick(index)}
      className="w-24 h-24 bg-white/5 border border-white/5 rounded-2xl text-5xl font-black flex items-center justify-center hover:bg-white/10 transition-all outline-none group"
      {...props}
    >
      <AnimatePresence mode="wait">
        {board[index] === "X" && (
          <motion.span 
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            className="text-neon-cyan drop-shadow-[0_0_10px_var(--color-neon-cyan)]"
          >
            X
          </motion.span>
        )}
        {board[index] === "O" && (
          <motion.span 
            initial={{ scale: 0, rotate: 45 }}
            animate={{ scale: 1, rotate: 0 }}
            className="text-neon-purple drop-shadow-[0_0_10px_var(--color-neon-purple)]"
          >
            O
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 flex space-x-10 font-mono text-xs uppercase tracking-widest">
        <div className={isXNext ? "text-neon-cyan" : "text-white/40"}>Player X {isXNext && " (TURN)"}</div>
        <div className={!isXNext ? "text-neon-magenta" : "text-white/40"}>Player O {!isXNext && " (TURN)"}</div>
      </div>

      <div className="grid grid-cols-3 gap-4 p-4 glass-immersive border-white/5 rounded-3xl">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => <Square key={i} index={i} />)}
      </div>

      {winner && (
        <div className="mt-8 text-center animate-in fade-in zoom-in">
          <h3 className="text-3xl font-black uppercase italic mb-6 tracking-tighter text-gradient">
            {winner === "Draw" ? "GRID LOCKED" : `SYSTEM DOMINATED: ${winner}`}
          </h3>
          <button 
            onClick={resetGame}
            className="px-10 py-4 bg-white text-black font-black uppercase rounded-xl tracking-tighter hover:scale-105 transition-transform"
          >
            Reset Grid
          </button>
        </div>
      )}
    </div>
  );
}
