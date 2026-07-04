import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Al-Rashid",
    company: "Premium Spices LLC",
    location: "Dubai, UAE",
    rating: 5,
    text: "We've been importing cardamom from this company for over 5 years. The quality is consistently outstanding, and the aroma is unmatched. Their export documentation is always perfect, making customs clearance smooth every time.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
  },
  {
    name: "Maria Santos",
    company: "Gourmet Imports Europe",
    location: "Barcelona, Spain",
    rating: 5,
    text: "The black pepper we receive is absolutely premium quality. Bold flavor, perfect size, and always fresh. Our customers specifically request this brand. The team is professional and shipping is always on time.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
  },
  {
    name: "David Chen",
    company: "Oriental Trading Co.",
    location: "Singapore",
    rating: 5,
    text: "Exceptional organic spices with all proper certifications. We appreciate their commitment to sustainable farming and the transparency in their supply chain. Best Kerala spices in the international market.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
  },
  {
    name: "Sarah Johnson",
    company: "Premium Foods Ltd.",
    location: "London, UK",
    rating: 5,
    text: "Outstanding quality and reliability. Their green cardamom is the finest we've sourced. The entire team is knowledgeable and responsive. They understand the needs of international buyers perfectly.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
  },
  {
    name: "Hiroshi Tanaka",
    company: "Tokyo Spice House",
    location: "Tokyo, Japan",
    rating: 5,
    text: "The attention to detail in packaging and quality control is remarkable. Every shipment arrives in perfect condition. Their organic certification and quality standards align perfectly with Japanese import requirements.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
  },
  {
    name: "Isabella Romano",
    company: "Sapori di India",
    location: "Milan, Italy",
    rating: 5,
    text: "These are the authentic spices Italian chefs dream of. Rich aroma, perfect pungency, and consistently superior quality. We've built our premium spice line around their products.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop",
  },
];

export function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-[#F5F9F0] to-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10">
          <Quote className="w-96 h-96 text-[#477023]" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#477023]/10 border border-[#477023]/20 mb-4">
            <Star className="w-4 h-4 text-[#477023] fill-[#477023]" />
            <span className="text-[#477023] text-sm tracking-wide">Client Reviews</span>
          </div>
          <h2 className="text-4xl md:text-6xl text-[#2D531A] mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Trusted by premium importers and distributors worldwide
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="group"
            >
              <div className="h-full bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-[#477023]/20 hover:border-[#477023]/40 hover:-translate-y-2 relative overflow-hidden">
                {/* Glassmorphism effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-[#F5F9F0]/50 -z-10"></div>
                
                {/* Quote Icon */}
                <div className="w-12 h-12 bg-gradient-to-br from-[#477023] to-[#2D531A] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Quote className="w-6 h-6 text-white" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#477023] fill-[#477023]" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-[#477023]/30 to-transparent mb-6"></div>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#477023]/20"
                  />
                  <div>
                    <p className="text-[#2D531A]">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.company}</p>
                    <p className="text-xs text-gray-500">{testimonial.location}</p>
                  </div>
                </div>

                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#9FD356] to-[#477023] opacity-10 rounded-bl-full"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-8 bg-white/80 backdrop-blur-sm rounded-full px-8 py-4 border border-[#477023]/20 shadow-lg">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-[#477023] fill-[#477023]" />
              <span className="text-2xl text-[#2D531A]">4.9/5.0</span>
            </div>
            <div className="h-8 w-px bg-[#477023]/20"></div>
            <div>
              <p className="text-sm text-gray-600">Based on 200+ reviews</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
