'use client';
import { motion } from "motion/react";
import { ArrowRight, Activity, Radar, Cpu } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center w-full">
        
        {/* Left Side: Content */}
        <div className="flex flex-col items-start z-10">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6 px-4 py-2 rounded-full border border-orange-500/30 bg-orange-500/5 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-orange-400 text-xs font-mono uppercase tracking-widest font-semibold">Autonomous Growth Intelligence</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-space)' }}
            className="text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight mb-8 text-white"
          >
            Adaptive Growth Infrastructure Built From Real Performance Systems.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 text-lg sm:text-xl font-light mb-8 max-w-xl leading-relaxed"
          >
            AGE continuously analyzes acquisition signals, identifies growth opportunities, and orchestrates optimization strategies across SEO, paid media, engagement systems, and conversion infrastructure.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button className="group flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-lg bg-orange-500 text-black font-semibold uppercase tracking-wide text-sm hover:bg-orange-400 transition-colors">
              Explore the Engine
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-lg bg-transparent text-white border border-white/20 font-semibold uppercase tracking-wide text-sm hover:bg-white/5 transition-colors">
              View Growth Intelligence
            </button>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-12 text-xs font-mono text-white/40 uppercase tracking-wider"
          >
            Built internally. Tested across live campaigns. Proven through measurable growth outcomes.
          </motion.p>
        </div>

        {/* Right Side: Visual Dashboard representation */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative w-full aspect-square md:aspect-[4/3] rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl overflow-hidden shadow-2xl flex flex-col items-center justify-center"
        >
          {/* Subtle glowing ring inside */}
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50" />
          
          {/* Dashboard mockup content */}
          <div className="absolute inset-4 border border-white/5 rounded-xl bg-[#0a0a0a]/80 p-6 flex flex-col gap-6">
            
            {/* Header */}
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Radar className="w-5 h-5 text-orange-500" />
                <span className="text-xs font-mono text-white/70">AGE_CORE_SYS</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-mono text-white/50">ONLINE</span>
              </div>
            </div>
            
            {/* Main graph area */}
            <div className="flex-1 rounded-lg border border-white/5 bg-black/50 p-4 relative overflow-hidden">
               {/* Grid */}
               <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
               <svg className="w-full h-full" preserveAspectRatio="none">
                 <motion.path 
                   d="M0,80 Q50,90 100,50 T200,60 T300,20 T400,40" 
                   fill="none" 
                   className="stroke-orange-500"
                   strokeWidth="2"
                   initial={{ pathLength: 0 }}
                   animate={{ pathLength: 1 }}
                   transition={{ duration: 2, ease: "easeInOut" }}
                 />
                 <motion.path 
                   d="M0,80 Q50,90 100,50 T200,60 T300,20 T400,40 L400,100 L0,100 Z" 
                   fill="url(#gradient)" 
                   className="opacity-20"
                 />
                 <defs>
                   <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="#f97316" />
                     <stop offset="100%" stopColor="transparent" />
                   </linearGradient>
                 </defs>
               </svg>

               <div className="absolute top-1/2 left-1/4 w-3 h-3 rounded-full bg-orange-500 ring-4 ring-orange-500/30 animate-pulse shadow-[0_0_15px_#f97316]" />
            </div>

            {/* Bottom metrics */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Signal Intensity", val: "94.2%", icon: Activity },
                { label: "Predictive Mod", val: "Active", icon: Cpu },
                { label: "Opt Channels", val: "4 Nodes", icon: Radar }
              ].map((m, i) => (
                <div key={i} className="bg-white/5 rounded-md p-3 border border-white/5">
                  <m.icon className="w-4 h-4 text-orange-500 mb-2 opacity-80" />
                  <div className="text-sm font-semibold">{m.val}</div>
                  <div className="text-[10px] uppercase font-mono text-white/40 mt-1">{m.label}</div>
                </div>
              ))}
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
