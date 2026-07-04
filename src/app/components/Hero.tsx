import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, Leaf, Phone } from 'lucide-react';
import backgroundImage from '../../assets/background.png';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Premium parallax mapping for content scroll fade
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const yTranslate = useTransform(scrollY, [0, 600], [0, 100]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  // Generate 15 premium floating gold particles with different characteristics
  const goldParticles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 5 + 3, // 3px to 8px
    left: `${Math.random() * 90 + 5}%`, // 5% to 95%
    top: `${Math.random() * 80 + 10}%`,
    duration: Math.random() * 8 + 6, // 6s to 14s
    delay: Math.random() * 4,
    xDrift: Math.random() * 40 - 20, // -20px to 20px
    yDrift: -120 - Math.random() * 100, // float upwards
  }));

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-start overflow-hidden bg-[#0a1a0d]">

      {/* Background System - Full-bleed premium background.png cover */}
      <div className="absolute inset-0 select-none pointer-events-none overflow-hidden z-0">
        <motion.img
          src={backgroundImage}
          alt="Green Valley Spices Background"
          className="w-full h-full object-cover object-center"
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
        />
        {/* Subtle top/bottom dark transitions for optimal readability and continuous layout styling */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0a1a0d] to-transparent z-10" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0a1a0d]/60 to-transparent z-10" />
      </div>

      {/* Floating Gold Dust Particles */}
      <div className="absolute inset-0 z-1 select-none pointer-events-none overflow-hidden">
        {goldParticles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-gradient-to-tr from-[#ecd09f] to-[#c9a96e]"
            style={{
              width: particle.size,
              height: particle.size,
              left: particle.left,
              top: particle.top,
              boxShadow: '0 0 10px rgba(201, 169, 110, 0.4)',
              opacity: 0,
            }}
            animate={{
              y: [0, particle.yDrift],
              x: [0, particle.xDrift, 0],
              opacity: [0, 0.65, 0],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Main Hero Content Layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pt-12 flex items-center h-full">
        <motion.div
          style={{ opacity, y: yTranslate }}
          className="w-full lg:w-[50%] flex flex-col justify-center text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {/* Tagline Container */}
          <div className="mb-6 flex flex-col items-start select-none">
            {/* Elegant horizontal ornament line with centered leaf */}
            <div className="flex items-center gap-3 w-64 mb-3">
              <div className="h-[1px] bg-gradient-to-r from-transparent to-[#c9a96e]/60 flex-1" />
              <Leaf className="w-4 h-4 text-[#c9a96e] fill-[#c9a96e]/10 rotate-45" />
              <div className="h-[1px] bg-gradient-to-l from-transparent to-[#c9a96e]/60 flex-1" />
            </div>
            <span className="text-[#c9a96e] text-xs md:text-sm tracking-[0.28em] uppercase font-semibold">
              From the Hills of Idukki, Kerala
            </span>
          </div>

          {/* Heading with Premium Typography */}
          <h1
            className="text-6xl md:text-7xl lg:text-[76px] xl:text-[92px] text-left leading-[1.05] tracking-tight my-4"
            style={{ fontFamily: "'Playfair Display', 'Cormorant Garamond', serif", fontWeight: 500 }}
          >
            <span className="block text-[#f0ede6] drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">Green Valley</span>
            <span className="block text-[#c9a96e] mt-2 relative inline-block drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
              Spices
            </span>
          </h1>

          {/* Luxury Gold Leaf Divider Line */}
          <div className="flex items-center gap-4 my-6 select-none max-w-md">
            <div className="h-[1px] bg-gradient-to-r from-transparent via-[#c9a96e]/20 to-[#c9a96e]/60 flex-1" />
            <span className="text-[#c9a96e] opacity-90">
              <Leaf className="w-5 h-5 fill-[#c9a96e]/10 rotate-45" />
            </span>
            <div className="h-[1px] bg-gradient-to-r from-[#c9a96e]/60 via-[#c9a96e]/20 to-transparent flex-1" />
          </div>

          {/* Description Subtitle */}
          <p className="text-base md:text-lg text-[#f0ede6]/85 mb-10 max-w-lg leading-relaxed font-light drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
            Premium export-quality green cardamom and black pepper, handpicked from the finest plantations of Idukki.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-row gap-5 items-center flex-wrap">
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('products')}
              className="group px-8 py-4 bg-gradient-to-r from-[#ecd09f] via-[#d7b77b] to-[#c9a96e] text-[#0a1a0d] rounded-full font-bold text-sm tracking-wider flex items-center gap-2.5 shadow-lg shadow-[#c9a96e]/20 hover:shadow-[0_0_25px_rgba(201,169,110,0.45)] hover:from-white hover:to-white transition-all duration-500 cursor-pointer"
            >
              <Leaf className="w-4 h-4 fill-current rotate-45" />
              Explore Products
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('contact')}
              className="group px-8 py-4 border border-[#c9a96e]/40 hover:border-[#c9a96e] text-[#f0ede6] hover:text-white font-semibold text-sm tracking-wider rounded-full bg-black/25 hover:bg-[#c9a96e]/10 backdrop-blur-md transition-all duration-500 cursor-pointer flex items-center gap-2.5 hover:shadow-[0_0_20px_rgba(201,169,110,0.15)]"
            >
              <Phone className="w-4 h-4 text-[#c9a96e] group-hover:scale-110 transition-transform duration-300" />
              Get in Touch
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Elegant fluid bottom golden vector waves (pure SVG) */}
      <div className="absolute bottom-0 left-0 right-0 h-48 select-none pointer-events-none z-1 overflow-hidden opacity-40">
        <svg className="absolute bottom-0 left-0 w-full h-full" viewBox="0 0 1440 200" fill="none" preserveAspectRatio="none">
          <path
            d="M0,120 C360,180 720,60 1080,150 C1260,195 1380,140 1440,110 L1440,200 L0,200 Z"
            fill="url(#gold-gradient-bottom)"
            className="opacity-15"
          />
          <path
            d="M0,140 Q360,90 720,160 T1440,120"
            stroke="url(#gold-stroke-1)"
            strokeWidth="2"
            className="opacity-20"
          />
          <path
            d="M0,110 Q400,170 800,100 T1440,150"
            stroke="url(#gold-stroke-2)"
            strokeWidth="1.5"
            className="opacity-15"
          />
          <defs>
            <linearGradient id="gold-gradient-bottom" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0a1a0d" />
              <stop offset="50%" stopColor="#c9a96e" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#ecd09f" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="gold-stroke-1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#c9a96e" stopOpacity="0" />
              <stop offset="25%" stopColor="#ecd09f" stopOpacity="0.5" />
              <stop offset="75%" stopColor="#c9a96e" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#ecd09f" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="gold-stroke-2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ecd09f" stopOpacity="0" />
              <stop offset="40%" stopColor="#c9a96e" stopOpacity="0.3" />
              <stop offset="80%" stopColor="#ecd09f" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#c9a96e" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

    </section>
  );
}
