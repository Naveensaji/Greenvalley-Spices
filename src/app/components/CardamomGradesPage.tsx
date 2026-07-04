import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

// Static image imports from assets/Types
import img6_7mm from '../../assets/Types/6-7 mm.PNG';
import img6_7rejection from '../../assets/Types/6-7 rejection.jpeg';
import img7_8fruit from '../../assets/Types/7-8 fruit.jpeg';
import img7_8rejection from '../../assets/Types/7-8 rejection.jpeg';
import img7_8mm from '../../assets/Types/7-8mm.jpeg';
import img8mmFruit from '../../assets/Types/8MM+ Fruit.jpeg';
import img8mmPlus from '../../assets/Types/8MM+.jpeg';
import img8mmRejectionsplit from '../../assets/Types/8mm+ rejectionsplit.jpeg';
import imgPanRejection from '../../assets/Types/Pan rejectioncheek pan.jpeg';
import imgPan from '../../assets/Types/Pan.jpeg';

// Cardamom Grades dataset
const cardamomGrades = [
  {
    name: '8mm+ Bold',
    image: img8mmPlus,
    category: 'Premium Bold',
    size: '8.0 mm +'
  },
  {
    name: '8mm+ Fruit Bold',
    image: img8mmFruit,
    category: 'Premium Bold',
    size: '8.0 mm +'
  },
  {
    name: '7-8mm Bold',
    image: img7_8mm,
    category: 'Premium Bold',
    size: '7.0 - 8.0 mm'
  },
  {
    name: '7-8mm Fruit Bold',
    image: img7_8fruit,
    category: 'Premium Bold',
    size: '7.0 - 8.0 mm'
  },
  {
    name: '6-7mm Medium',
    image: img6_7mm,
    category: 'Standard Grades',
    size: '6.0 - 7.0 mm'
  },
  {
    name: 'Pan Grade',
    image: imgPan,
    category: 'Standard Grades',
    size: 'Below 6.0 mm'
  },
  {
    name: '8mm+ Rejection Split',
    image: img8mmRejectionsplit,
    category: 'Splits & Rejections',
    size: '8.0 mm +'
  },
  {
    name: '7-8mm Rejection',
    image: img7_8rejection,
    category: 'Splits & Rejections',
    size: '7.0 - 8.0 mm'
  },
  {
    name: '6-7mm Rejection',
    image: img6_7rejection,
    category: 'Splits & Rejections',
    size: '6.0 - 7.0 mm'
  },
  {
    name: 'Pan Rejection / Cheek Pan',
    image: imgPanRejection,
    category: 'Splits & Rejections',
    size: 'Mixed / Small'
  }
];

const categories = ['All Selections', 'Premium Bold', 'Standard Grades', 'Splits & Rejections'];

export function CardamomGradesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Selections');
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  // Lock body scroll when image lightbox is open
  useEffect(() => {
    if (zoomedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [zoomedImage]);

  const filteredGrades = selectedCategory === 'All Selections'
    ? cardamomGrades
    : cardamomGrades.filter(grade => grade.category === selectedCategory);

  const handleInquiry = (gradeName: string) => {
    // Navigate back to the homepage contact form section
    window.location.hash = '#contact';
    
    // Give React time to mount the home page components
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        
        // Populate form data
        const productSelect = document.querySelector('select[name="product"]') as HTMLSelectElement;
        if (productSelect) {
          productSelect.value = 'cardamom';
          const selectEvent = new Event('change', { bubbles: true });
          productSelect.dispatchEvent(selectEvent);
        }

        const messageTextarea = document.querySelector('textarea[name="message"]') as HTMLTextAreaElement;
        if (messageTextarea) {
          messageTextarea.value = `Hello Green Valley team,\n\nI would like to request pricing, availability details, and samples for the "${gradeName}" cardamom grade. Thank you!`;
          const textareaEvent = new Event('change', { bubbles: true });
          messageTextarea.dispatchEvent(textareaEvent);
          
          messageTextarea.focus();
          messageTextarea.classList.add('ring-2', 'ring-[#c9a96e]', 'border-[#c9a96e]');
          setTimeout(() => {
            messageTextarea.classList.remove('ring-2', 'ring-[#c9a96e]', 'border-[#c9a96e]');
          }, 3000);
        }
      }
    }, 150);
  };

  const handleBackToHome = () => {
    window.location.hash = '#products';
  };

  return (
    <div className="min-h-screen bg-[#0a1a0d] pt-32 pb-24 relative overflow-hidden">
      {/* Background waves ambient glows */}
      <div className="fixed inset-0 z-0 pointer-events-none select-none opacity-[0.12]">
        <img
          src="/abstract_wave_bg.png"
          alt="Premium Abstract Wave Background"
          className="w-full h-screen object-cover scale-105"
        />
      </div>
      <div className="absolute top-40 left-10 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none select-none" />
      <div className="absolute bottom-40 right-10 w-[500px] h-[500px] bg-[#c9a96e]/5 rounded-full blur-[150px] pointer-events-none select-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Navigation Breadcrumb / Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <button
            onClick={handleBackToHome}
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#c9a96e]/30 bg-[#0f2415]/40 backdrop-blur-md text-[#c9a96e] text-xs font-semibold uppercase tracking-wider hover:bg-[#c9a96e]/15 hover:border-[#c9a96e]/50 hover:text-[#f0ede6] transition-all duration-300 group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to Products</span>
          </button>
        </motion.div>

        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.15em' }}
            animate={{ opacity: 1, letterSpacing: '0.3em' }}
            transition={{ duration: 0.8 }}
            className="text-[#c9a96e] text-xs uppercase font-semibold mb-4 block"
          >
            Spices Registry
          </motion.span>
          
          <h1
            className="text-4xl md:text-6xl text-[#f0ede6] font-medium mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Cardamom <span className="text-[#c9a96e] italic">Grading</span> Selections
          </h1>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#f0ede6]/50 max-w-xl mx-auto font-light text-sm md:text-base leading-relaxed"
          >
            Discover our ten detailed green cardamom selections. Hand-harvested, dried to perfection, and systematically sorted by capsule size and quality criteria.
          </motion.p>
          
          <div className="h-[2px] bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent w-20 mx-auto mt-6" />
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-300 relative overflow-hidden border cursor-pointer ${
                  isActive
                    ? 'text-[#0a1a0d] border-[#c9a96e]'
                    : 'text-[#f0ede6]/65 border-white/5 bg-white/[0.02] hover:bg-white/[0.06] hover:text-[#f0ede6] hover:border-white/10'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabGlowSub"
                    className="absolute inset-0 bg-gradient-to-r from-[#ebd1a6] to-[#c9a96e] z-0"
                    transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Centered Flex Grid Selections */}
        <div className="flex flex-wrap justify-center gap-6">
          <AnimatePresence mode="popLayout">
            {filteredGrades.map((grade) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={grade.name}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)] max-w-sm group cursor-pointer"
                onClick={() => handleInquiry(grade.name)}
              >
                <motion.div
                  whileHover={{
                    y: -10,
                    borderColor: 'rgba(201, 169, 110, 0.4)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 25px rgba(201, 169, 110, 0.15)',
                  }}
                  className="h-full rounded-3xl border border-white/5 bg-[#0f2415]/25 backdrop-blur-md overflow-hidden flex flex-col justify-between transition-all duration-300"
                >
                  {/* Card Image Wrapper with aspect-square and click zoom */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation(); // Stop parent inquiry scroll click event
                      setZoomedImage(grade.image);
                    }}
                    className="relative aspect-square w-full overflow-hidden select-none cursor-zoom-in"
                  >
                    <img
                      src={grade.image}
                      alt={grade.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 group-hover:rotate-1"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a0d]/90 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Badge */}
                    <div className="absolute top-4 left-4 bg-emerald-950/75 backdrop-blur-md rounded-full px-3 py-1 border border-emerald-500/20">
                      <span className="text-[9px] font-bold text-emerald-400 tracking-wider uppercase">
                        {grade.category}
                      </span>
                    </div>

                    {/* Capsule Size overlay */}
                    <div className="absolute bottom-4 right-4 bg-[#c9a96e]/15 backdrop-blur-md rounded-lg px-2.5 py-1 border border-[#c9a96e]/25">
                      <span className="text-[10px] font-bold text-[#c9a96e] tracking-wide">
                        {grade.size}
                      </span>
                    </div>
                  </div>

                  {/* Card Info Content */}
                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="text-xl text-[#f0ede6] group-hover:text-[#c9a96e] transition-colors duration-300 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                        {grade.name}
                      </h3>
                    </div>
                    
                    {/* Interactive Inquiry button */}
                    <div className="mt-6 w-full py-3 bg-[#c9a96e]/10 hover:bg-[#c9a96e]/20 border border-[#c9a96e]/20 hover:border-[#c9a96e]/40 text-[#c9a96e] rounded-xl text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all duration-300">
                      <span>Request Quote</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Lightbox Modal for Full-Size Image View */}
      <AnimatePresence>
        {zoomedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop click to close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomedImage(null)}
              className="fixed inset-0 bg-black/95 backdrop-blur-md cursor-zoom-out"
            />

            {/* Full Image Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-5xl max-h-[90vh] z-10 flex items-center justify-center select-none"
            >
              {/* Close Button */}
              <button
                onClick={() => setZoomedImage(null)}
                className="absolute -top-14 right-0 w-10 h-10 rounded-full border border-white/10 bg-[#0a1a0d]/80 hover:bg-[#c9a96e]/15 hover:border-[#c9a96e]/30 flex items-center justify-center text-white/60 hover:text-[#c9a96e] transition-all duration-300 cursor-pointer shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              <img
                src={zoomedImage}
                alt="Cardamom Grade Full Resolution"
                className="max-w-full max-h-[85vh] object-contain rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
