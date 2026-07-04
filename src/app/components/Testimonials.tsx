import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Marcus Weber',
    company: 'Premium Spice House, Germany',
    country: '🇩🇪',
    text: 'The quality of their cardamom is unparalleled. Our customers specifically request Kerala cardamom from this supplier. The consistency and aroma are exceptional.',
    rating: 5,
  },
  {
    name: 'Sophie Laurent',
    company: 'Gourmet Imports, France',
    country: '🇫🇷',
    text: 'Working with them has been a pleasure. Their organic certification and sustainable practices align perfectly with our values. The black pepper is simply the best.',
    rating: 5,
  },
  {
    name: 'David Chen',
    company: 'Oriental Spices Ltd., Singapore',
    country: '🇸🇬',
    text: 'Reliable logistics, transparent communication, and premium quality spices. They understand international market standards and deliver beyond expectations every time.',
    rating: 5,
  },
  {
    name: 'Maria Rodriguez',
    company: 'Sabores del Mundo, Spain',
    country: '🇪🇸',
    text: 'Their handpicked selection and traditional farming methods make a real difference. The spices have an authentic taste that our chefs absolutely love.',
    rating: 5,
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="py-28 bg-transparent relative overflow-hidden z-10">
      {/* Ambient */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#c9a96e]/5 rounded-full blur-[150px] pointer-events-none select-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading with mask reveal */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.15em' }}
            animate={isInView ? { opacity: 1, letterSpacing: '0.3em' } : {}}
            transition={{ duration: 0.8 }}
            className="text-[#c9a96e] text-xs uppercase font-semibold mb-4 block"
          >
            Trusted Globally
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
                What Our <span className="text-[#c9a96e] italic">Clients</span> Say
              </motion.span>
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-[#f0ede6]/40 max-w-xl mx-auto font-light"
          >
            Testimonials from our international partners across the globe
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, scale: 0.93, y: 40 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
              className="group h-full"
            >
              {/* Premium Card with alternating tilts on hover */}
              <motion.div
                whileHover={{
                  y: -10,
                  rotate: index % 2 === 0 ? -1 : 1,
                  borderColor: 'rgba(201, 169, 110, 0.3)',
                  boxShadow: '0 25px 50px rgba(0,0,0,0.5), 0 0 25px rgba(201,169,110,0.18)',
                }}
                transition={{ type: 'spring', stiffness: 160, damping: 15 }}
                className="relative h-full glass-card glass-card-hover p-8 border border-white/10 transition-colors duration-300 flex flex-col justify-between cursor-default"
              >
                {/* Quote Icon with hover rotate effect */}
                <div className="absolute top-6 right-6 opacity-10 select-none pointer-events-none">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                  >
                    <Quote className="w-14 h-14 text-[#c9a96e]" />
                  </motion.div>
                </div>

                <div>
                  {/* Staggered Stars Entrance */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: 0.45 + i * 0.08 + index * 0.1 }}
                      >
                        <Star className="w-4 h-4 fill-[#c9a96e] text-[#c9a96e]" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-[#f0ede6]/60 text-sm leading-relaxed mb-8 relative z-10 font-light italic">
                    "{testimonial.text}"
                  </p>
                </div>

                {/* Author Info Panel */}
                <div className="flex items-center gap-4 pt-6 border-t border-white/[0.06] mt-auto">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-11 h-11 bg-white/[0.06] rounded-full flex items-center justify-center text-xl border border-white/[0.08] cursor-pointer"
                  >
                    {testimonial.country}
                  </motion.div>
                  <div>
                    <div className="text-[#f0ede6] font-medium text-sm">{testimonial.name}</div>
                    <div className="text-[#c9a96e]/70 text-xs">{testimonial.company}</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges Staggered Slide-In */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-4"
        >
          {['ISO 22000', 'USDA Organic', 'FSSAI Certified', 'Export Excellence'].map((badge, bIndex) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.75 + bIndex * 0.08 }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(201, 169, 110, 0.3)', backgroundColor: 'rgba(255,255,255,0.1)' }}
              className="glass-card rounded-full px-5 py-2.5 cursor-default border border-white/5 transition-all duration-300"
            >
              <span className="text-[#f0ede6]/50 text-xs font-semibold tracking-wide">{badge}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
