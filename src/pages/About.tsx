import { motion } from "motion/react";
import { Info, Code, Layout, Globe, Phone, Mail, MapPin, Send } from "lucide-react";

const AboutPage = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
  >
    <div className="max-w-4xl">
      <h1 className="text-5xl md:text-7xl font-black tracking-tight uppercase italic mb-8 text-gradient">
        THE <span className="text-neon-cyan">NEXUS</span> PROJECT
      </h1>
      <p className="text-base text-gray-400 mb-12 font-bold leading-relaxed uppercase tracking-[0.15em]">
        Arcade Nexus is a high-performance gaming platform built for the modern edge. We believe in high-fidelity, accessible entertainment without the bloat.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-neon-cyan/5 border border-neon-cyan/20 rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.1)]">
              <Code className="text-neon-cyan w-5 h-5" />
            </div>
            <h3 className="text-lg font-black italic tracking-tight uppercase">Tech Stack</h3>
          </div>
          <ul className="space-y-3 font-bold text-[10px] uppercase tracking-widest text-gray-500">
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-neon-cyan rounded-full" /> React 19 / Vite</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-neon-cyan rounded-full" /> Tailwind CSS 4</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-neon-cyan rounded-full" /> Framer Motion</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-neon-cyan rounded-full" /> Express / Node.js</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-neon-cyan rounded-full" /> Modular Canvas Logic</li>
          </ul>
        </div>

        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-neon-purple/5 border border-neon-purple/20 rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.1)]">
              <Layout className="text-neon-purple w-5 h-5" />
            </div>
            <h3 className="text-lg font-black italic tracking-tight uppercase">Design Origin</h3>
          </div>
          <ul className="space-y-3 font-bold text-[10px] uppercase tracking-widest text-gray-500">
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-neon-purple rounded-full" /> Cyberpunk Aesthetic</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-neon-purple rounded-full" /> Ultra-Geometric Layout</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-neon-purple rounded-full" /> Glass-Immersive UI</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-neon-purple rounded-full" /> Responsive Architecture</li>
          </ul>
        </div>
      </div>

      <div className="p-12 rounded-3xl glass-immersive border-white/5 relative overflow-hidden group hover:border-neon-cyan/20 transition-all duration-700">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-neon-cyan to-neon-purple" />
        <h2 className="text-2xl font-black italic tracking-tight uppercase mb-6">MISSION_OBJECTIVE.exe</h2>
        <p className="text-gray-400 font-bold text-xs leading-8 uppercase tracking-widest">
          To provide a seamless, nostalgic yet futuristic arcade experience that demonstrates the power of modern web technologies. Every unit of code in the Nexus is optimized for low-latency performance and high-fidelity player feedback.
        </p>
      </div>
    </div>
  </motion.div>
);

export default AboutPage;
