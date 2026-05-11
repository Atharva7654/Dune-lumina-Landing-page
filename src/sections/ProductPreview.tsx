import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Container from '../components/Container';

export default function ProductPreview() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const rotate = useTransform(scrollYProgress, [0, 1], [3, -3]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);

  return (
    <section id="about" ref={sectionRef} className="relative py-32 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-xs font-medium tracking-widest uppercase text-gold-warm/70 mb-4">
              Product
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              See your product vision{' '}
              <span className="text-gold-warm">come to life</span>
            </h2>
            <p className="mt-6 text-text-muted text-lg leading-relaxed max-w-lg">
              Our AI-powered workspace gives you a bird&apos;s-eye view of your entire product lifecycle. 
              From ideation to launch, every decision is backed by data and guided by intelligence.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { label: 'Real-time collaboration', desc: 'Work together with your team in a shared, intelligent workspace' },
                { label: 'Smart suggestions', desc: 'AI recommends next steps based on your product goals and timeline' },
                { label: 'Visual timelines', desc: 'Beautiful, interactive roadmaps that update as your product evolves' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-6 h-6 rounded-full bg-gold-warm/15 border border-gold-warm/25 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-gold-warm/25 transition-colors duration-300">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-gold-warm">
                      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{item.label}</div>
                    <div className="text-sm text-text-dim mt-0.5">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Floating UI mockup */}
          <motion.div
            style={{ scale, willChange: 'transform' }}
            className="relative h-[500px] lg:h-[600px]"
          >
            {/* Main panel */}
            <motion.div
              style={{ y: y1, rotate, translateZ: 0, willChange: 'transform' }}
              className="absolute top-0 right-0 w-[90%] glass-card glass-card-glow rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gold-warm/15 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-gold-warm">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-white">Product Dashboard</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/[0.1]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/[0.1]" />
                </div>
              </div>

              {/* Mock chart */}
              <div className="space-y-4">
                <div className="flex items-end gap-2 h-32">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-gold-700/40 to-gold-warm/60"
                      style={{ willChange: 'height' }}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-text-dim">
                  <span>Jan</span>
                  <span>Jun</span>
                  <span>Dec</span>
                </div>
              </div>

              {/* Mock stats row */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { label: 'Active users', val: '24.5K', change: '+12%' },
                  { label: 'Conversion', val: '8.2%', change: '+3.1%' },
                  { label: 'Revenue', val: '$142K', change: '+28%' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/[0.03] rounded-xl p-3 border border-white/[0.05]">
                    <div className="text-xs text-text-dim mb-1">{stat.label}</div>
                    <div className="text-sm font-semibold text-white">{stat.val}</div>
                    <div className="text-xs text-emerald-400 mt-0.5">{stat.change}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Floating side panel */}
            <motion.div
              style={{ y: y2, translateZ: 0, willChange: 'transform' }}
              className="absolute bottom-8 left-0 w-[55%] glass-card rounded-2xl p-5"
            >
              <div className="text-xs font-medium text-white mb-3">Recent Activity</div>
              <div className="space-y-3">
                {[
                  { action: 'Roadmap updated', time: '2m ago', icon: 'M' },
                  { action: 'New insight generated', time: '15m ago', icon: 'I' },
                  { action: 'Team sync completed', time: '1h ago', icon: 'T' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-white/[0.06] flex items-center justify-center text-[10px] font-bold text-white/50">
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-white truncate">{item.action}</div>
                      <div className="text-[10px] text-text-dim">{item.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Decorative glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-gold-warm/5 rounded-full blur-[100px] pointer-events-none" />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
