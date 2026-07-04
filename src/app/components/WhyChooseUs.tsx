import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, Leaf, HandHeart, Globe, Sprout, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Export Quality Standards',
    description: 'ISO 22000 certified with FSSAI and USDA organic certifications for international markets',
  },
  {
    icon: Sparkles,
    title: 'Premium Processing',
    description: 'Hygienically cleaned, graded, and processed to preserve natural aroma and freshness.',
  },
  {
    icon: HandHeart,
    title: 'Handpicked Selection',
    description: 'Every spice is carefully hand-selected and sorted by experienced farmers for premium quality',
  },
  {
    icon: Globe,
    title: 'Direct Sourcing',
    description: 'We handpick our spices directly from independent local farmers in Idukki, ensuring fair trade and peak quality.',
  },
  {
    icon: Sprout,
    title: 'Sustainable Sourcing',
    description: 'Eco-friendly practices that protect biodiversity and support local farming communities',
  },
];

export function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="pt-28 pb-16 relative z-10">
      {/* Ambient glows relative to this section */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#c9a96e]/5 rounded-full blur-[120px] pointer-events-none select-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none select-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header with mask */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.15em' }}
            animate={isInView ? { opacity: 1, letterSpacing: '0.3em' } : {}}
            transition={{ duration: 0.8 }}
            className="text-[#c9a96e] text-xs uppercase font-semibold mb-4 block"
          >
            Excellence in Every Detail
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
                Why Choose <span className="text-[#c9a96e] italic">Us</span>
              </motion.span>
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-[#f0ede6]/40 max-w-xl mx-auto font-light"
          >
            Committed to delivering the finest spices with uncompromising quality and sustainability
          </motion.p>
        </div>

        {/* 3D Perspective Card Layout Grid */}
        <div style={{ perspective: '1200px' }} className="space-y-6">
          {/* Top row — 3 cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.slice(0, 3).map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 55, rotateX: 20 }}
                  animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                  transition={{ duration: 0.9, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="group"
                >
                  <motion.div
                    whileHover={{
                      y: -8,
                      borderColor: 'rgba(201, 169, 110, 0.35)',
                      boxShadow: '0 25px 50px rgba(0,0,0,0.55), 0 0 25px rgba(201,169,110,0.18)',
                    }}
                    transition={{ type: 'spring', stiffness: 180, damping: 15 }}
                    className="relative h-full glass-card p-8 rounded-[2rem_0.5rem_2rem_0.5rem] border border-white/10 hover:rounded-[0.5rem_2rem_0.5rem_2rem] transition-all duration-500 ease-in-out cursor-default"
                  >
                    <div className="mb-6">
                      <div className="w-14 h-14 bg-[#c9a96e]/10 border border-[#c9a96e]/15 rounded-2xl flex items-center justify-center group-hover:bg-[#c9a96e]/15 group-hover:border-[#c9a96e]/25 transition-all duration-300">
                        <Icon className="w-7 h-7 text-[#c9a96e]" />
                      </div>
                    </div>
                    <h3 className="text-xl text-[#f0ede6] mb-3 group-hover:text-[#c9a96e] transition-colors duration-300" style={{ fontFamily: 'var(--font-heading)' }}>
                      {feature.title}
                    </h3>
                    <p className="text-[#f0ede6]/40 leading-relaxed text-sm font-light">{feature.description}</p>
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom row — 2 cards centered */}
          <div className="grid md:grid-cols-2 gap-6 lg:w-2/3 lg:mx-auto">
            {features.slice(3).map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 55, rotateX: 20 }}
                  animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                  transition={{ duration: 0.9, delay: (index + 3) * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="group"
                >
                  <motion.div
                    whileHover={{
                      y: -8,
                      borderColor: 'rgba(201, 169, 110, 0.35)',
                      boxShadow: '0 25px 50px rgba(0,0,0,0.55), 0 0 25px rgba(201,169,110,0.18)',
                    }}
                    transition={{ type: 'spring', stiffness: 180, damping: 15 }}
                    className="relative h-full glass-card p-8 rounded-[2rem_0.5rem_2rem_0.5rem] border border-white/10 hover:rounded-[0.5rem_2rem_0.5rem_2rem] transition-all duration-500 ease-in-out cursor-default"
                  >
                    <div className="mb-6">
                      <div className="w-14 h-14 bg-[#c9a96e]/10 border border-[#c9a96e]/15 rounded-2xl flex items-center justify-center group-hover:bg-[#c9a96e]/15 group-hover:border-[#c9a96e]/25 transition-all duration-300">
                        <Icon className="w-7 h-7 text-[#c9a96e]" />
                      </div>
                    </div>
                    <h3 className="text-xl text-[#f0ede6] mb-3 group-hover:text-[#c9a96e] transition-colors duration-300" style={{ fontFamily: 'var(--font-heading)' }}>
                      {feature.title}
                    </h3>
                    <p className="text-[#f0ede6]/40 leading-relaxed text-sm font-light">{feature.description}</p>
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Stats Circles with Breathing Glows & Bounce Scales */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-28 flex flex-wrap justify-center items-center gap-10 md:gap-14"
        >
          {[
            { value: '25+', label: 'Years of Experience' },
            { value: '1000+', label: 'Farmers Partnered' },
            { value: '100%', label: 'Organic Certified' },
            { value: '100%', label: 'Handpicked Selection' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.75, rotate: -5 }}
              animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ type: 'spring', stiffness: 100, damping: 14, delay: 0.7 + index * 0.12 }}
              className="group cursor-default flex items-center justify-center rounded-full select-none relative"
              style={{
                width: '168px',
                height: '168px',
                background: 'radial-gradient(circle at 38% 32%, rgba(255,255,255,0.06) 0%, rgba(9,20,12,0.96) 65%)',
                border: '1px solid rgba(201,169,110,0.22)',
                boxShadow: '0 0 0 6px rgba(201,169,110,0.04), 0 12px 40px rgba(0,0,0,0.45)',
              }}
              whileHover={{
                boxShadow: '0 0 0 10px rgba(201,169,110,0.08), 0 16px 48px rgba(0,0,0,0.5)',
                borderColor: 'rgba(201,169,110,0.48)',
                scale: 1.04,
              }}
            >
              {/* Breathe Pulse Rings */}
              <motion.div
                className="absolute inset-0 rounded-full border border-[#c9a96e]/10 pointer-events-none"
                animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border border-[#c9a96e]/5 pointer-events-none"
                animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 + 1 }}
              />

              <div className="flex flex-col items-center justify-center text-center relative z-10">
                <span
                  className="block leading-none mb-2 font-semibold group-hover:scale-110 transition-transform duration-300"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2.4rem',
                    color: '#c9a96e',
                    textShadow: '0 0 15px rgba(201,169,110,0.2)',
                  }}
                >
                  {stat.value}
                </span>
                <span
                  className="block text-[9px] font-bold tracking-[0.22em] uppercase leading-snug px-5"
                  style={{ color: 'rgba(255,255,255,0.42)' }}
                >
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
