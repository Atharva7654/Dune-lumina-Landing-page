import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '../components/Container';

export default function CTA() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-warm/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-gold-warm/8 rounded-full blur-[80px]" />
      </div>

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 text-center max-w-[1400px] mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-warm/10 border border-gold-warm/20 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-gold-warm animate-pulse" />
            <span className="text-xs font-medium text-gold-warm">Start your free trial today</span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            Ready to build{' '}
            <span className="text-gold-warm">something amazing</span>?
          </h2>

          <p className="mt-6 text-lg text-text-muted max-w-xl mx-auto leading-relaxed">
            Join thousands of product teams who have transformed their workflow with AI-powered planning and insights.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#"
              className="glow-button inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-black bg-white rounded-full hover:scale-[1.03] active:scale-[0.98] transition-transform duration-200"
            >
              Get Started Free
              <ArrowRight size={16} />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium text-white border border-white/[0.12] rounded-full hover:bg-white/[0.04] hover:border-white/[0.2] transition-all duration-300"
            >
              Talk to Sales
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 text-xs text-text-dim"
          >
            No credit card required · 14-day free trial · Cancel anytime
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
}
