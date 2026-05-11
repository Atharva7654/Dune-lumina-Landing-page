import { motion } from 'framer-motion';
import Container from '../components/Container';
import GlowCard from '../components/GlowCard';

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Intelligent Roadmapping',
    description: 'AI analyzes your goals and market data to generate optimal product roadmaps that align with business objectives and user needs.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
    title: 'Predictive Insights',
    description: 'Anticipate market shifts and user behavior with machine learning models trained on millions of product launches and user interactions.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: 'Team Alignment',
    description: 'Keep every stakeholder on the same page with real-time collaboration, shared workspaces, and AI-suggested action items.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Rapid Prototyping',
    description: 'Generate interactive prototypes from natural language descriptions. Test concepts in hours, not weeks, with AI-powered design suggestions.',
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-32 bg-black">
      {/* Subtle section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-7xl mx-auto mb-20"
        >
          <span className="inline-block text-xs font-medium tracking-widest uppercase text-gold-warm/70 mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Everything you need to{' '}
            <span className="text-gold-warm">ship faster</span>
          </h2>
          <p className="mt-5 text-text-muted text-lg leading-relaxed">
            A complete toolkit powered by advanced AI to transform how you plan, build, and launch products.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <GlowCard key={feature.title} delay={i * 0.1}>
              <div className="w-11 h-11 rounded-xl bg-gold-warm/10 border border-gold-warm/20 flex items-center justify-center text-gold-warm mb-5">
                {feature.icon}
              </div>
              <h3 className="text-base font-semibold text-white mb-2.5">{feature.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{feature.description}</p>
            </GlowCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
