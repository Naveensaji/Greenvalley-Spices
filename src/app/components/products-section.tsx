import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Award, Leaf, Star } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Green Cardamom",
    scientificName: "Elettaria cardamomum",
    image: "https://images.unsplash.com/photo-1541533693007-7ea47d894b0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGNhcmRhbW9tJTIwc3BpY2VzJTIwaW5kaWElMjBjbG9zZXVwfGVufDF8fHx8MTc3OTQ1NDUyNHww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "The 'Queen of Spices' cultivated in the shade of tropical forests. Our premium green cardamom pods are hand-harvested and sun-dried to preserve their intense aroma and sweet flavor.",
    features: [
      "Hand-picked from high-altitude plantations",
      "Bold 8mm+ premium grade pods",
      "Intense natural aroma",
      "Export quality certification",
    ],
    color: "from-[#477023] to-[#2D531A]",
  },
  {
    id: 2,
    name: "Black Pepper",
    scientificName: "Piper nigrum",
    image: "https://images.unsplash.com/photo-1706707250965-1a0455b67fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHBlcHBlciUyMHNwaWNlcyUyMGluZGlhfGVufDF8fHx8MTc3OTQ1NDUyNXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Known as 'Black Gold', our Malabar black pepper is renowned worldwide for its robust pungency and rich flavor profile. Grown on traditional vines in Kerala's spice gardens.",
    features: [
      "Tellicherry grade premium peppercorns",
      "High piperine content (4-5%)",
      "Sun-dried for optimal flavor",
      "Sustainable farming methods",
    ],
    color: "from-[#2D531A] to-[#1A2F0F]",
  },
];

export function ProductsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  return (
    <section id="products" ref={ref} className="py-24 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-40 left-20">
          <Leaf className="w-64 h-64 text-[#477023] rotate-45" />
        </div>
        <div className="absolute bottom-20 right-40">
          <Leaf className="w-80 h-80 text-[#2D531A] -rotate-12" />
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
            <Star className="w-4 h-4 text-[#477023]" />
            <span className="text-[#477023] text-sm tracking-wide">Premium Selection</span>
          </div>
          <h2 className="text-4xl md:text-6xl text-[#2D531A] mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Handpicked excellence from Kerala's finest plantations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              className="group relative"
            >
              <div className="bg-gradient-to-br from-[#F5F9F0] to-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-[#477023]/10">
                {/* Image Section */}
                <div className="relative h-80 overflow-hidden">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    animate={{
                      scale: hoveredProduct === product.id ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${product.color} opacity-40`}></div>
                  
                  {/* Export Quality Badge */}
                  <div className="absolute top-6 right-6">
                    <div className="bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
                      <Award className="w-4 h-4 text-[#477023]" />
                      <span className="text-xs text-[#2D531A]">Export Quality</span>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="text-3xl text-[#2D531A] mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-500 italic">{product.scientificName}</p>
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    {product.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    {product.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-[#477023] rounded-full mt-2"></div>
                        <p className="text-sm text-gray-600">{feature}</p>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-3 rounded-full bg-gradient-to-r ${product.color} text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                  >
                    Request Quote
                  </motion.button>
                </div>
              </div>

              {/* Decorative Corner Element */}
              <motion.div
                className="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-br from-[#9FD356] to-[#477023] rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"
              ></motion.div>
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
          <p className="text-gray-600 mb-6">
            Interested in bulk orders or custom packaging?
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-[#477023] to-[#2D531A] text-white rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300">
            Contact Our Export Team
          </button>
        </motion.div>
      </div>
    </section>
  );
}
