import { Hero } from './components/Hero';
import { OurStory } from './components/OurStory';
import { Products } from './components/Products';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CardamomTypes } from './components/CardamomTypes';
import { CardamomGradesPage } from './components/CardamomGradesPage';
import { Team } from './components/Team';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Navigation } from './components/Navigation';
import { ScrollToTop } from './components/ScrollToTop';
import { Toaster } from 'sonner';
import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';

// Reusable elegant gold gradient divider between sections for premium visual separation
function SectionSeparator() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="w-full flex items-center justify-center select-none pointer-events-none relative z-10">
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={isInView ? { width: '100%', opacity: 1 } : {}}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="h-[1px] w-full max-w-5xl bg-gradient-to-r from-transparent via-[#c9a96e]/30 to-transparent"
      />
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'cardamom-grades'>('home');

  useEffect(() => {
    const handleScroll = () => {
      // Show background when user scrolls down past the hero (e.g. 150px)
      setScrolled(window.scrollY > 150);
    };
    // Initialize scroll state on mount
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#cardamom-grades') {
        setCurrentView('cardamom-grades');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setCurrentView('home');
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a1a0d]">
      <Toaster position="top-center" richColors theme="dark" />
      <Navigation />
      <ScrollToTop />
      
      {currentView === 'cardamom-grades' ? (
        <>
          <CardamomGradesPage />
          <Footer />
        </>
      ) : (
        <>
          <div id="hero" className="relative z-10 bg-[#0a1a0d]">
            <Hero />
          </div>

          {/* Blended / Continuous Background Wrapper for the Entire Journey */}
          <div className="relative overflow-hidden bg-gradient-to-b from-[#0a1a0d] via-[#0f2415] to-[#0a1a0d]">
            {/* Premium 3D Abstract Wave Background Texture spanning all sections (Seamless Viewport Parallax) */}
            <div className={`fixed inset-0 z-0 select-none pointer-events-none transition-opacity duration-700 ${scrolled ? 'opacity-[0.14]' : 'opacity-0'}`}>
              <img
                src="/abstract_wave_bg.png"
                alt="Premium Abstract Wave Background"
                className="w-full h-screen object-cover scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a1a0d]/50" />
            </div>

            <OurStory />
            <SectionSeparator />
            <Products />
            <SectionSeparator />
            <WhyChooseUs />
            <SectionSeparator />
            <CardamomTypes />
            <SectionSeparator />
            <div id="team">
              <Team />
            </div>
            <SectionSeparator />
            <Gallery />
            <SectionSeparator />
            <Contact />
          </div>
          <Footer />
        </>
      )}
    </div>
  );
}