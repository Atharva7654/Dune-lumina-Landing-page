import { motion } from 'framer-motion';
import Container from '../components/Container';

const benefits = [
  {
    number: '01',
    title: 'Speed',
    description: 'Reduce planning cycles from weeks to days. Our AI processes market data, user feedback, and competitive analysis in minutes.',
  },
  {
    number: '02',
    title: 'Clarity',
    description: 'Cut through the noise with AI-synthesized insights. Every recommendation is backed by data, not guesswork.',
  },
  {
    number: '03',
    title: 'Workflow',
    description: 'Seamlessly integrate with your existing tools. Jira, Linear, Notion, Slack — everything connects automatically.',
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="relative py-32 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <Container>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative">
              {/* Main visual card */}
              <div className="glass-card glass-card-glow rounded-2xl p-8 relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-gold-warm/60" />
                    <span className="text-sm font-medium text-white">Workflow Automation</span>
                  </div>
                  <span className="text-xs text-text-dim">Active</span>
                </div>

                {/* Animated workflow steps */}
                <div className="space-y-4">
                  {[
                    { step: 'Data Collection', status: 'complete', time: '0.3s' },
                    { step: 'AI Analysis', status: 'complete', time: '1.2s' },
                    { step: 'Insight Generation', status: 'active', time: '0.8s' },
                    { step: 'Recommendation', status: 'pending', time: '--' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                      className="flex items-center gap-4"
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        item.status === 'complete'
                          ? 'bg-emerald-500/15 border border-emerald-500/25'
                          : item.status === 'active'
                          ? 'bg-gold-warm/15 border border-gold-warm/25'
                          : 'bg-white/[0.04] border border-white/[0.06]'
                      }`}>
                        {item.status === 'complete' ? (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-emerald-400">
                            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        ) : item.status === 'active' ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                            style={{ willChange: 'transform' }}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-gold-warm">
                              <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m12.72 12.72l2.83 2.83M2 12h4m12 0h2M4.93 19.78l2.83-2.83M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                          </motion.div>
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-white/20" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-white">{item.step}</div>
                      </div>
                      <div className="text-xs text-text-dim w-12 text-right">{item.time}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Progress bar */}
                <div className="mt-6 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '75%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full bg-gradient-to-r from-gold-700 to-gold-warm rounded-full"
                    style={{ willChange: 'width' }}
                  />
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gold-warm/5 rounded-full blur-2xl" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gold-warm/5 rounded-full blur-3xl" />
            </div>
          </motion.div>

          {/* Right: Text */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-block text-xs font-medium tracking-widest uppercase text-gold-warm/70 mb-4">
                Benefits
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                Built for teams that{' '}
                <span className="text-gold-warm">move fast</span>
              </h2>
            </motion.div>

            <div className="mt-12 space-y-10">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={benefit.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="group"
                >
                  <div className="flex items-start gap-5">
                    <span className="text-xs font-mono text-gold-warm/50 mt-1">{benefit.number}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-gold-warm transition-colors duration-300">
                        {benefit.title}
                      </h3>
                      <p className="text-text-muted leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
