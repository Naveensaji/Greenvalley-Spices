import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Sprout, Award, Globe, Heart } from "lucide-react";
import pltImg from "../../assets/plt.jpg";

export function StorySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const timeline = [
    { year: "2000", event: "Established Green Valley Spices" },
    { year: "2009", event: "Started grading and manual sorting and started sourcing across Idukki" },
    { year: "2019", event: "Started AI sorting with new technology" },
    { year: "2026", event: "Branded online" },
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-white to-[#F5F9F0] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-10">
          <Sprout className="w-96 h-96 text-[#477023]" />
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
            <Heart className="w-4 h-4 text-[#477023]" />
            <span className="text-[#477023] text-sm tracking-wide">Our Heritage</span>
          </div>
          <h2 className="text-4xl md:text-6xl text-[#2D531A] mb-4">
            From Kerala's Heart to Your Table
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A legacy of excellence spanning four decades
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={pltImg}
                alt="Kerala Spice Plantation"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D531A]/60 to-transparent"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl md:text-4xl text-[#2D531A] leading-tight">
              Generations of Expertise,
              <br />
              <span className="text-[#477023]">Rooted in Tradition</span>
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Nestled in the misty Western Ghats of Kerala, our family has been cultivating 
              the finest spices for over four generations. What began as a small plantation 
              in 1985 has blossomed into a globally recognized source of premium cardamom 
              and black pepper.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We honor traditional harvesting methods passed down through generations, 
              while embracing sustainable farming practices that protect our land for 
              future harvests. Every spice is handpicked at peak ripeness, sun-dried 
              using time-tested techniques, and carefully processed to preserve its 
              natural aroma and flavor.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our commitment to organic farming and export-quality standards has earned 
              us the trust of discerning buyers across six continents. Today, we're proud 
              to share Kerala's authentic spice heritage with the world.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#477023]/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Sprout className="w-6 h-6 text-[#477023]" />
                </div>
                <p className="text-2xl text-[#2D531A]">40+</p>
                <p className="text-sm text-gray-600">Years Legacy</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#477023]/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Globe className="w-6 h-6 text-[#477023]" />
                </div>
                <p className="text-2xl text-[#2D531A]">40+</p>
                <p className="text-sm text-gray-600">Countries</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#477023]/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Award className="w-6 h-6 text-[#477023]" />
                </div>
                <p className="text-2xl text-[#2D531A]">100%</p>
                <p className="text-sm text-gray-600">Organic</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="relative"
        >
          <h3 className="text-3xl text-[#2D531A] text-center mb-12">Our Journey</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#477023]/10 hover:shadow-xl hover:scale-105 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#477023] to-[#2D531A] rounded-full flex items-center justify-center mb-4 mx-auto">
                    <span className="text-white text-sm">{item.year}</span>
                  </div>
                  <p className="text-gray-600 text-sm text-center leading-relaxed">{item.event}</p>
                </div>
                {index < timeline.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-0.5 bg-gradient-to-r from-[#477023]/30 to-transparent -z-10"></div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
