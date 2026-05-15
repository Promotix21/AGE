'use client';
import { motion } from "motion/react";

const steps = [
  { id: "01", title: "Observe", desc: "Monitor acquisition systems, visibility signals, audience behavior, and engagement activity continuously." },
  { id: "02", title: "Analyze", desc: "Identify inefficiencies, ranking gaps, conversion friction, behavioral patterns, and growth opportunities." },
  { id: "03", title: "Optimize", desc: "Adapt strategies dynamically across SEO, paid media, engagement systems, and conversion infrastructure." },
  { id: "04", title: "Evolve", desc: "Continuously improve performance using autonomous feedback loops and real-world optimization intelligence." },
];

export function AdaptiveLoopSection() {
  return (
    <section className="relative py-32 px-6 sm:px-12 lg:px-24 border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24 max-w-3xl mx-auto"
        >
          <h2 style={{ fontFamily: 'var(--font-space)' }} className="text-4xl sm:text-5xl font-medium tracking-tight mb-4">
            Observe. Analyze. Optimize. Repeat.
          </h2>
          <p className="text-white/60 font-mono text-xs uppercase tracking-widest">
            The continuously evolving AI optimization engine.
          </p>
        </motion.div>

        <div className="relative">
          {/* Signal path connecting steps on desktop */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent">
            {/* Animated glowing pulse down the line */}
            <motion.div 
               className="w-[10%] h-[3px] -mt-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent blur-[1px]"
               animate={{ x: ['-200%', '1000%'] }}
               transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Node */}
                <div className="w-32 h-32 rounded-full border border-white/10 bg-black/80 flex flex-col items-center justify-center relative z-10 mb-8 backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.5)] group-hover:border-orange-500/50 transition-colors duration-500">
                  <div className="absolute inset-2 rounded-full border border-white/5 group-hover:border-orange-500/20" />
                  <span className="font-mono text-2xl font-bold text-white/20 group-hover:text-orange-500 group-hover:animate-pulse">{step.id}</span>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed max-w-[260px]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
