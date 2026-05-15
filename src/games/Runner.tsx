import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, AlertTriangle } from "lucide-react";
import { cn } from "../lib/utils";

export default function Runner({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [obstacles, setObstacles] = useState<{ id: number; x: number }[]>([]);
  const gameRef = useRef<HTMLDivElement>(null);
  const scoreRef = useRef(0);

  const startLevel = () => {
    setIsPlaying(true);
    setScore(0);
    scoreRef.current = 0;
    setObstacles([]);
    spawnObstacle();
  };

  const spawnObstacle = () => {
    if (!isPlaying) return;
    const newId = Date.now();
    setObstacles(prev => [...prev, { id: newId, x: 100 }]);
    
    const nextSpawn = Math.max(800, 2000 - scoreRef.current * 2);
    setTimeout(spawnObstacle, nextSpawn);
  };

  useEffect(() => {
    let frameId: number;
    const gameLoop = () => {
      if (isPlaying) {
        setObstacles(prev => {
          const next = prev
            .map(o => ({ ...o, x: o.x - (1 + scoreRef.current / 1000) }))
            .filter(o => o.x > -10);
            
          // Collision Check
          const playerPos = 20; // x-position of player handle
          const hasCollision = next.some(o => o.x > playerPos - 5 && o.x < playerPos + 5 && !isJumping);
          
          if (hasCollision) {
            setIsPlaying(false);
            return prev;
          }
          
          return next;
        });

        scoreRef.current += 1;
        setScore(scoreRef.current);
        onScoreUpdate(1);
      }
      frameId = requestAnimationFrame(gameLoop);
    };

    frameId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, isJumping]);

  const jump = () => {
    if (!isJumping && isPlaying) {
      setIsJumping(true);
      setTimeout(() => setIsJumping(false), 600);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") jump();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isJumping, isPlaying]);

  return (
    <div 
      className="w-full max-w-2xl mx-auto flex flex-col items-center"
      onClick={jump}
    >
      <div className="mb-6 flex justify-between w-full text-[10px] font-black uppercase tracking-widest text-gray-500">
        <div className="flex items-center space-x-2">
          <Zap className="w-3 h-3 text-neon-cyan" />
          <span>Velocity: {Math.floor(1 + score / 1000)}x</span>
        </div>
        <span>Sync: {score.toLocaleString()}</span>
      </div>

      <div 
        ref={gameRef}
        className="relative w-full h-48 bg-white/5 rounded-3xl border border-white/5 overflow-hidden cursor-pointer"
      >
        {/* Background move */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10" />
        
        {/* Player */}
        <motion.div
          animate={{ 
            y: isJumping ? -80 : 0,
            rotate: isJumping ? 360 : 0
          }}
          transition={{ 
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="absolute bottom-1 left-12 w-10 h-10 bg-neon-cyan rounded-lg flex items-center justify-center shadow-[0_0_15px_var(--color-neon-cyan)]"
        >
          <div className="w-4 h-4 bg-black rounded-sm" />
        </motion.div>

        {/* Obstacles */}
        {obstacles.map(o => (
          <div 
            key={o.id}
            className="absolute bottom-1 w-8 h-12 bg-red-500 rounded-lg flex items-center justify-center shadow-[0_0_10px_rgba(239,68,68,0.5)] border border-red-400/30"
            style={{ left: `${o.x}%` }}
          >
            <AlertTriangle className="w-4 h-4 text-white" />
          </div>
        ))}

        {!isPlaying && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4 text-white">
              {score > 0 ? "DESYNC DETECTED" : "NEON RUNNER v1.0"}
            </h3>
            <button 
              onClick={(e) => { e.stopPropagation(); startLevel(); }}
              className="px-8 py-3 bg-neon-cyan text-black font-black uppercase rounded-xl tracking-tighter hover:scale-105 transition-transform"
            >
              {score > 0 ? "Retry Sync" : "Initiate Protocol"}
            </button>
            <p className="mt-4 text-[10px] font-bold text-white/40 uppercase tracking-widest">
              Press SPACE or TAP to evade logic bombs
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
