'use client';
import { motion } from "motion/react";

const modulesList = [
  "Search Intelligence",
  "GEO Optimization",
  "Paid Media Intelligence",
  "Audience Signal Mapping",
  "Behavioral Analytics",
  "Conversion Intelligence",
  "AI Visibility Tracking",
  "Engagement Infrastructure",
  "Revenue Attribution",
  "Optimization Automation"
];

export function ModulesSection() {
  return (
    <section className="relative py-32 px-6 sm:px-12 lg:px-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0505px] opacity-40" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <h2 style={{ fontFamily: 'var(--font-space)' }} className="text-4xl sm:text-5xl font-medium tracking-tight">
            Growth Infrastructure Modules.
          </h2>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/30 bg-orange-500/5 text-orange-400 text-xs font-mono uppercase tracking-widest bg-opacity-50 backdrop-blur-md">
             SYS_READY // 10 ACTIVE_NODES
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {modulesList.map((mod, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-[#0a0a09] p-6 lg:p-8 aspect-square flex flex-col justify-between group hover:bg-orange-500/5 transition-colors cursor-crosshair relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-orange-500/50 font-mono text-xs font-bold w-full text-right relative z-10">
                [M{String(i + 1).padStart(2, '0')}]
              </div>
              <h3 className="text-white/80 font-medium leading-tight text-lg group-hover:text-white relative z-10 transition-colors">
                {mod}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
