import { memo } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  delay?: number;
}

const GlowCard = memo(function GlowCard({ children, className, glowColor = 'rgba(245, 166, 35, 0.15)', delay = 0 }: GlowCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.3 } }}
      className={cn(
        'glass-card glass-card-glow rounded-2xl p-6 relative overflow-hidden group',
        className
      )}
      style={{ willChange: 'transform, opacity' }}
    >
      {/* Subtle glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${glowColor}, transparent 40%)`,
          willChange: 'opacity',
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
});

export default GlowCard;
