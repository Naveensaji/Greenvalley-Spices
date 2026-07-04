import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Linkedin, Mail } from "lucide-react";

const team = [
  {
    name: "Rajesh Kumar",
    role: "Founder & CEO",
    expertise: "40 years in spice cultivation",
    image: "https://images.unsplash.com/photo-1589386417686-0d34b5903d23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3OTQ1NDUyNXww&ixlib=rb-4.1.0&q=80&w=1080",
    bio: "Fourth-generation spice farmer with a vision to bring Kerala's finest to the world. Pioneered organic farming practices in the region.",
  },
  {
    name: "Priya Menon",
    role: "Export Manager",
    expertise: "International trade specialist",
    image: "https://images.unsplash.com/photo-1610387694365-19fafcc86d86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGJ1c2luZXNzJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc5MzYzODY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    bio: "MBA in International Business with 15 years managing global exports. Established partnerships across 40+ countries.",
  },
  {
    name: "Dr. Anand Sharma",
    role: "Quality Head",
    expertise: "Food safety & quality control",
    image: "https://images.unsplash.com/photo-1649433658557-54cf58577c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBwcm9mZXNzaW9uYWwlMjBtYW4lMjBzdWl0fGVufDF8fHx8MTc3OTM2NjUxOHww&ixlib=rb-4.1.0&q=80&w=1080",
    bio: "PhD in Food Technology. Ensures every batch meets international export standards. Certified lead auditor for organic certification.",
  },
  {
    name: "Thomas Joseph",
    role: "Plantation Expert",
    expertise: "Sustainable agriculture",
    image: "https://images.unsplash.com/photo-1537721664796-76f77222a5d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBmYXJtZXIlMjBhZ3JpY3VsdHVyYWwlMjBleHBlcnR8ZW58MXx8fHwxNzc5NDU0NTI3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    bio: "Master agriculturist overseeing 1000+ acres of organic plantations. Expert in traditional harvesting and sustainable farming practices.",
  },
];

export function TeamSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredMember, setHoveredMember] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-white to-[#F5F9F0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#477023]/10 border border-[#477023]/20 mb-4">
            <Mail className="w-4 h-4 text-[#477023]" />
            <span className="text-[#477023] text-sm tracking-wide">Our Leadership</span>
          </div>
          <h2 className="text-4xl md:text-6xl text-[#2D531A] mb-4">
            Meet the Team
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Passionate experts dedicated to delivering the finest Kerala spices
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              onMouseEnter={() => setHoveredMember(index)}
              onMouseLeave={() => setHoveredMember(null)}
              className="group"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-[#477023]/10 hover:border-[#477023]/30 hover:-translate-y-2">
                {/* Image Container */}
                <div className="relative h-80 overflow-hidden">
                  <motion.img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    animate={{
                      scale: hoveredMember === index ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D531A] via-[#2D531A]/60 to-transparent opacity-60"></div>
                  
                  {/* Social Icons - Show on hover */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: hoveredMember === index ? 1 : 0,
                      y: hoveredMember === index ? 0 : 20,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-4 right-4 flex gap-2"
                  >
                    <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#477023] hover:text-white transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#477023] hover:text-white transition-colors">
                      <Mail className="w-4 h-4" />
                    </button>
                  </motion.div>

                  {/* Name overlay at bottom of image */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl text-white mb-1">{member.name}</h3>
                    <p className="text-[#9FD356] text-sm">{member.role}</p>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-[#477023]/10 rounded-full mb-4">
                    <p className="text-xs text-[#477023]">{member.expertise}</p>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="inline-block bg-gradient-to-r from-[#477023]/10 to-[#2D531A]/10 rounded-3xl p-8 border border-[#477023]/20">
            <p className="text-[#2D531A] mb-4">
              Want to partner with us or learn more about our team?
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-[#477023] to-[#2D531A] text-white rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300">
              Get in Touch
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
