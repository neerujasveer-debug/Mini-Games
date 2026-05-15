import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Play, TrendingUp, Zap, Sparkles, ChevronRight, Gamepad2, Trophy } from "lucide-react";
import { GAMES } from "../constants/games";
import { cn } from "../lib/utils";

const Hero = () => (
  <section className="relative min-h-[70vh] flex items-center overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full lg:pt-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex gap-2 mb-6">
            <span className="px-3 py-1 bg-neon-cyan/20 text-neon-cyan text-[10px] font-bold rounded-full border border-neon-cyan/30 uppercase tracking-widest">
              Live Core
            </span>
            <span className="px-3 py-1 bg-neon-purple/20 text-neon-purple text-[10px] font-bold rounded-full border border-neon-purple/30 uppercase tracking-widest">
              Arcade v2
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-none italic tracking-tight text-gradient">
            ULTRA <br />
            <span className="text-neon-cyan">ARCADE</span>
          </h1>
          
          <p className="text-gray-400 text-base md:text-lg max-w-md mb-10 font-bold uppercase tracking-widest leading-relaxed">
            The ultimate browser-based gaming experience. No downloads, zero lag, pure immersive entertainment.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link 
              to="/games" 
              className="px-8 py-3.5 bg-white text-black font-black rounded-xl uppercase tracking-tighter hover:scale-105 transition-transform flex items-center space-x-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Initiate System</span>
            </Link>
            <Link 
              to="/leaderboard" 
              className="px-8 py-3.5 rounded-xl border border-white/10 glass-immersive text-white font-bold uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all"
            >
              Hall of Fame
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative hidden lg:block"
        >
          <div className="w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden relative group border border-white/5 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
            <div className="absolute inset-0 bg-[#0a0a1a] flex items-center justify-center overflow-hidden">
               <div className="w-full h-full bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 absolute inset-0" />
               <motion.div 
                 animate={{ y: [0, -10, 0] }}
                 transition={{ repeat: Infinity, duration: 4 }}
                 className="opacity-10 text-[120px] font-black italic select-none text-white whitespace-nowrap rotate-12"
               >
                 NEXUS RUNNER
               </motion.div>
            </div>
            
            <div className="absolute bottom-8 left-8 right-8 z-20">
              <div className="p-5 glass-immersive rounded-2xl border border-white/10 group-hover:border-neon-cyan/50 transition-all">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xs font-black uppercase text-neon-cyan tracking-widest mb-1">Weekly Prize Pool</h3>
                    <p className="text-white text-lg font-black italic tracking-tight">10,000 NEXUS CORES</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-white/20" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const GameCard = ({ game, index, ...props }: { game: any, index: number, [key: string]: any }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
    className="group perspective-1000"
    {...props}
  >
    <Link to={game.path}>
      <div className="relative aspect-square mb-4 rounded-3xl overflow-hidden glass-immersive border border-white/5 group-hover:border-neon-cyan/50 transition-all duration-500 shadow-2xl">
        <img 
          src={game.thumbnail} 
          alt={game.title} 
          className="w-full h-full object-cover transition-all duration-700 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-60" />
        <div className="absolute bottom-4 left-4 right-4">
           <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                 <Play className="w-4 h-4 text-white fill-current ml-0.5" />
              </div>
              <span className="px-2 py-1 bg-black/60 text-[8px] font-bold uppercase tracking-widest text-gray-400 rounded-lg">
                Play
              </span>
           </div>
        </div>
      </div>
      <h3 className="text-sm font-black italic group-hover:text-neon-cyan transition-colors uppercase tracking-tight ml-2">{game.title}</h3>
      <div className="flex items-center space-x-2 mt-1 ml-2">
         <div className="w-1 h-1 rounded-full bg-neon-purple shadow-[0_0_5px_var(--color-neon-purple)]" />
         <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">{game.category}</p>
      </div>
    </Link>
  </motion.div>
);

const HomePage = () => {
  const popularGames = GAMES.filter(g => g.isPopular);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />

      {/* Featured Section */}
      <section className="py-24 bg-dark-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4">
            <div>
              <h2 className="text-3xl font-black tracking-tight border-l-4 border-neon-purple pl-4 uppercase italic">
                POPULAR <span className="text-neon-purple">GAMES</span>
              </h2>
            </div>
            <Link to="/games" className="group flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">
              <span>Sync All Protocols</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularGames.map((game, i) => (
              <GameCard key={game.id} game={game} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories / Banner */}
      <section className="py-24 border-y border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Puzzle", count: 12, icon: Zap, color: "text-neon-cyan" },
              { title: "Arcade", count: 8, icon: Gamepad2, color: "text-neon-purple" },
              { title: "Board", count: 5, icon: Trophy, color: "text-neon-magenta" },
            ].map((cat) => (
              <Link 
                key={cat.title} 
                to={`/games?cat=${cat.title}`}
                className="p-10 glass-immersive rounded-3xl hover:bg-white/5 hover:border-white/20 transition-all group"
              >
                <div className={cn("p-4 inline-flex rounded-2xl bg-white/5 mb-8 border border-white/5 group-hover:neon-border transition-all", cat.color)}>
                  <cat.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black italic uppercase tracking-tight mb-3 text-gradient group-hover:text-white transition-all">{cat.title}</h3>
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">{cat.count} OPERATIONS ACTIVE</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Final Section */}
      <section className="py-40 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-6xl md:text-8xl font-black tracking-tight italic mb-10 text-gradient leading-none">
            READY TO JOIN <br />
            THE <span className="text-neon-cyan">NEXUS?</span>
          </h2>
          <p className="text-gray-500 mb-12 max-w-xl mx-auto font-bold text-xs uppercase tracking-[0.15em] leading-relaxed">
            Competition protocol standard. Sync with the global grid, challenge the elite, and transcend the high scores.
          </p>
          <Link 
              to="/games" 
              className="inline-flex px-12 py-5 bg-white text-black font-black uppercase tracking-tighter text-sm rounded-xl hover:scale-105 transition-all shadow-2xl"
            >
              Uplink System
            </Link>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-neon-cyan/10 blur-[150px] rounded-full pointer-events-none" />
      </section>
    </motion.div>
  );
};

export default HomePage;
