import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

// Static image imports from assets/Category
import type1 from '../../assets/Category/type 1.webp';
import type2 from '../../assets/Category/type 2.webp';
import type3 from '../../assets/Category/type3.webp';

const images = [type1, type2, type3];

export function CardamomTypes() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="cardamom-types" ref={ref} className="py-24 bg-transparent relative overflow-hidden z-10">
      {/* Premium ambient glows to elevate contrast and visibility */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none select-none" />
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-[#c9a96e]/10 rounded-full blur-[120px] pointer-events-none select-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none select-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.15em' }}
            animate={isInView ? { opacity: 1, letterSpacing: '0.3em' } : {}}
            transition={{ duration: 0.8 }}
            className="text-[#c9a96e] text-xs uppercase font-semibold mb-4 block"
          >
            Selection Grades
          </motion.span>
          
          <h2
            className="text-5xl md:text-6xl text-[#f0ede6] font-medium"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <span className="block overflow-hidden h-fit py-1">
              <motion.span
                initial={{ y: '30px', opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Signs of Premium <span className="text-[#c9a96e] italic">Cardamom</span>
              </motion.span>
            </span>
          </h2>
          
          {/* Subtle line divider for rich premium contrast */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={isInView ? { width: '80px', opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent mx-auto mt-6"
          />
        </div>

        {/* 3-Card Minimalist Visual Grid (Responsive Auto-Fitting Natural Aspect Ratio) */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.18 }}
            >
              {/* Card Container - Removed strict aspect ratio to allow dynamic auto-sizing based on natural height */}
              <motion.div
                whileHover={{
                  y: -12,
                  scale: 1.01,
                  borderColor: 'rgba(201, 169, 110, 0.6)',
                  boxShadow: '0 30px 60px rgba(0, 0, 0, 0.6), 0 0 35px rgba(201, 169, 110, 0.25)',
                }}
                transition={{ type: 'spring', stiffness: 180, damping: 15 }}
                className="relative rounded-3xl overflow-hidden border border-[#c9a96e]/20 bg-[#0f2415]/40 shadow-[0_20px_45px_rgba(0,0,0,0.55)] cursor-default transition-all duration-300 group"
              >
                {/* Visual Image - Using h-auto and object-contain to render the FULL uncropped image */}
                <img
                  src={img}
                  alt={`Premium Cardamom Selection Grade ${index + 1}`}
                  className="w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />

                {/* Subtle visual gradient highlights */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a0d]/10 via-transparent to-transparent pointer-events-none" />
                
                {/* Double glow layer inside frame border */}
                <div className="absolute inset-0 border border-[#c9a96e]/10 rounded-3xl pointer-events-none transition-all duration-300 group-hover:border-[#c9a96e]/40" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
