'use client';
import { motion } from "motion/react";

export function StatsSection() {
  return (
    <section className="relative py-32 px-6 sm:px-12 lg:px-24 bg-[#0a0a09] border-y border-white/5 overflow-hidden">
      {/* Cinematic background environment */}
      <div className="absolute inset-0 pointer-events-none opacity-30 mix-blend-color">
        <div className="absolute top-0 right-0 w-[80%] h-full bg-gradient-to-l from-orange-500/20 to-transparent blur-[120px] mix-blend-screen" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20 grid lg:grid-cols-2 gap-8 items-end">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ fontFamily: 'var(--font-space)' }} className="text-4xl sm:text-5xl font-medium tracking-tight mb-4">
              Built From Live Growth Systems — Not Simulations.
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-white/60 text-lg font-light leading-relaxed max-w-xl lg:justify-self-end"
          >
            AGE evolves through real campaign environments, live acquisition systems, SEO infrastructure, behavioral intelligence, and measurable performance data.
          </motion.p>
        </div>

        {/* Data Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12">
          {[
            { metric: "1,600+", label: "Qualified Leads Generated" },
            { metric: "+343%", label: "Organic Growth" },
            { metric: "#1–#2", label: "Google Rankings" },
            { metric: "11 Mths", label: "Sustained SEO Visibility" },
            { metric: "₹459", label: "Optimized Cost Per Lead" },
            { metric: "1.13M", label: "Meta Reach" },
            { metric: "Multi", label: "Market Campaign Int" },
            { metric: "Active", label: "AI Visibility Systems" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-6 border border-white/5 bg-black/40 backdrop-blur-sm rounded-xl overflow-hidden hover:bg-orange-500/5 transition-colors group"
            >
              {/* Scanline effect on hover */}
              <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-scanline" />
              
              <div className="text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-2" style={{ fontFamily: 'var(--font-space)' }}>
                {stat.metric}
              </div>
              <div className="text-xs uppercase font-mono tracking-wider text-white/40 group-hover:text-orange-400/80 transition-colors">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
