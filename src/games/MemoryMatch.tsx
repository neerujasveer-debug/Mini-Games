import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

interface MemoryProps {
  onScoreUpdate: (score: number) => void;
}

const SYMBOLS = ["⚡", "🔥", "❄️", "⭐", "🍀", "💎", "🌀", "☢️"];
const CARDS = [...SYMBOLS, ...SYMBOLS];

export default function MemoryGame({ onScoreUpdate }: MemoryProps) {
  const [shuffledCards, setShuffledCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [solved, setSolved] = useState<number[]>([]);
  const [disabled, setDisabled] = useState(false);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    setShuffledCards(CARDS.sort(() => Math.random() - 0.5));
  }, []);

  const handleClick = (index: number) => {
    if (disabled || flipped.includes(index) || solved.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setDisabled(true);
      setMoves(m => m + 1);
      
      if (shuffledCards[newFlipped[0]] === shuffledCards[newFlipped[1]]) {
        setSolved([...solved, ...newFlipped]);
        setFlipped([]);
        setDisabled(false);
        onScoreUpdate((solved.length + 2) * 10);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setDisabled(false);
        }, 1000);
      }
    }
  };

  const resetGame = () => {
    setShuffledCards(CARDS.sort(() => Math.random() - 0.5));
    setFlipped([]);
    setSolved([]);
    setMoves(0);
    onScoreUpdate(0);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-8 flex items-center space-x-6 text-[10px] font-black uppercase tracking-widest text-gray-500">
        <span>Moves: {moves}</span>
        <div className="h-4 w-px bg-white/5" />
        <span>Solved: {solved.length / 2} / {SYMBOLS.length}</span>
      </div>

      <div className="grid grid-cols-4 gap-4 p-6 glass-immersive border-white/5 rounded-[2.5rem]">
        {shuffledCards.map((symbol, index) => {
          const isFlipped = flipped.includes(index) || solved.includes(index);
          return (
            <button
              key={index}
              onClick={() => handleClick(index)}
              className={cn(
                "w-16 h-20 md:w-24 md:h-32 rounded-2xl flex items-center justify-center text-4xl transition-all duration-700 perspective-1000",
                isFlipped ? "" : "hover:scale-105 active:scale-95"
              )}
            >
              <div className={cn(
                "relative w-full h-full transition-all duration-500 transform-style-3d",
                isFlipped ? "rotate-y-180" : ""
              )}>
                {/* Back of card */}
                <div className="absolute inset-0 bg-white/5 border border-white/10 rounded-2xl backface-hidden flex items-center justify-center group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-white/5 text-2xl font-black">?</span>
                </div>
                
                {/* Front of card */}
                <div className="absolute inset-0 bg-white/10 border-2 border-neon-cyan/50 rounded-2xl backface-hidden rotate-y-180 flex items-center justify-center shadow-[0_0_20px_rgba(0,243,255,0.2)]">
                  <span className="drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">{symbol}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {solved.length === CARDS.length && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 text-center"
          >
            <h3 className="text-3xl font-black uppercase tracking-tighter text-gradient mb-6 italic">MEMORY SYNCED</h3>
            <button 
              onClick={resetGame}
              className="px-10 py-4 bg-white text-black font-black uppercase rounded-xl tracking-tighter hover:scale-105 transition-transform"
            >
              Re-Shuffle
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
