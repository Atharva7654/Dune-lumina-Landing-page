import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Container from './Container';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'About Us', href: '#about' },
  { label: 'Benefits', href: '#benefits' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
        scrolled
          ? 'bg-black/60 backdrop-blur-xl border-b border-white/[0.02]'
          : 'bg-transparent'
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            {/* Half-black / half-white yin-yang style circle */}
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Right half — white */}
              <path
                d="M13 1a12 12 0 0 1 0 24V1z"
                fill="white"
              />
              {/* Left half — dark (near black) */}
              <path
                d="M13 1a12 12 0 0 0 0 24V1z"
                fill="#1a1a1a"
              />
              {/* Full circle border */}
              <circle cx="13" cy="13" r="12" stroke="white" strokeOpacity="0.15" strokeWidth="0.5" />
            </svg>
            <span className="text-sm font-semibold tracking-tight text-white">Dune</span>
          </a>

          {/* Center Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative px-4 py-2 text-sm text-white/60 hover:text-white transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#"
              className="px-4 py-2 text-sm text-white/60 hover:text-white transition-colors duration-300"
            >
              Sign Up
            </a>
            <a
              href="#"
              className="px-5 py-2 text-sm font-medium text-black bg-white rounded-full hover:bg-white/90 transition-colors duration-300"
            >
              Log In
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/90 backdrop-blur-xl border-b border-white/[0.06] overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-sm text-white/60 hover:text-white hover:bg-white/[0.04] rounded-xl transition-[color,background-color] duration-200"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                <a
                  href="#"
                  className="block px-4 py-3 text-sm text-center text-white/60 hover:text-white rounded-xl hover:bg-white/[0.04] transition-[color,background-color]"
                >
                  Sign Up
                </a>
                <a
                  href="#"
                  className="block px-4 py-3 text-sm text-center font-medium text-black bg-white rounded-full"
                >
                  Log In
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
