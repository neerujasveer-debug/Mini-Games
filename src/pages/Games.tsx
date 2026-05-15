import { motion } from "motion/react";
import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, Filter, Play } from "lucide-react";
import { GAMES } from "../constants/games";
import { cn } from "../lib/utils";

const GamesPage = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const selectedCat = searchParams.get("cat");

  const filteredGames = useMemo(() => {
    return GAMES.filter((game) => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          game.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = !selectedCat || game.category === selectedCat;
      return matchesSearch && matchesCat;
    });
  }, [searchQuery, selectedCat]);

  const categories = ["Puzzle", "Arcade", "Board", "Strategy", "Action"];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <header className="mb-16">
        <h1 className="text-5xl md:text-7xl font-black tracking-tight uppercase italic mb-8">
          SYSTEM <span className="text-neon-cyan">LIBRARY</span>
        </h1>
        
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          {/* Search */}
          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-neon-cyan transition-colors" />
            <input 
              type="text"
              placeholder="SEARCH BY PROTOCOL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-3.5 text-[10px] font-bold tracking-widest outline-none focus:border-neon-cyan/50 transition-all uppercase"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <Link 
              to="/games"
              className={cn(
                "px-5 py-2.5 rounded-xl text-[10px] font-bold tracking-widest uppercase border transition-all",
                !selectedCat ? "bg-white text-black border-white" : "text-gray-500 border-white/5 hover:border-white/20 glass-immersive"
              )}
            >
              All Units
            </Link>
            {categories.map((cat) => (
              <Link 
                key={cat}
                to={`/games?cat=${cat}`}
                className={cn(
                  "px-5 py-2.5 rounded-xl text-[10px] font-bold tracking-widest uppercase border transition-all",
                  selectedCat === cat ? "bg-neon-cyan text-black border-neon-cyan" : "text-gray-500 border-white/5 hover:border-neon-cyan/40 glass-immersive"
                )}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Results */}
      {filteredGames.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredGames.map((game, i) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="group"
            >
              <Link to={game.path}>
                <div className="relative aspect-square mb-4 rounded-3xl overflow-hidden glass-immersive border border-white/5 group-hover:border-neon-cyan/50 transition-all duration-500">
                  <img 
                    src={game.thumbnail} 
                    alt={game.title} 
                    className="w-full h-full object-cover transition-all duration-700 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-transparent opacity-60" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="px-6 py-2.5 bg-neon-cyan text-black font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:scale-105 transition-transform">
                      Initiate Play
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-start px-2">
                  <div>
                    <h3 className="text-sm font-black italic uppercase tracking-tight mb-1 group-hover:text-neon-cyan transition-colors">{game.title}</h3>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{game.category} UNIT</p>
                  </div>
                  {game.isPopular && <span className="text-[9px] font-black italic text-neon-purple tracking-widest uppercase bg-neon-purple/10 px-2 py-0.5 rounded-full">Hot</span>}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="py-40 text-center border-t border-white/5">
          <p className="text-white/30 font-mono uppercase tracking-[0.2em] italic">No protocols found matching the current filters.</p>
        </div>
      )}
    </motion.div>
  );
};

export default GamesPage;
