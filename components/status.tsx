'use client';
import { motion } from "motion/react";
import { Lock } from "lucide-react";

export function StatusSection() {
  return (
    <section className="relative py-32 px-6 sm:px-12 lg:px-24 bg-black border-y border-[red]/10">
      {/* Classified styling background */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
           backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 10px, #ff0000 10px, #ff0000 11px)'
        }}
      />
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 mb-8"
        >
          <Lock className="w-6 h-6 text-red-500" />
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontFamily: 'var(--font-space)' }} 
          className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight mb-8 text-white"
        >
          Currently Powering Internal Growth Systems.
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/60 text-lg leading-relaxed mb-12 max-w-2xl mx-auto"
        >
          AGE is currently deployed as an internal adaptive growth infrastructure layer powering Digital Dadi acquisition systems and optimization workflows.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-12"
        >
          {[
            "Live Campaign Environments", "SEO Infrastructure", "AI Visibility Systems", 
            "Conversion Intelligence", "Engagement Ecosystems", "Behavioral Analytics", 
             /* 7th item centered or part of list */"Multi-Channel Workflows"
          ].map((item, i) => (
             <div key={i} className="px-4 py-3 border border-white/5 bg-white/[0.02] rounded-lg text-sm text-white/70 font-medium">
               {item}
             </div>
          ))}
        </motion.div>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.4 }}
           className="inline-block px-6 py-2 border border-red-500/30 text-red-400 font-mono text-xs uppercase tracking-widest bg-red-500/5 rounded"
        >
           [STATUS_RESTRICTED] Public release capabilities are currently under evaluation.
        </motion.div>

      </div>
    </section>
  );
}
