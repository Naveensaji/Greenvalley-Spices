import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Award, Leaf, Hand, Globe, Sprout, CheckCircle, Sparkles } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Export Quality Standards",
    description: "Certified by international quality standards including FSSAI, ISO, and organic certifications. Every batch undergoes rigorous testing.",
  },
  {
    icon: Sparkles,
    title: "Premium Processing",
    description: "Hygienically cleaned, graded, and processed to preserve natural aroma and freshness.",
  },
  {
    icon: Hand,
    title: "Handpicked Selection",
    description: "Each spice is carefully handpicked at peak ripeness by experienced farmers who understand the perfect harvest timing.",
  },
  {
    icon: Globe,
    title: "Worldwide Shipping",
    description: "Reliable export logistics to 40+ countries. We ensure your order arrives fresh with proper packaging and documentation.",
  },
  {
    icon: Sprout,
    title: "Sustainable Sourcing",
    description: "Committed to eco-friendly farming practices that protect our environment and support local farming communities.",
  },
];

export function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-white via-[#F5F9F0] to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-10">
          <CheckCircle className="w-96 h-96 text-[#477023]" />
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
            <CheckCircle className="w-4 h-4 text-[#477023]" />
            <span className="text-[#477023] text-sm tracking-wide">Our Commitment</span>
          </div>
          <h2 className="text-4xl md:text-6xl text-[#2D531A] mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Excellence in every aspect of spice cultivation and export
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                className="group"
              >
                <div className="h-full bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-[#477023]/10 hover:border-[#477023]/30 hover:-translate-y-2">
                  {/* Icon Container */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#477023] to-[#2D531A] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    {/* Decorative background circle */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#9FD356] to-[#477023] rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
                  </div>

                  <h3 className="text-xl text-[#2D531A] mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative bottom accent */}
                  <div className="mt-6 pt-6 border-t border-[#477023]/10">
                    <div className="flex items-center gap-2 text-[#477023] text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span>Learn more</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-[#477023] to-[#2D531A] rounded-3xl p-12 shadow-2xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <p className="text-4xl md:text-5xl text-white mb-2">500+</p>
                <p className="text-white/80">Tons Exported</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl text-white mb-2">40+</p>
                <p className="text-white/80">Countries Served</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl text-white mb-2">1000+</p>
                <p className="text-white/80">Acres Cultivated</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl text-white mb-2">100%</p>
                <p className="text-white/80">Customer Satisfaction</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
