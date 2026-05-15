'use client';
import { motion } from "motion/react";
import { Radar, Network, Activity, Shield, Cpu, Target } from "lucide-react";

const features = [
  {
    title: "Acquisition Intelligence",
    desc: "Continuously analyzes traffic quality, engagement behavior, and conversion pathways across acquisition channels.",
    icon: Radar
  },
  {
    title: "Search Visibility Optimization",
    desc: "Identifies ranking opportunities, GEO visibility gaps, topical authority expansion, and search-intent weaknesses.",
    icon: Target
  },
  {
    title: "Campaign Intelligence",
    desc: "Monitors audience signals, keyword efficiency, optimization opportunities, and performance behavior across paid systems.",
    icon: Activity
  },
  {
    title: "Conversion Infrastructure",
    desc: "Improves landing experiences, engagement pathways, and behavioral flows using adaptive optimization logic.",
    icon: Shield
  },
  {
    title: "AI Signal Correlation",
    desc: "Connects SEO, ads, engagement, and conversion systems to identify compounding growth opportunities.",
    icon: Network
  },
  {
    title: "Adaptive Optimization Engine",
    desc: "Continuously evolves optimization strategies using live performance feedback loops seamlessly.",
    icon: Cpu
  }
];

export function FeaturesSection() {
  return (
    <section className="relative py-32 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 style={{ fontFamily: 'var(--font-space)' }} className="text-4xl sm:text-5xl font-medium tracking-tight mb-4">
            An Autonomous Layer for Modern Growth Systems.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-colors duration-500"
            >
              {/* Glassmorphism gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              {/* Glowing Corner */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-orange-500/10 blur-[30px] rounded-full group-hover:bg-orange-500/20 transition-all duration-500" />
              
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center rounded-xl mb-6 group-hover:scale-110 group-hover:bg-orange-500/10 group-hover:border-orange-500/20 transition-all duration-500 relative z-10">
                <feature.icon className="w-5 h-5 text-white/70 group-hover:text-orange-400 transition-colors" />
              </div>
              
              <h3 className="text-xl font-semibold text-white/90 mb-3 relative z-10">{feature.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed relative z-10">{feature.desc}</p>
              
              <div className="mt-8 flex items-center justify-between text-xs font-mono font-semibold text-white/20 uppercase relative z-10 group-hover:text-orange-500/50 transition-colors duration-500">
                <span>Mod_{i+1}.0</span>
                <span>Active</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
