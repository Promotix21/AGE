'use client';
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <section className="relative py-40 px-6 sm:px-12 lg:px-24 overflow-hidden flex items-center justify-center min-h-[60vh]">
      {/* Massive cinematic background element */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] aspect-square bg-orange-500/20 blur-[200px] rounded-full mix-blend-screen opacity-50" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{ fontFamily: 'var(--font-space)' }}
          className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white mb-8 leading-[1.1]"
        >
          Growth Systems Should Learn, Adapt, and Evolve.
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl sm:text-2xl text-white/50 font-light mb-12 max-w-3xl"
        >
          AGE transforms fragmented optimization workflows into adaptive intelligence infrastructure designed for continuous performance evolution.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button className="group flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-5 rounded-lg bg-orange-500 text-black font-bold uppercase tracking-wide hover:bg-orange-400 transition-colors shadow-[0_0_40px_rgba(249,115,22,0.4)]">
            Explore AGE
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-5 rounded-lg bg-[#0a0a09]/80 backdrop-blur border border-white/20 text-white font-bold uppercase tracking-wide hover:bg-white/10 transition-colors">
            View Intelligence Systems
          </button>
        </motion.div>
      </div>
    </section>
  );
}
