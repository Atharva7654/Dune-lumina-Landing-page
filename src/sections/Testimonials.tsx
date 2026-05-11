import { motion } from 'framer-motion';
import Container from '../components/Container';
import GlowCard from '../components/GlowCard';

const testimonials = [
  {
    quote: "Lumina transformed how we approach product planning. What used to take our team two weeks now happens in two days. The AI insights are genuinely game-changing.",
    author: 'Sarah Chen',
    role: 'VP of Product',
    company: 'Notion Labs',
    initials: 'SC',
    gradient: 'from-amber-300 to-orange-400',
  },
  {
    quote: "The predictive analytics alone saved us from launching a feature that would have tanked our conversion rates. It's like having a crystal ball for product decisions.",
    author: 'Marcus Rivera',
    role: 'Head of Growth',
    company: 'Linear',
    initials: 'MR',
    gradient: 'from-sky-300 to-blue-400',
  },
  {
    quote: "We onboarded our entire product org in a week. The interface is so intuitive that even our non-technical stakeholders can contribute meaningfully to roadmaps.",
    author: 'Aisha Patel',
    role: 'Product Lead',
    company: 'Figma',
    initials: 'AP',
    gradient: 'from-rose-300 to-pink-400',
  },
];

const logos = [
  { name: 'Stripe', width: 64 },
  { name: 'Linear', width: 72 },
  { name: 'Notion', width: 76 },
  { name: 'Figma', width: 56 },
  { name: 'Vercel', width: 72 },
  { name: 'Raycast', width: 80 },
];

export default function Testimonials() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="inline-block text-xs font-medium tracking-widest uppercase text-gold-warm/70 mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Loved by product teams{' '}
            <span className="text-gold-warm">worldwide</span>
          </h2>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-20">
          {testimonials.map((t, i) => (
            <GlowCard key={t.author} delay={i * 0.1}>
              <div className="mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-gold-warm/40">
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-sm text-text-muted leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-xs font-bold text-black/70`}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{t.author}</div>
                  <div className="text-xs text-text-dim">{t.role} · {t.company}</div>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>

        {/* Logo bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <div className="text-center mb-8">
            <span className="text-xs text-text-dim tracking-widest uppercase">Trusted by leading teams</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {logos.map((logo) => (
              <motion.div
                key={logo.name}
                whileHover={{ opacity: 1 }}
                className="text-white/20 hover:text-white/50 transition-colors duration-300"
              >
                <span className="text-sm font-semibold tracking-tight">{logo.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
