import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '../components/Container';

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-end overflow-hidden bg-black"
    >
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60"
        style={{ willChange: 'opacity' }}
      >
        <source src="/hero video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Top gradient overlay to dim video under navbar */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black via-black/50 to-transparent z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 w-full">
        <Container className="pt-32 pb-12">
          {/* Main heading area */}
          <div className="max-w-[1600px]">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.1]"
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.38) 20%, rgba(255,255,255,0.60) 55%, rgba(255,255,255,0.95) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                display: 'block',
                whiteSpace: 'pre-line',
              }}
            >{`A Handy Tool For\nPlanning And Creating\nAwesome Products!`}</motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 text-base text-white/50 max-w-2xl leading-relaxed"
            >
              Check out this cool system for today&apos;s software development! It makes handling issues, projects, and product roadmaps a breeze.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <a
                href="#"
                className="inline-flex items-center px-7 py-3 text-sm font-medium text-black bg-white rounded-full hover:bg-white/90 transition-[background-color,shadow] duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
              >
                Get Started
              </a>
              <a
                href="#"
                className="group inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-300"
              >
                Customer requests
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </a>
            </motion.div>
          </div>

          {/* Bottom elements */}
          <div className="mt-24 lg:mt-32 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
            {/* Bottom left: Avatars + text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex items-start gap-4"
            >
              <div className="flex -space-x-2.5">
                {[
                  'bg-gradient-to-br from-amber-200 to-orange-300',
                  'bg-gradient-to-br from-sky-200 to-blue-300',
                  'bg-gradient-to-br from-rose-200 to-pink-300',
                  'bg-gradient-to-br from-emerald-200 to-teal-300',
                ].map((gradient, i) => (
                  <div
                    key={i}
                    className={`w-9 h-9 rounded-full ${gradient} border-2 border-black flex items-center justify-center text-[10px] font-bold text-black/60`}
                  >
                    {['JD', 'SK', 'AL', 'MR'][i]}
                  </div>
                ))}
              </div>
              <div className="max-w-[220px]">
                <p className="text-xs text-white/40 leading-relaxed">
                  Loved by over 100 businesses and customers around the globe, we&apos;ve built a solid reputation!
                </p>
              </div>
            </motion.div>

            {/* Bottom right: Two glass cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex gap-4"
            >
              {/* Left card - Crafted To Perfection */}
              <div className="glass-card glass-card-glow rounded-2xl p-5 w-[220px] relative overflow-hidden">
                {/* Small top element */}
                <div className="flex items-center justify-center mb-6">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08]">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-gold-warm/70">
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <span className="text-[10px] text-white/50">Create New</span>
                  </div>
                </div>
                {/* Warm glow at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gold-warm/10 to-transparent pointer-events-none" />
                <div className="relative z-10">
                  <p className="text-sm font-medium text-white/80">Crafted To Perfection</p>
                </div>
              </div>

              {/* Right card - Designed To Be Fast */}
              <div className="glass-card glass-card-glow rounded-2xl p-5 w-[220px] relative overflow-hidden">
                {/* UI mockup lines */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400/60" />
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-400/60" />
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400/60" />
                  </div>
                  <div className="h-2 bg-white/[0.08] rounded-full w-full" />
                  <div className="h-2 bg-white/[0.06] rounded-full w-3/4" />
                  <div className="h-2 bg-white/[0.05] rounded-full w-1/2" />
                </div>
                {/* Warm glow at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gold-warm/10 to-transparent pointer-events-none" />
                <div className="relative z-10">
                  <p className="text-sm font-medium text-white/80">Designed To Be Fast</p>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </div>
    </section>
  );
}
