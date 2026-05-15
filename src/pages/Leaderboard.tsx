import { motion } from "motion/react";
import { Trophy, Medal, Star, User } from "lucide-react";
import { useEffect, useState } from "react";
import { ScoreEntry } from "../types/game";
import { cn } from "../lib/utils";

const LeaderboardPage = () => {
  const [scores, setScores] = useState<ScoreEntry[]>([]);

  useEffect(() => {
    // Mock scores for now (in real app, fetch from Firebase or Backend)
    const mockScores: ScoreEntry[] = [
      { username: "Cyb3r_Punk", score: 99420, gameId: "snake", date: "2024-03-20" },
      { username: "Neon_Ghost", score: 85210, gameId: "2048", date: "2024-03-19" },
      { username: "Matrix_Runner", score: 72000, gameId: "snake", date: "2024-03-18" },
      { username: "Null_Ptr", score: 65400, gameId: "memory", date: "2024-03-18" },
      { username: "Bit_Striker", score: 54300, gameId: "tictactoe", date: "2024-03-17" },
      { username: "Pixel_Viper", score: 42000, gameId: "2048", date: "2024-03-16" },
      { username: "Void_Walker", score: 38900, gameId: "snake", date: "2024-03-15" },
    ];
    setScores(mockScores);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <header className="mb-16 text-center max-w-2xl mx-auto">
        <div className="inline-flex p-3 bg-neon-cyan/5 border border-neon-cyan/20 rounded-2xl mb-6 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
          <Trophy className="text-neon-cyan w-8 h-8" />
        </div>
        <h1 className="text-5xl md:text-7xl font-black tracking-tight uppercase italic mb-4 text-gradient">
          TOP <span className="text-neon-cyan">LEGENDS</span>
        </h1>
        <p className="text-gray-500 font-bold text-[10px] uppercase tracking-[0.2em]">
          The most elite operators in the Nexus. Syncing global scores in real-time.
        </p>
      </header>

      <div className="glass-immersive border-white/5 rounded-3xl overflow-hidden shadow-2xl">
        <div className="grid grid-cols-12 px-8 py-6 bg-white/5 border-b border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
          <div className="col-span-1">Pos</div>
          <div className="col-span-1 hidden md:block"></div>
          <div className="col-span-4 md:col-span-4">Subject Name</div>
          <div className="col-span-4 md:col-span-3 text-center">Unit Identity</div>
          <div className="col-span-3 md:col-span-3 text-right">System Score</div>
        </div>

        <div className="divide-y divide-white/5">
          {scores.map((score, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="grid grid-cols-12 px-8 py-7 items-center hover:bg-white/5 transition-colors group cursor-default"
            >
              <div className="col-span-1 text-2xl font-black italic text-gray-800 group-hover:text-neon-cyan transition-colors">
                {i + 1}
              </div>
              <div className="col-span-1 hidden md:block">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center p-[1px]",
                  i === 0 ? "bg-gradient-to-tr from-yellow-400 to-amber-600" :
                  i === 1 ? "bg-gradient-to-tr from-gray-300 to-gray-500" :
                  i === 2 ? "bg-gradient-to-tr from-amber-600 to-orange-800" :
                  "bg-white/10"
                )}>
                  <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-gray-600" />
                  </div>
                </div>
              </div>
              <div className="col-span-4 md:col-span-4">
                <span className="font-black italic tracking-tight text-base group-hover:text-white transition-colors">{score.username}</span>
              </div>
              <div className="col-span-4 md:col-span-3 text-center">
                <span className="text-[8px] font-black px-3 py-1 bg-white/5 border border-white/5 rounded-full uppercase tracking-widest text-gray-400">{score.gameId}</span>
              </div>
              <div className="col-span-3 md:col-span-3 text-right">
                <span className="text-xl font-black italic tracking-tighter text-neon-cyan inline-block">{score.score.toLocaleString()}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default LeaderboardPage;
