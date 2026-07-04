import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import pltImg from '../../assets/plt.jpg';


export function OurStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  const timeline = [
    { year: '2000', event: 'Established Green Valley Spices' },
    { year: '2009', event: 'Started grading and manual sorting and started sourcing across Idukki' },
    { year: '2019', event: 'Started AI sorting with new technology' },
    { year: '2026', event: 'Branded online' },
  ];

  return (
    <section id="story" ref={ref} className="py-28 bg-transparent relative overflow-hidden z-10">


      {/* Ambient glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none select-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#c9a96e]/5 rounded-full blur-[120px] pointer-events-none select-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading with slide-up mask */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={isInView ? { opacity: 1, letterSpacing: '0.3em' } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-[#c9a96e] text-xs uppercase font-semibold mb-4 block"
          >
            Our Heritage
          </motion.span>
          <h2
            className="text-5xl md:text-6xl text-[#f0ede6] leading-tight overflow-hidden py-1"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <span className="block overflow-hidden h-fit py-1">
              <motion.span
                initial={{ y: '100%' }}
                animate={isInView ? { y: 0 } : {}}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                className="block"
              >
                Rooted in Tradition,
              </motion.span>
            </span>
            <span className="block overflow-hidden h-fit py-1">
              <motion.span
                initial={{ y: '100%' }}
                animate={isInView ? { y: 0 } : {}}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="block text-[#c9a96e] italic font-light"
              >
                Growing Globally
              </motion.span>
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-28">
          {/* Image Side with Shutter Clip-Path Wipe */}
          <div className="relative">
            <motion.div
              initial={{ clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)', scale: 1.1 }}
              animate={
                isInView
                  ? { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', scale: 1 }
                  : {}
              }
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
              className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40 relative z-10"
            >
              <img
                src={pltImg}
                alt="Kerala Spice Plantation"
                className="w-full h-[520px] object-cover hover:scale-105 transition-transform duration-[1.5s] ease-out"
              />
              {/* Luxury gradient overlay on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a0d]/75 via-transparent to-[#0a1a0d]/25 rounded-3xl" />
            </motion.div>

            {/* Glowing Accent Border beneath photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="absolute -bottom-4 -right-4 w-full h-full border border-[#c9a96e]/20 rounded-3xl -z-10"
            />
          </div>

          {/* Content Side with Paragraph Cascade */}
          <div className="space-y-8">
            {[
              "For over five decades, our family at Green Valley Spices has been cultivating the finest spices in the verdant hills of Kerala, India's spice garden. What began as a small plantation has blossomed into a legacy of excellence, tradition, and quality.",
              'Each generation has passed down the sacred knowledge of traditional harvesting methods, combined with modern sustainable farming practices. Our cardamom and black pepper are handpicked at peak ripeness, ensuring maximum flavor and aroma.',
              "Today, we source and curate export-quality premium spices directly from the finest local farmers in Idukki, bringing you the natural richness of Kerala's fertile soil. Every package represents a story of handpicked quality, dedication, and absolute purity.",
            ].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.15, ease: 'easeOut' }}
                className="text-lg text-[#f0ede6]/70 leading-relaxed font-light"
              >
                {text}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ type: 'spring', stiffness: 100, damping: 12, delay: 0.85 }}
              className="pt-4"
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#c9a96e]/10 border border-[#c9a96e]/20 rounded-full hover:bg-[#c9a96e]/15 hover:border-[#c9a96e]/35 transition-all duration-300">
                <span className="text-2xl">🌿</span>
                <span className="text-[#c9a96e] font-medium text-sm tracking-wide">100% Organic & Sustainable</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Timeline Journey */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-3xl text-[#f0ede6] text-center mb-16"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Our Journey
          </motion.h3>

          <div className="relative grid md:grid-cols-4 gap-6">
            {/* Draw horizontal connector bar on desktop */}
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e]/20 to-transparent hidden md:block -translate-y-8 select-none pointer-events-none" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30, rotateX: -10 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.8 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <motion.div
                  whileHover={{
                    y: -10,
                    rotateY: index % 2 === 0 ? 5 : -5,
                    boxShadow: '0 25px 50px rgba(0,0,0,0.55), 0 0 25px rgba(201,169,110,0.18)',
                    borderColor: 'rgba(201,169,110,0.3)',
                  }}
                  transition={{ type: 'spring', stiffness: 180, damping: 15 }}
                  className="glass-card glass-card-hover p-6 h-full border border-white/10 relative transition-colors duration-300"
                >
                  {/* Glowing gold connector point */}
                  <div className="w-3 h-3 rounded-full bg-[#c9a96e] absolute -top-1.5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_10px_#c9a96e] hidden md:block" />

                  <div
                    className="text-4xl text-[#c9a96e] mb-3 group-hover:scale-105 origin-left transition-transform duration-300"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {item.year}
                  </div>
                  <p className="text-[#f0ede6]/55 text-sm leading-relaxed font-light">{item.event}</p>

                  {/* Top accent border that slides in on hover */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e]/40 to-transparent transition-opacity duration-300" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
