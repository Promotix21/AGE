'use client';
import { motion } from "motion/react";

export function ProblemSection() {
  return (
    <section className="relative py-32 px-6 sm:px-12 lg:px-24 bg-black border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 style={{ fontFamily: 'var(--font-space)' }} className="text-4xl sm:text-5xl font-medium tracking-tight mb-4">
            Most Growth Systems <span className="text-white/40 line-through decoration-orange-500">React</span>. AGE Adapts.
          </h2>
          <p className="text-white/60 font-mono text-xs uppercase tracking-widest max-w-2xl">
            Fragmented systems vs Adaptive intelligence infrastructure.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 w-full border border-white/5 rounded-2xl overflow-hidden bg-[#050505]">
          
          {/* LEFT: Traditional */}
          <div className="p-10 border-r border-white/5 relative group">
            <div className="absolute inset-0 bg-white/[0.01] opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-xl font-medium mb-8 text-white/50 flex items-center gap-3">
              <span className="w-1.5 h-6 bg-white/20 rounded-full" />
              Traditional Fragmented Systems
            </h3>
            
            <ul className="space-y-6">
              {[
                "Disconnected analytics & isolated SEO tools",
                "Siloed ad dashboards with manual workflows",
                "Scattered metrics requiring constant sync",
                "Static reporting systems & delayed insights"
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start opacity-50">
                  <div className="w-6 h-6 border border-white/20 rounded-md flex-shrink-0 flex items-center justify-center font-mono text-[10px]">0{i+1}</div>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: AGE */}
          <div className="p-10 relative overflow-hidden group bg-orange-500/5">
            {/* Glowing active layer */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, #f97316 0%, transparent 60%)'}} />
            
            <h3 className="text-xl font-medium mb-8 text-white flex items-center gap-3 relative z-10">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full shadow-[0_0_10px_#f97316]" />
              AGE Unified Intelligence
            </h3>
            
            <ul className="space-y-6 relative z-10">
              {[
                "Interconnected growth signals & data streams",
                "Adaptive optimization pathways across channels",
                "AI-driven orchestration & autonomous adjustments",
                "Unified acquisition intelligence & connected infrastructure"
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="w-6 h-6 border border-orange-500 bg-orange-500/10 text-orange-400 rounded-md flex-shrink-0 flex items-center justify-center font-mono text-[10px] shadow-[0_0_8px_inset_rgba(249,115,22,0.3)]">0{i+1}</div>
                  <span className="text-sm font-medium text-white/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
