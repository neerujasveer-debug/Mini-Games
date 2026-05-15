import { motion, AnimatePresence } from "motion/react";
import { useParams, Link } from "react-router-dom";
import { useState, useMemo } from "react";
import { ArrowLeft, Play, Info, Trophy, RotateCcw, Maximize2 } from "lucide-react";
import { GAMES } from "../constants/games";
import { cn } from "../lib/utils";

// Game components (will create these next)
import SnakeGame from "../games/Snake";
import TicTacToeGame from "../games/TicTacToe";
import MemoryGame from "../games/MemoryMatch";
import Game2048 from "../games/Game2048";
import SudokuGame from "../games/Sudoku";
import MinesweeperGame from "../games/Minesweeper";
import RunnerGame from "../games/Runner";
import ConnectFourGame from "../games/ConnectFour";

const GameDetailPage = () => {
  const { gameId } = useParams();
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);

  const [isMaximized, setIsMaximized] = useState(false);

  const game = useMemo(() => GAMES.find(g => g.id === gameId), [gameId]);

  if (!game) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <h2 className="text-4xl font-bold uppercase mb-4">Protocol Not Found</h2>
          <Link to="/games" className="text-neon-cyan hover:underline">Back to library</Link>
        </div>
      </div>
    );
  }

  const renderGame = () => {
    switch (gameId) {
      case "snake": return <SnakeGame onScoreUpdate={setScore} />;
      case "tictactoe": return <TicTacToeGame onScoreUpdate={setScore} />;
      case "memory": return <MemoryGame onScoreUpdate={setScore} />;
      case "2048": return <Game2048 onScoreUpdate={setScore} />;
      case "sudoku": return <SudokuGame onScoreUpdate={setScore} />;
      case "minesweeper": return <MinesweeperGame onScoreUpdate={setScore} />;
      case "runner": return <RunnerGame onScoreUpdate={setScore} />;
      case "connectfour": return <ConnectFourGame onScoreUpdate={setScore} />;
      default: return (
        <div className="flex items-center justify-center flex-col py-40">
          <div className="w-20 h-20 border-2 border-dashed border-white/20 rounded-full flex items-center justify-center animate-pulse mb-6">
            <RotateCcw className="w-10 h-10 text-white/20" />
          </div>
          <p className="font-mono text-sm uppercase text-white/40 tracking-widest">Protocol implementation pending...</p>
        </div>
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={cn(
        "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-all duration-700",
        isMaximized ? "max-w-none px-0 py-0 overflow-hidden" : ""
      )}
    >
      <AnimatePresence>
        {isMaximized && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[100] flex flex-col items-center justify-center p-4"
          >
            <div className="absolute top-8 left-8 right-8 flex justify-between items-center pointer-events-none">
              <div className="flex items-center space-x-10 pointer-events-auto">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-2">Live Output</span>
                  <span className="text-4xl font-black italic tracking-tighter text-neon-cyan">{score.toLocaleString()}</span>
                </div>
              </div>
              <button 
                onClick={() => setIsMaximized(false)}
                className="p-4 glass-immersive rounded-2xl border-white/10 text-white/40 hover:text-white transition-colors pointer-events-auto"
              >
                <Maximize2 className="w-6 h-6 rotate-45" />
              </button>
            </div>
            
            <div className="w-full max-w-5xl aspect-video flex items-center justify-center">
              {renderGame()}
            </div>
            
            <div className="mt-12 text-center">
              <h2 className="text-xs font-black uppercase tracking-[0.5em] text-white/20 mb-2">Secure Link Active</h2>
              <div className="w-40 h-0.5 bg-neon-cyan/20 mx-auto rounded-full overflow-hidden">
                <motion.div 
                  animate={{ x: [-160, 160] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="w-full h-full bg-neon-cyan"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={cn("mb-8", isMaximized ? "hidden" : "")}>
        <Link 
          to="/games" 
          className="inline-flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors group py-2"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Exit Protocol</span>
        </Link>
      </div>

      <div className={cn("grid grid-cols-1 lg:grid-cols-12 gap-10", isMaximized ? "opacity-0" : "")}>
        {/* Game Area */}
        <div className="lg:col-span-8 space-y-8">
          <div className="relative aspect-video glass-immersive border-white/5 rounded-3xl overflow-hidden group shadow-2xl">
            {!isPlaying ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                <div className="absolute inset-0 bg-black/40 backdrop-blur-md" />
                <div className="relative z-30 text-center">
                  <h2 className="text-5xl font-black italic uppercase italic mb-8 tracking-tighter text-gradient">{game.title}</h2>
                  <button 
                    onClick={() => { setIsPlaying(true); setIsMaximized(true); }}
                    className="px-12 py-4 bg-neon-cyan text-black font-black uppercase tracking-[0.2em] text-[10px] shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:scale-105 transition-all flex items-center space-x-3 mx-auto rounded-xl"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Initialize Core</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="absolute inset-0 z-10 flex items-center justify-center p-4">
                {renderGame()}
              </div>
            )}
            
            {/* View HUD Toggle */}
            <div className="absolute bottom-6 right-6 z-20 flex space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => setIsMaximized(true)}
                title="Full Interface" 
                className="p-2.5 glass-immersive rounded-xl border-white/10 hover:border-neon-cyan/50 transition-all"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
              <button title="Sync Reset" onClick={() => setIsPlaying(false)} className="p-2.5 bg-red-500/10 rounded-xl border border-red-500/20 hover:bg-red-500/40 transition-all"><RotateCcw className="w-4 h-4 text-red-500" /></button>
            </div>
          </div>

          <div className="flex justify-between items-center glass-immersive border-white/5 p-8 rounded-3xl">
            <div className="flex items-center space-x-10">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-2">Live Output</span>
                <span className="text-4xl font-black italic tracking-tighter text-neon-cyan">{score.toLocaleString()}</span>
              </div>
              <div className="h-12 w-px bg-white/5" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-2">Session Peak</span>
                <span className="text-2xl font-black italic tracking-tighter text-gray-300 opacity-70">1,240</span>
              </div>
            </div>
            <button className="px-6 py-2.5 rounded-xl border border-white/10 text-[10px] font-bold tracking-widest uppercase hover:bg-white/5 transition-all">Submit Sync</button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass-immersive border-white/5 rounded-3xl p-8">
            <h1 className="text-3xl font-black italic uppercase tracking-tight mb-4 text-gradient">{game.title}</h1>
            <div className="flex gap-2 mb-8">
              <span className="px-2.5 py-1 bg-neon-cyan/5 border border-neon-cyan/20 text-neon-cyan text-[8px] font-black italic uppercase tracking-widest rounded-full">
                STABLE_BUILD_V1
              </span>
              <span className="px-2.5 py-1 bg-white/5 border border-white/5 text-gray-500 text-[8px] font-black italic uppercase tracking-widest rounded-full">
                {game.category} UNIT
              </span>
            </div>
            <p className="text-gray-400 font-bold text-[10px] leading-7 uppercase tracking-widest">
              {game.description}. Initializing quantum-edge simulation protocols. Prepare for immersive feedback loops.
            </p>
          </div>

          <div className="glass-immersive border-white/5 rounded-3xl p-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-6 border-b border-white/5 pb-2">Operational Directives</h4>
            <div className="space-y-4">
              {[
                "Strict adherence to primary input interface.",
                "Harvest node energy to maximize output signal.",
                "Mitigate structural integrity threats instantly.",
              ].map((instruction, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center text-[8px] font-black text-gray-400 border border-white/5">0{idx+1}</div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 pt-1 leading-relaxed">{instruction}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-immersive border-white/5 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Node History</h4>
              <Trophy className="w-4 h-4 text-neon-cyan" />
            </div>
            <div className="space-y-5">
              {[
                { name: "Cyb3r", score: "2,420" },
                { name: "Neon", score: "1,980" },
              ].map((s, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{s.name}</span>
                  <span className="font-black italic text-neon-cyan tracking-tighter">{s.score}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default GameDetailPage;
