import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Features from './sections/Features';
import ProductPreview from './sections/ProductPreview';
import Benefits from './sections/Benefits';
import Testimonials from './sections/Testimonials';
import CTA from './sections/CTA';
import Footer from './sections/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />
        <Features />
        <ProductPreview />
        <Benefits />
        <Testimonials />
        <CTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
