import { motion, AnimatePresence } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Eye } from 'lucide-react';

// Static image imports
import img1 from '../../assets/Gallery/IMG_3719.webp';
import img2 from '../../assets/Gallery/IMG_3751.webp';
import img3 from '../../assets/Gallery/IMG_3758.webp';
import img4 from '../../assets/Gallery/IMG_3764.webp';
import img5 from '../../assets/Gallery/IMG_3766.webp';
import img6 from '../../assets/Gallery/IMG_3767.webp';
import img7 from '../../assets/Gallery/IMG_3768.webp';
import img8 from '../../assets/Gallery/IMG_3779.webp';
import img9 from '../../assets/Gallery/IMG_3781.webp';
import img10 from '../../assets/Gallery/IMG_3782.webp';
import img11 from '../../assets/Gallery/IMG_3790.webp';
import img12 from '../../assets/Gallery/IMG_3844.webp';
import img13 from '../../assets/Gallery/IMG_3846.webp';
import img14 from '../../assets/Gallery/IMG_3849.webp';

// Image catalog
const galleryImages = [
  { id: 1, src: img1 },
  { id: 2, src: img2 },
  { id: 3, src: img3 },
  { id: 4, src: img4 },
  { id: 5, src: img5 },
  { id: 6, src: img6 },
  { id: 7, src: img7 },
  { id: 8, src: img8 },
  { id: 9, src: img9 },
  { id: 10, src: img10 },
  { id: 11, src: img11 },
  { id: 12, src: img12 },
  { id: 13, src: img13 },
  { id: 14, src: img14 },
];

// Split images into two rows for the double scrolling marquee
const row1Images = [
  galleryImages[0],
  galleryImages[2],
  galleryImages[4],
  galleryImages[6],
  galleryImages[8],
  galleryImages[10],
  galleryImages[12],
];

const row2Images = [
  galleryImages[1],
  galleryImages[3],
  galleryImages[5],
  galleryImages[7],
  galleryImages[9],
  galleryImages[11],
  galleryImages[13],
];

export function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const openLightbox = (id: number) => {
    // Find absolute index based on image ID
    const index = galleryImages.findIndex((img) => img.id === id);
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex((activeImageIndex + 1) % galleryImages.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex((activeImageIndex - 1 + galleryImages.length) % galleryImages.length);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeImageIndex === null) return;
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') closeLightbox();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImageIndex]);

  // Prevent scroll behind open lightbox
  useEffect(() => {
    if (activeImageIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeImageIndex]);

  return (
    <section id="gallery" ref={ref} className="py-28 bg-transparent relative overflow-hidden z-10">
      {/* CSS Stylesheet for Buttery Smooth GPU Hardware Accelerated Continuous Infinite Scrolling Marquee */}
      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          animation: marquee-left 32s linear infinite;
        }
        .animate-scroll-right {
          animation: marquee-right 32s linear infinite;
        }
        .marquee-track:hover .animate-scroll-left,
        .marquee-track:hover .animate-scroll-right {
          animation-play-state: paused;
        }
      `}</style>

      {/* Background ambient glows */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none select-none" />
      <div className="absolute bottom-1/3 right-0 w-[450px] h-[450px] bg-[#c9a96e]/5 rounded-full blur-[130px] pointer-events-none select-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 mb-16">
        {/* Section Heading */}
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.15em' }}
            animate={isInView ? { opacity: 1, letterSpacing: '0.3em' } : {}}
            transition={{ duration: 0.8 }}
            className="text-[#c9a96e] text-xs uppercase font-semibold mb-4 block"
          >
            Processing Facility
          </motion.span>
          <h2
            className="text-5xl md:text-6xl text-[#f0ede6] mb-6 overflow-hidden py-1"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <span className="block overflow-hidden h-fit py-1">
              <motion.span
                initial={{ y: '100%' }}
                animate={isInView ? { y: 0 } : {}}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="block"
              >
                Craftsmanship <span className="text-[#c9a96e] italic">&amp; Curation</span>
              </motion.span>
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-[#f0ede6]/40 max-w-xl mx-auto font-light"
          >
            A view inside our sorting halls and curing chambers, where our processing team sorts, cleans, and cures premium spices to international standards.
          </motion.p>
        </div>
      </div>

      {/* Double Row Horizontal Marquee Track Container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        className="w-full flex flex-col gap-6 relative marquee-track select-none"
      >
        
        {/* Row 1: Scrolling Left */}
        <div className="overflow-hidden flex w-full relative py-2">
          {/* Faders to blend sides elegantly */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a1a0d] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a1a0d] to-transparent z-10 pointer-events-none" />
          
          <div className="flex gap-6 w-max animate-scroll-left">
            {/* Array duplicated to loop seamlessly */}
            {[...row1Images, ...row1Images].map((img, index) => (
              <div
                key={`r1-${img.id}-${index}`}
                onClick={() => openLightbox(img.id)}
                className="relative w-64 h-48 rounded-xl overflow-hidden border border-white/5 bg-[#0f2415]/30 cursor-pointer shadow-lg hover:border-[#c9a96e]/30 group transition-all duration-300 flex-shrink-0"
              >
                <img
                  src={img.src}
                  alt="Spice processing facility"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                
                {/* Minimalist Gold Eye Button Overlay (No Text Captions) */}
                <div className="absolute inset-0 bg-[#0a1a0d]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-11 h-11 bg-[#0a1a0d]/80 backdrop-blur-md rounded-full flex items-center justify-center border border-white/15 scale-90 group-hover:scale-100 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.4)]">
                    <Eye className="w-5 h-5 text-[#c9a96e]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Scrolling Right */}
        <div className="overflow-hidden flex w-full relative py-2">
          {/* Faders to blend sides elegantly */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a1a0d] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a1a0d] to-transparent z-10 pointer-events-none" />

          <div className="flex gap-6 w-max animate-scroll-right">
            {/* Array duplicated to loop seamlessly */}
            {[...row2Images, ...row2Images].map((img, index) => (
              <div
                key={`r2-${img.id}-${index}`}
                onClick={() => openLightbox(img.id)}
                className="relative w-64 h-48 rounded-xl overflow-hidden border border-white/5 bg-[#0f2415]/30 cursor-pointer shadow-lg hover:border-[#c9a96e]/30 group transition-all duration-300 flex-shrink-0"
              >
                <img
                  src={img.src}
                  alt="Spice processing facility"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Minimalist Gold Eye Button Overlay (No Text Captions) */}
                <div className="absolute inset-0 bg-[#0a1a0d]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-11 h-11 bg-[#0a1a0d]/80 backdrop-blur-md rounded-full flex items-center justify-center border border-white/15 scale-90 group-hover:scale-100 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.4)]">
                    <Eye className="w-5 h-5 text-[#c9a96e]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </motion.div>

      {/* Lightbox / Slideshow Modal */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0a1a0d]/98 backdrop-blur-md p-6 select-none"
            onClick={closeLightbox}
          >
            {/* Top Bar Controls */}
            <div className="flex items-center justify-between w-full max-w-7xl mx-auto z-10 pt-4">
              {/* Logo / Context */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-[#c9a96e]/30 shadow-lg bg-black flex items-center justify-center">
                  <img src="/logo.jpg" alt="Green Valley Spices Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#f0ede6] tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
                    Green Valley Spices
                  </div>
                  <div className="text-[9px] text-[#c9a96e] font-semibold tracking-wider uppercase">
                    Facility tour
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="w-11 h-11 bg-white/5 border border-white/10 hover:border-[#c9a96e]/30 rounded-full flex items-center justify-center cursor-pointer transition-all hover:bg-white/10"
              >
                <X className="w-5 h-5 text-[#f0ede6]" />
              </button>
            </div>

            {/* Middle Container (Arrow + Image + Arrow) */}
            <div className="flex items-center justify-between w-full max-w-7xl mx-auto flex-grow gap-4 relative">
              {/* Left Arrow Button */}
              <button
                onClick={prevImage}
                className="w-12 h-12 md:w-14 md:h-14 bg-white/5 border border-white/10 hover:border-[#c9a96e]/30 rounded-full flex items-center justify-center cursor-pointer transition-all hover:bg-white/10 z-10"
              >
                <ChevronLeft className="w-6 h-6 text-[#f0ede6]" />
              </button>

              {/* Center Image Container - Set to strict horizontal shape so portrait images are viewed in same way */}
              <div className="relative flex items-center justify-center w-full max-h-[75vh]" onClick={(e) => e.stopPropagation()}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImageIndex}
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex items-center justify-center max-w-full max-h-full"
                  >
                    {/* Fixed aspect-[4/3] and object-cover forces ALL images to display in horizontal format uniformly */}
                    <img
                      src={galleryImages[activeImageIndex].src}
                      alt="Facility detail view"
                      className="w-full max-w-[85vw] md:max-w-4xl aspect-[4/3] object-cover rounded-2xl border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.6)]"
                    />

                    {/* Ambient light glow behind image */}
                    <div className="absolute inset-0 bg-[#c9a96e]/5 rounded-2xl blur-3xl -z-10 opacity-70 pointer-events-none" />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Arrow Button */}
              <button
                onClick={nextImage}
                className="w-12 h-12 md:w-14 md:h-14 bg-white/5 border border-white/10 hover:border-[#c9a96e]/30 rounded-full flex items-center justify-center cursor-pointer transition-all hover:bg-white/10 z-10"
              >
                <ChevronRight className="w-6 h-6 text-[#f0ede6]" />
              </button>
            </div>

            {/* Bottom Bar Indicator - Shows index counter only, no text captions */}
            <div className="w-full max-w-3xl mx-auto text-center z-10 pb-6" onClick={(e) => e.stopPropagation()}>
              <span className="text-[#c9a96e] text-xs font-bold tracking-widest uppercase block">
                Batch View • {activeImageIndex + 1} of {galleryImages.length}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
