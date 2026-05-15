import { motion } from "motion/react";
import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "../lib/utils";

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage("Failed to connect to the server.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight uppercase italic mb-8 text-gradient">
            STAY IN <span className="text-neon-cyan">TOUCH</span>
          </h1>
          <p className="text-base text-gray-400 mb-12 font-bold uppercase tracking-widest max-w-md leading-relaxed">
            Have questions about a unit? Found a glitch in the matrix? Our support cores are ready for sync.
          </p>

          <div className="space-y-10">
            <div className="flex items-start space-x-6 group">
              <div className="p-3 bg-neon-cyan/5 border border-neon-cyan/20 rounded-xl group-hover:neon-border transition-all">
                <Mail className="text-neon-cyan w-6 h-6" />
              </div>
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Email Terminal</h4>
                <p className="font-black italic text-lg tracking-tight">support@arcadenexus.io</p>
              </div>
            </div>

            <div className="flex items-start space-x-6 group">
              <div className="p-3 bg-neon-purple/5 border border-neon-purple/20 rounded-xl group-hover:border-neon-purple transition-all">
                <Phone className="text-neon-purple w-6 h-6" />
              </div>
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Voice Protocol</h4>
                <p className="font-black italic text-lg tracking-tight">+1 (555) NEON-CORE</p>
              </div>
            </div>

            <div className="flex items-start space-x-6 group">
              <div className="p-3 bg-neon-magenta/5 border border-neon-magenta/20 rounded-xl group-hover:border-neon-magenta transition-all">
                <MapPin className="text-neon-magenta w-6 h-6" />
              </div>
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Grid Coordinates</h4>
                <p className="font-black italic text-lg tracking-tight">Level 99, Cyber City</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="p-8 md:p-10 glass-immersive rounded-[2.5rem] border border-white/5 relative z-10 shadow-2xl">
            {status === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <div className="inline-flex p-4 bg-green-500/10 border border-green-500/20 rounded-full mb-6">
                  <CheckCircle2 className="w-12 h-12 text-green-500" />
                </div>
                <h3 className="text-2xl font-black italic uppercase tracking-tight mb-4">Transmission Successful</h3>
                <p className="text-gray-500 font-bold text-[10px] uppercase tracking-widest mb-8">Data package received. Response incoming.</p>
                <button 
                  onClick={() => setStatus("idle")}
                  className="px-8 py-3 bg-white text-black font-black italic rounded-xl text-[10px] tracking-widest uppercase hover:scale-105 transition-transform"
                >
                  New Uplink
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-3 ml-1">Subject Identity</label>
                  <input 
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 text-[10px] font-bold tracking-widest outline-none focus:border-neon-cyan/50 transition-all uppercase"
                    placeholder="ENTER NAME..."
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-3 ml-1">Email Port</label>
                  <input 
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 text-[10px] font-bold tracking-widest outline-none focus:border-neon-cyan/50 transition-all uppercase"
                    placeholder="USER@HOST.COM"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-3 ml-1">Transmission Data</label>
                  <textarea 
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 text-[10px] font-bold tracking-widest outline-none focus:border-neon-cyan/50 transition-all uppercase resize-none"
                    placeholder="ENTER MESSAGE..."
                  />
                </div>
                
                {status === "error" && (
                  <div className="flex items-center space-x-2 text-red-500 text-[9px] font-bold uppercase tracking-widest">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button 
                  disabled={status === "loading"}
                  className={cn(
                    "w-full py-4 bg-neon-cyan text-black font-black rounded-xl uppercase tracking-widest text-xs shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:scale-[1.02] transition-all flex items-center justify-center space-x-3",
                    status === "loading" && "opacity-50 cursor-wait"
                  )}
                >
                  <Send className="w-4 h-4" />
                  <span>{status === "loading" ? "UPLOADING..." : "SEND TRANSMISSION"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactPage;
