/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Gamepad2, Trophy, Info, Mail, Library, Home, Menu, X, Github, Twitter, Youtube } from "lucide-react";
import { cn } from "./lib/utils";

// Pages (will create these next)
import HomePage from "./pages/Home";
import GamesPage from "./pages/Games";
import LeaderboardPage from "./pages/Leaderboard";
import AboutPage from "./pages/About";
import ContactPage from "./pages/Contact";
import GameDetailPage from "./pages/GameDetailPage";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Games", path: "/games", icon: Library },
    { name: "Leaderboard", path: "/leaderboard", icon: Trophy },
    { name: "About", path: "/about", icon: Info },
    { name: "Contact", path: "/contact", icon: Mail },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/5 uppercase tracking-widest text-[10px] font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-9 h-9 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)] transform rotate-45 group-hover:rotate-0 transition-transform duration-500">
              <Gamepad2 className="w-5 h-5 text-black -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-gradient">ARCADE<span className="text-neon-cyan">NEXUS</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "relative py-1 transition-colors hover:text-white",
                    isActive ? "text-neon-cyan" : "text-gray-400"
                  )}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="nav-active"
                      className="absolute -bottom-1 left-0 w-full h-[2px] bg-neon-cyan shadow-[0_0_8px_var(--color-neon-cyan)]"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button className="px-5 py-2 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-all">Login</button>
            <Link to="/games" className="px-5 py-2 rounded-full bg-neon-cyan text-black font-bold uppercase tracking-widest text-[10px] shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:scale-105 transition-transform">Play Now</Link>
          </div>

          <button
            className="md:hidden p-2 text-white/60 hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-surface border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center space-x-4 p-2 transition-colors",
                      isActive ? "text-neon-cyan bg-neon-cyan/10" : "text-white/60"
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-bold tracking-widest">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-black/40 border-t border-white/5 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-md flex items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.3)]">
              <Gamepad2 className="w-4 h-4 text-black" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic">ARCADE<span className="text-neon-cyan">NEXUS</span></span>
          </div>
          <p className="text-gray-400 max-w-md leading-relaxed text-[10px] font-bold uppercase tracking-widest">
            The future of browser gaming. High performance, zero lag, immersion-first arcade classics for the modern player.
          </p>
        </div>
        
        <div>
          <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-neon-cyan mb-6">System Nodes</h4>
          <ul className="space-y-3 text-[10px] font-bold uppercase tracking-widest text-gray-500">
            <li><Link to="/games?cat=Puzzle" className="hover:text-white transition-colors">Puzzle Matrix</Link></li>
            <li><Link to="/games?cat=Arcade" className="hover:text-white transition-colors">Arcade Cores</Link></li>
            <li><Link to="/games?cat=Board" className="hover:text-white transition-colors">Board Logic</Link></li>
            <li><Link to="/games?cat=Strategy" className="hover:text-white transition-colors">Strategy Units</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-neon-purple mb-6">Social Linkage</h4>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-white/5 rounded-xl border border-white/5 hover:border-neon-purple/50 transition-all"><Github className="w-5 h-5 text-gray-400" /></a>
            <a href="#" className="p-2 bg-white/5 rounded-xl border border-white/5 hover:border-neon-cyan/50 transition-all"><Twitter className="w-5 h-5 text-gray-400" /></a>
            <a href="#" className="p-2 bg-white/5 rounded-xl border border-white/5 hover:border-red-500/50 transition-all"><Youtube className="w-5 h-5 text-gray-400" /></a>
          </div>
        </div>
      </div>
      
      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-bold tracking-widest text-gray-600">
        <div className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} ARCADE NEXUS - THE FUTURE OF BROWSER GAMING</div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></span>
          <span>12,430 Players Active</span>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col pt-20 relative">
        <div className="bg-glow-cyan" />
        <div className="bg-glow-purple" />
        <Navbar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/games" element={<GamesPage />} />
              <Route path="/games/:gameId" element={<GameDetailPage />} />
              <Route path="/leaderboard" element={<LeaderboardPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

