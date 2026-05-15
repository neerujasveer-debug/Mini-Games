import { useState, useEffect } from "react";
import { cn } from "../lib/utils";

interface SudokuProps {
  onScoreUpdate: (score: number) => void;
}

export default function SudokuGame({ onScoreUpdate }: SudokuProps) {
  const [grid, setGrid] = useState<number[][]>([]);
  const [initial, setInitial] = useState<boolean[][]>([]);
  const [selected, setSelected] = useState<{ r: number, c: number } | null>(null);

  // Simplified generator (fixed puzzle for demo)
  const generatePuzzle = () => {
    const raw = [
      [5, 3, 0, 0, 7, 0, 0, 0, 0],
      [6, 0, 0, 1, 9, 5, 0, 0, 0],
      [0, 9, 8, 0, 0, 0, 0, 6, 0],
      [8, 0, 0, 0, 6, 0, 0, 0, 3],
      [4, 0, 0, 8, 0, 3, 0, 0, 1],
      [7, 0, 0, 0, 2, 0, 0, 0, 6],
      [0, 6, 0, 0, 0, 0, 2, 8, 0],
      [0, 0, 0, 4, 1, 9, 0, 0, 5],
      [0, 0, 0, 0, 8, 0, 0, 7, 9],
    ];
    setGrid(raw);
    setInitial(raw.map(row => row.map(cell => cell !== 0)));
  };

  useEffect(() => {
    generatePuzzle();
  }, []);

  const handleInput = (num: number) => {
    if (!selected) return;
    if (initial[selected.r][selected.c]) return;
    
    const newGrid = grid.map(row => [...row]);
    newGrid[selected.r][selected.c] = num;
    setGrid(newGrid);
    onScoreUpdate(10);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-9 border-2 border-white/20 bg-dark-bg">
        {grid.map((row, r) => row.map((cell, c) => (
          <button
            key={`${r}-${c}`}
            onClick={() => setSelected({ r, c })}
            className={cn(
              "w-8 h-8 md:w-10 md:h-10 border border-white/5 flex items-center justify-center text-sm font-mono transition-all",
              initial[r][c] ? "text-white/40 bg-white/5 cursor-default" : "text-white",
              selected?.r === r && selected?.c === c ? "bg-neon-cyan/20 neon-border-cyan" : "",
              (r % 3 === 2 && r !== 8) && "border-b-white/40",
              (c % 3 === 2 && c !== 8) && "border-r-white/40"
            )}
          >
            {cell !== 0 ? cell : ""}
          </button>
        )))}
      </div>

      <div className="mt-8 grid grid-cols-5 md:grid-cols-9 gap-2">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
          <button
            key={n}
            onClick={() => handleInput(n)}
            className="w-10 h-10 border border-white/10 hover:neon-border transition-all flex items-center justify-center font-bold"
          >
            {n}
          </button>
        ))}
        <button 
          onClick={() => handleInput(0)}
          className="col-span-1 md:col-span-9 py-2 border border-white/10 text-[10px] uppercase font-mono tracking-widest mt-2 hover:bg-red-500/20"
        >
          Clear Cell
        </button>
      </div>
    </div>
  );
}
