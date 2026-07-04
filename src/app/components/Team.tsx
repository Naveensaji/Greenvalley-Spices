import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import chackochanImg from '../../assets/Chackochan Antony.jpeg';
import sujaImg from '../../assets/Suja Jayan.jpeg';
import antonyImg from '../../assets/Antony Jayan.jpeg';

const team = [
  {
    name: 'Antoney Jacob (Jayan)',
    role: 'Founder & Proprietor',
    bio: 'Founder of Green Valley Spices, specializing in export-quality cardamom and pepper from Idukki. With decades of cultivation experience, he has built a trusted brand known for purity, quality, and sustainable farming.',
    image: antonyImg,
    objectPosition: 'center center',
  },
  {
    name: 'Suja Jayan',
    role: 'Co-Founder & Managing Partner',
    bio: "Co-founder of Green Valley Spices, driving the company's operations and farmer partnerships. Her dedication ensures the delivery of premium, export-grade spices to global markets.",
    image: sujaImg,
    objectPosition: 'center top',
  },
  {
    name: 'Chackochan Antony',
    role: 'Business Development Executive',
    bio: "Drives business growth through modern market expansion strategies and strategic client partnerships. He is focused on bringing next-generation vision and digital growth to the family spice brand.",
    image: chackochanImg,
    objectPosition: 'center top',
  },
];

export function Team() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="pt-16 pb-28 relative z-10">
      {/* Ambient glows relative to this section */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-[#c9a96e]/5 rounded-full blur-[120px] pointer-events-none select-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none select-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading with mask reveal */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.15em' }}
            animate={isInView ? { opacity: 1, letterSpacing: '0.3em' } : {}}
            transition={{ duration: 0.8 }}
            className="text-[#c9a96e] text-xs uppercase font-semibold mb-4 block"
          >
            The People Behind the Spices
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
                Meet Our <span className="text-[#c9a96e] italic">Team</span>
              </motion.span>
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-[#f0ede6]/40 max-w-xl mx-auto font-light"
          >
            A family rooted in the spice lands of Kerala, united by passion, quality, and tradition
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => {
            const initialX = index === 0 ? -60 : index === 2 ? 60 : 0;
            const initialY = index === 1 ? 50 : 0;
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, x: initialX, y: initialY }}
                animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
                className="group h-full"
              >
                {/* 3D Spring Lift Card */}
                <motion.div
                  whileHover={{
                    y: -12,
                    borderColor: 'rgba(201, 169, 110, 0.28)',
                    boxShadow: '0 30px 60px rgba(0,0,0,0.6), 0 0 30px rgba(201,169,110,0.18)',
                  }}
                  transition={{ type: 'spring', stiffness: 160, damping: 16 }}
                  className="relative glass-card overflow-hidden border border-white/10 transition-colors duration-300 flex flex-col h-full cursor-default"
                >
                  {/* Photo Container with slow Parallax image zoom */}
                  <div className="relative h-80 overflow-hidden select-none">
                    <motion.img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: member.objectPosition }}
                      whileHover={{ scale: 1.12, rotate: 1 }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                    {/* Rich dynamic gradient backdrop overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a0d] via-[#0a1a0d]/45 to-transparent" />

                    {/* Name & Role Overlay - Blurs slightly and slides on hover */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3
                        className="text-2xl text-[#f0ede6] mb-1 leading-snug group-hover:text-[#c9a96e] transition-colors duration-300"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {member.name}
                      </h3>
                      <p className="text-[#c9a96e] text-[10px] font-bold tracking-[0.2em] uppercase">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  {/* Elegant gold separator line */}
                  <div className="h-px bg-gradient-to-r from-transparent via-[#c9a96e]/25 to-transparent" />

                  {/* Bio Description Container */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <p className="text-[#f0ede6]/55 text-xs leading-relaxed font-light mb-4">
                      {member.bio}
                    </p>

                    {/* Bottom visual accent line inside card */}
                    <div className="w-8 h-[2px] bg-[#c9a96e]/30 group-hover:w-full group-hover:bg-[#c9a96e]/60 transition-all duration-500 ease-out mt-auto" />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
