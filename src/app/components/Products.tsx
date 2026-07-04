import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, Leaf, ArrowUpRight } from 'lucide-react';

const products = [
  {
    name: 'Green Cardamom',
    scientificName: 'Elettaria cardamomum',
    description: 'Premium Grade A+ green cardamom pods, handpicked from the Western Ghats. Known for its intense aroma and sweet, complex flavor profile.',
    image: 'https://images.unsplash.com/photo-1642255521852-7e7c742ac58f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGNhcmRhbW9tJTIwcG9kc3xlbnwxfHx8fDE3Nzk0NTQ1MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['8mm Bold Grade', 'Organic Certified', 'Export Quality', '18-20% Volatile Oil'],
  },
  {
    name: 'Black Pepper',
    scientificName: 'Piper nigrum',
    description: 'World-renowned Malabar black pepper with exceptional pungency. Sun-dried to perfection, our pepper delivers unmatched heat and earthy notes.',
    image: 'https://images.unsplash.com/photo-1591801058986-9e28e68670f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHBlcHBlcmNvcm5zJTIwYm93bHxlbnwxfHx8fDE3Nzk0NTQ1MzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Tellicherry Grade', '100% Pure', 'High Piperine Content', 'Hand Sorted'],
  },
];

export function Products() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="products" ref={ref} className="py-28 bg-transparent relative overflow-hidden z-10">


      {/* Ambient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-500/5 rounded-full blur-[200px] pointer-events-none select-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header with mask reveal */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.15em' }}
            animate={isInView ? { opacity: 1, letterSpacing: '0.3em' } : {}}
            transition={{ duration: 0.8 }}
            className="text-[#c9a96e] text-xs uppercase font-semibold mb-4 block"
          >
            Premium Selection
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
                Our <span className="text-[#c9a96e] italic">Featured</span> Products
              </motion.span>
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-[#f0ede6]/50 max-w-xl mx-auto font-light"
          >
            Handpicked from Idukki's finest plantations, curated for export quality
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, x: index === 0 ? -60 : 60, y: 20 }}
              animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.15 }}
              className="group h-full"
            >
              {/* Premium 3D Interaction Card */}
              <motion.div
                whileHover={{
                  y: -12,
                  boxShadow: '0 30px 60px rgba(0,0,0,0.65), 0 0 35px rgba(201,169,110,0.22)',
                  borderColor: 'rgba(201,169,110,0.25)',
                }}
                transition={{ type: 'spring', stiffness: 150, damping: 18 }}
                className="glass-card glass-card-hover overflow-hidden border border-white/10 transition-colors duration-300 flex flex-col h-full"
              >
                {/* Image Section with Overflow Zoom & Rotation */}
                <div className="relative h-80 overflow-hidden select-none">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08, rotate: 1.5 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a0d] via-[#0a1a0d]/30 to-transparent" />

                  {/* Export Quality Badge */}
                  <div className="absolute top-6 right-6 bg-[#c9a96e]/15 backdrop-blur-md rounded-full px-4 py-2 flex items-center gap-2 border border-[#c9a96e]/20">
                    <Award className="w-3.5 h-3.5 text-[#c9a96e]" />
                    <span className="text-[10px] font-semibold text-[#c9a96e] tracking-wide uppercase">Export Grade</span>
                  </div>

                  {/* Floating product name on image */}
                  <div className="absolute bottom-6 left-8 right-8">
                    <div className="flex items-center gap-2 mb-2">
                      <Leaf className="w-4 h-4 text-emerald-400/80" />
                      <span className="text-emerald-400/80 text-xs italic">{product.scientificName}</span>
                    </div>
                    <h3 className="text-3xl text-[#f0ede6]" style={{ fontFamily: 'var(--font-heading)' }}>{product.name}</h3>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 flex flex-col flex-grow justify-between">
                  <p className="text-[#f0ede6]/60 leading-relaxed mb-8 font-light text-sm">
                    {product.description}
                  </p>

                  {/* Staggered Features Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {product.features.map((feature, fIndex) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, y: 10 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.5 + fIndex * 0.1 + index * 0.15 }}
                        className="bg-white/[0.03] rounded-xl px-3.5 py-3 border border-white/[0.06] hover:border-[#c9a96e]/15 transition-colors duration-300"
                      >
                        <span className="text-[#f0ede6]/70 text-xs flex items-center gap-2">
                          <span className="text-[#c9a96e] font-semibold text-xs">✓</span>
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Quote Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (product.name === 'Green Cardamom') {
                        window.location.hash = '#cardamom-grades';
                      } else {
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="w-full py-4 bg-[#c9a96e]/10 border border-[#c9a96e]/20 text-[#c9a96e] rounded-full font-semibold text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-[#c9a96e]/20 hover:border-[#c9a96e]/40 transition-all duration-300 group/btn cursor-pointer"
                  >
                    {product.name === 'Green Cardamom' ? 'Explore Selections & Grades' : 'Request Quote'}
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Selection Note */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <div className="inline-block glass-card px-8 py-5 border border-white/5 shadow-2xl shadow-black/20">
            <p className="text-[#f0ede6]/50 text-sm font-light">
              🌿 <span className="text-[#c9a96e] font-semibold">Handpicked Selection</span>
              <span className="text-white/20 mx-3">|</span>
              Direct Sourcing from Idukki Farmers
              <span className="text-white/20 mx-3">|</span>
              Premium Export Quality Guaranteed
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
