import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

interface Game2048Props {
  onScoreUpdate: (score: number) => void;
}

type Grid = (number | null)[][];

export default function Game2048({ onScoreUpdate }: Game2048Props) {
  const [grid, setGrid] = useState<Grid>(Array(4).fill(null).map(() => Array(4).fill(null)));
  const [score, setScore] = useState(0);

  const spawnTile = (currentGrid: Grid) => {
    const emptyCells = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (!currentGrid[r][c]) emptyCells.push({ r, c });
      }
    }
    if (emptyCells.length === 0) return currentGrid;
    const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const newGrid = currentGrid.map(row => [...row]);
    newGrid[r][c] = Math.random() < 0.9 ? 2 : 4;
    return newGrid;
  };

  const initGame = () => {
    let newGrid = Array(4).fill(null).map(() => Array(4).fill(null));
    newGrid = spawnTile(newGrid);
    newGrid = spawnTile(newGrid);
    setGrid(newGrid);
    setScore(0);
    onScoreUpdate(0);
  };

  useEffect(() => {
    initGame();
  }, []);

  const slide = (row: (number | null)[]) => {
    let filtered = row.filter(val => val !== null) as number[];
    for (let i = 0; i < filtered.length - 1; i++) {
      if (filtered[i] === filtered[i + 1]) {
        filtered[i] *= 2;
        setScore(s => {
          const newScore = s + filtered[i];
          onScoreUpdate(newScore);
          return newScore;
        });
        filtered.splice(i + 1, 1);
      }
    }
    while (filtered.length < 4) filtered.push(null as any);
    return filtered;
  };

  const move = (direction: "up" | "down" | "left" | "right") => {
    let newGrid = grid.map(row => [...row]);
    let changed = false;

    if (direction === "left" || direction === "right") {
      newGrid = newGrid.map(row => {
        const original = [...row];
        const processed = direction === "left" ? slide(row) : slide(row.reverse()).reverse();
        if (JSON.stringify(original) !== JSON.stringify(processed)) changed = true;
        return processed;
      });
    } else {
      for (let c = 0; c < 4; c++) {
        let col = [newGrid[0][c], newGrid[1][c], newGrid[2][c], newGrid[3][c]];
        const original = [...col];
        const processed = direction === "up" ? slide(col) : slide(col.reverse()).reverse();
        if (JSON.stringify(original) !== JSON.stringify(processed)) changed = true;
        for (let r = 0; r < 4; r++) newGrid[r][c] = processed[r];
      }
    }

    if (changed) {
      setGrid(spawnTile(newGrid));
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") move("left");
      if (e.key === "ArrowRight") move("right");
      if (e.key === "ArrowUp") move("up");
      if (e.key === "ArrowDown") move("down");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [grid]);

  const getTileColor = (val: number | null) => {
    if (!val) return "bg-white/5";
    const colors: Record<number, string> = {
      2: "bg-white text-black",
      4: "bg-neon-cyan text-black",
      8: "bg-blue-500 text-white",
      16: "bg-indigo-500 text-white",
      32: "bg-neon-magenta text-white",
      64: "bg-red-500 text-white",
      128: "bg-yellow-400 text-black shadow-[0_0_15px_rgba(250,204,21,0.5)]",
      256: "bg-green-400 text-black shadow-[0_0_20px_rgba(74,222,128,0.5)]",
      512: "bg-emerald-500 text-white shadow-[0_0_25px_rgba(16,185,129,0.5)]",
      1024: "bg-cyan-400 text-black shadow-[0_0_30px_rgba(34,211,238,0.5)]",
      2048: "bg-white neon-text-magenta text-black shadow-[0_0_40px_white]",
    };
    return colors[val] || "bg-white";
  };

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-4 gap-2 bg-white/5 p-2 rounded border border-white/10">
        {grid.map((row, r) => row.map((tile, c) => (
          <motion.div
            key={`${r}-${c}`}
            layout
            className={cn(
              "w-16 h-16 md:w-20 md:h-20 rounded-sm flex items-center justify-center font-bold text-xl uppercase tracking-tighter transition-colors",
              getTileColor(tile)
            )}
          >
            {tile}
          </motion.div>
        )))}
      </div>
      <div className="mt-6 flex space-x-4 font-mono text-[10px] uppercase text-white/40">
        <span>Use Arrow Keys to Merge</span>
        <button onClick={initGame} className="text-neon-cyan hover:underline hover:neon-text">Reset System</button>
      </div>
    </div>
  );
}
