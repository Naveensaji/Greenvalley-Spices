import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Instagram, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    product: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('Inquiry Sent!', {
          description: 'Thank you. We will get back to you shortly.',
          duration: 5000,
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          product: '',
          message: '',
        });
      } else {
        throw new Error(result.error || 'Failed to send the email inquiry.');
      }
    } catch (error: any) {
      console.error('Email submission error:', error);
      toast.error('Failed to Send Inquiry', {
        description: error.message || 'Please verify your internet connection or try again later.',
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" ref={ref} className="py-28 bg-transparent relative overflow-hidden z-10">
      {/* Dynamic Animated Ambient Glows */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
          scale: [1, 1.15, 1],
          opacity: [0.22, 0.38, 0.22]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-12 left-10 w-[450px] h-[450px] bg-emerald-500/15 rounded-full blur-[130px] pointer-events-none select-none"
      />
      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 30, 0],
          scale: [1.15, 1, 1.15],
          opacity: [0.18, 0.32, 0.18]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-12 right-10 w-[500px] h-[500px] bg-[#c9a96e]/12 rounded-full blur-[150px] pointer-events-none select-none"
      />
      <motion.div
        animate={{
          scale: [0.9, 1.1, 0.9],
          opacity: [0.08, 0.18, 0.08]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#c9a96e]/8 rounded-full blur-[180px] pointer-events-none select-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading with mask reveal */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.15em' }}
            animate={isInView ? { opacity: 1, letterSpacing: '0.3em' } : {}}
            transition={{ duration: 0.8 }}
            className="text-[#c9a96e] text-xs uppercase font-semibold mb-4 block"
          >
            Get in Touch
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
                Start Your <span className="text-[#c9a96e] italic">Order</span> Today
              </motion.span>
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-[#f0ede6]/40 max-w-xl mx-auto font-light"
          >
            Contact us for bulk orders, samples, or any inquiries about our premium spices
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form with staggered inputs */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          >
            <div className="bg-[#0f2415]/40 backdrop-blur-xl border border-[#c9a96e]/15 rounded-3xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.4)] relative">
              <h3 className="text-2xl text-[#f0ede6] mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                Send Us an <span className="text-[#c9a96e] italic">Inquiry</span>
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Field 1: Name and Email */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.45 }}
                  className="grid md:grid-cols-2 gap-4"
                >
                  <div>
                    <label className="block text-[#c9a96e]/75 text-[10px] font-semibold mb-2 tracking-widest uppercase">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0a1a0d]/60 border border-white/10 text-[#f0ede6] text-sm focus:border-[#c9a96e]/60 focus:ring-1 focus:ring-[#c9a96e]/30 focus:shadow-[0_0_15px_rgba(201,169,110,0.12)] focus:outline-none transition-all placeholder:text-white/20"
                      placeholder="Name"
                    />
                  </div>
                  <div>
                    <label className="block text-[#c9a96e]/75 text-[10px] font-semibold mb-2 tracking-widest uppercase">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0a1a0d]/60 border border-white/10 text-[#f0ede6] text-sm focus:border-[#c9a96e]/60 focus:ring-1 focus:ring-[#c9a96e]/30 focus:shadow-[0_0_15px_rgba(201,169,110,0.12)] focus:outline-none transition-all placeholder:text-white/20"
                      placeholder="Email Address"
                    />
                  </div>
                </motion.div>

                 {/* Field 2: Phone and Company */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.55 }}
                  className="grid md:grid-cols-2 gap-4"
                >
                  <div>
                    <label className="block text-[#c9a96e]/75 text-[10px] font-semibold mb-2 tracking-widest uppercase">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0a1a0d]/60 border border-white/10 text-[#f0ede6] text-sm focus:border-[#c9a96e]/60 focus:ring-1 focus:ring-[#c9a96e]/30 focus:shadow-[0_0_15px_rgba(201,169,110,0.12)] focus:outline-none transition-all placeholder:text-white/20"
                      placeholder="Phone Number"
                    />
                  </div>
                  <div>
                    <label className="block text-[#c9a96e]/75 text-[10px] font-semibold mb-2 tracking-widest uppercase">Company</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0a1a0d]/60 border border-white/10 text-[#f0ede6] text-sm focus:border-[#c9a96e]/60 focus:ring-1 focus:ring-[#c9a96e]/30 focus:shadow-[0_0_15px_rgba(201,169,110,0.12)] focus:outline-none transition-all placeholder:text-white/20"
                      placeholder="Your Company"
                    />
                  </div>
                </motion.div>

                {/* Field 3: Product Interest */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.6 }}
                >
                  <label className="block text-[#c9a96e]/75 text-[10px] font-semibold mb-2 tracking-widest uppercase">Product Interest *</label>
                  <select
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0a1a0d]/60 border border-white/10 text-[#f0ede6] text-sm focus:border-[#c9a96e]/60 focus:ring-1 focus:ring-[#c9a96e]/30 focus:shadow-[0_0_15px_rgba(201,169,110,0.12)] focus:outline-none transition-all"
                  >
                    <option value="" className="bg-[#0f2415] text-[#f0ede6]">Select Product</option>
                    <option value="cardamom" className="bg-[#0f2415] text-[#f0ede6]">Green Cardamom</option>
                    <option value="pepper" className="bg-[#0f2415] text-[#f0ede6]">Black Pepper</option>
                    <option value="both" className="bg-[#0f2415] text-[#f0ede6]">Both Products</option>
                  </select>
                </motion.div>

                {/* Field 3: Message Textarea */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.65 }}
                >
                  <label className="block text-[#c9a96e]/75 text-[10px] font-semibold mb-2 tracking-widest uppercase">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0a1a0d]/60 border border-white/10 text-[#f0ede6] text-sm focus:border-[#c9a96e]/60 focus:ring-1 focus:ring-[#c9a96e]/30 focus:shadow-[0_0_15px_rgba(201,169,110,0.12)] focus:outline-none transition-all placeholder:text-white/20 resize-none animate-focus"
                    placeholder="Tell us about your requirements..."
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.75 }}
                >
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4.5 bg-gradient-to-r from-[#ebd1a6] via-[#dfbe84] to-[#c9a96e] text-[#0a1a0d] rounded-xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(201,169,110,0.25)] hover:shadow-[0_0_35px_rgba(201,169,110,0.5)] hover:from-[#f2ddbb] hover:to-[#d3b680] transition-all duration-300 ${
                      isSubmitting ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer hover:scale-[1.01]'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </motion.div>
              </form>
            </div>
          </motion.div>

          {/* Contact Information Panel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            className="space-y-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#c9a96e]/20 shadow-lg bg-black flex items-center justify-center flex-shrink-0">
                  <img src="/logo.jpg" alt="Green Valley Spices Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-2xl text-[#f0ede6] leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>Contact Information</h3>
                  <p className="text-[#c9a96e] text-xs tracking-wide uppercase font-semibold">Green Valley Spices Head Office</p>
                </div>
              </div>
              <p className="text-[#f0ede6]/55 leading-relaxed text-sm font-light mb-8">
                We're here to help you with all your premium spice needs. Reach out to us through any of the following channels.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email Card */}
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    borderColor: 'rgba(201, 169, 110, 0.35)',
                    boxShadow: '0 15px 30px rgba(0,0,0,0.4), 0 0 20px rgba(201,169,110,0.1)',
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="flex items-start gap-4 p-5 bg-[#0f2415]/30 backdrop-blur-xl border border-[#c9a96e]/10 rounded-2xl transition-all duration-300 h-full cursor-pointer"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#c9a96e]/20 to-[#c9a96e]/5 border border-[#c9a96e]/30 rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(201,169,110,0.1)]">
                    <Mail className="w-5 h-5 text-[#c9a96e]" />
                  </div>
                  <div>
                    <h4 className="text-sm text-[#f0ede6] mb-1 font-medium">Email Us</h4>
                    <a href="mailto:greenvalleyank@yahoo.com" className="text-[#c9a96e] hover:underline text-sm break-all font-semibold">
                      greenvalleyank@yahoo.com
                    </a>
                    <p className="text-white/30 text-[10px] mt-1">We respond within 24 hours</p>
                  </div>
                </motion.div>

                {/* Phone Card */}
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    borderColor: 'rgba(201, 169, 110, 0.35)',
                    boxShadow: '0 15px 30px rgba(0,0,0,0.4), 0 0 20px rgba(201,169,110,0.1)',
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="flex items-start gap-4 p-5 bg-[#0f2415]/30 backdrop-blur-xl border border-[#c9a96e]/10 rounded-2xl transition-all duration-300 h-full cursor-pointer"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#c9a96e]/20 to-[#c9a96e]/5 border border-[#c9a96e]/30 rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(201,169,110,0.1)]">
                    <Phone className="w-5 h-5 text-[#c9a96e]" />
                  </div>
                  <div>
                    <h4 className="text-sm text-[#f0ede6] mb-1 font-medium">Call Us</h4>
                    <div className="flex flex-col gap-0.5">
                      <a href="tel:+919447082783" className="text-[#c9a96e] hover:underline text-sm font-semibold">
                        +91 94470 82783
                      </a>
                      <a href="tel:+917902829877" className="text-[#c9a96e] hover:underline text-sm font-semibold">
                        +91 79028 29877
                      </a>
                    </div>
                    <p className="text-white/30 text-[10px] mt-1">Mon-Sat, 9 AM - 6 PM IST</p>
                  </div>
                </motion.div>

                {/* WhatsApp Card with custom Emerald Glow */}
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    borderColor: 'rgba(37, 211, 102, 0.4)',
                    boxShadow: '0 15px 30px rgba(0,0,0,0.4), 0 0 20px rgba(37,211,102,0.15)',
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="flex items-start gap-4 p-5 bg-[#0f2415]/30 backdrop-blur-xl border border-emerald-500/10 rounded-2xl transition-all duration-300 h-full cursor-pointer"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#25D366]/20 to-[#25D366]/5 border border-[#25D366]/30 rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(37,211,102,0.15)]">
                    <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div>
                    <h4 className="text-sm text-[#f0ede6] mb-1 font-medium">WhatsApp</h4>
                    <a href="https://wa.me/7902829833" target="_blank" rel="noopener noreferrer" className="text-[#25D366] hover:underline text-sm font-semibold">
                      Chat with us
                    </a>
                    <p className="text-white/30 text-[10px] mt-1">Quick responses for bulk order queries</p>
                  </div>
                </motion.div>

                {/* Instagram Card with custom Rose Glow */}
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    borderColor: 'rgba(225, 48, 108, 0.4)',
                    boxShadow: '0 15px 30px rgba(0,0,0,0.4), 0 0 20px rgba(225,48,108,0.15)',
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="flex items-start gap-4 p-5 bg-[#0f2415]/30 backdrop-blur-xl border border-rose-500/10 rounded-2xl transition-all duration-300 h-full cursor-pointer"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#E1306C]/20 to-[#E1306C]/5 border border-[#E1306C]/30 rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(225,48,108,0.15)]">
                    <Instagram className="w-5 h-5 text-[#E1306C]" />
                  </div>
                  <div>
                    <h4 className="text-sm text-[#f0ede6] mb-1 font-medium">Instagram</h4>
                    <a href="https://www.instagram.com/greenvalley_spices?igsh=MWExdXFsNjd0b3BtYw==" target="_blank" rel="noopener noreferrer" className="text-[#E1306C] hover:underline text-sm font-semibold break-all">
                      @greenvalley_spices
                    </a>
                    <p className="text-white/30 text-[10px] mt-1">Follow us for updates & spice insights</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Premium Full-Width Address Banner */}
            <motion.div
              whileHover={{
                y: -5,
                borderColor: 'rgba(201, 169, 110, 0.35)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5), 0 0 25px rgba(201,169,110,0.1)',
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 bg-[#0f2415]/35 backdrop-blur-xl border border-[#c9a96e]/15 rounded-3xl transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#c9a96e]/20 to-[#c9a96e]/5 border border-[#c9a96e]/30 rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(201,169,110,0.1)]">
                  <MapPin className="w-5 h-5 text-[#c9a96e]" />
                </div>
                <div>
                  <h4 className="text-sm text-[#f0ede6] mb-1 font-medium">Visit Us</h4>
                  <p className="text-[#f0ede6]/50 text-sm leading-relaxed font-light">
                    Green Valley Spices<br />
                    Chellarcovil, Anakkara PO, Idukki<br />
                    Kerala, 685512, India
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:items-end justify-center sm:text-right border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-6">
                <span className="text-[#c9a96e] text-xs font-semibold uppercase tracking-wider mb-1">Our Location</span>
                <span className="text-white/40 text-[10px] font-light">Nestled in the Western Ghats</span>
                <a
                  href="https://maps.app.goo.gl/dy4U3AxCTvqUTAbd7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 text-xs text-[#c9a96e] hover:text-[#f0ede6] transition-colors flex items-center gap-1 font-semibold"
                >
                  View on Google Maps ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
