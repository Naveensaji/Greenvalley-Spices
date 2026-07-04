import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <footer ref={ref} className="bg-[#060e08] text-white relative overflow-hidden">
      {/* Top glow line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#c9a96e]/20 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-6 relative z-10"
      >
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#c9a96e]/20 shadow-lg bg-black mb-4 flex items-center justify-center">
                <img src="/logo.jpg" alt="Green Valley Spices Logo" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-semibold text-[#f0ede6]" style={{ fontFamily: 'var(--font-heading)' }}>Green Valley Spices</h3>
              <p className="text-[#c9a96e] text-xs tracking-wide uppercase mb-2">Premium Export Quality</p>
              <a href="https://www.greenvalleyspices.in" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-[#c9a96e] transition-colors text-xs">
                www.greenvalleyspices.in
              </a>
            </div>
            <p className="text-white/30 leading-relaxed text-sm font-light mb-6">
              Premium, export-quality green cardamom and black pepper handpicked directly from the finest farmers and plantations of Idukki, Kerala.
            </p>
            <div className="flex gap-2">
              {[
                { Icon: Facebook, href: '#' },
                { Icon: Instagram, href: 'https://instagram.com/greenvalley_spices' },
                { Icon: Twitter, href: '#' },
                { Icon: Linkedin, href: '#' },
              ].map(({ Icon, href }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  target={href !== '#' ? "_blank" : undefined}
                  rel={href !== '#' ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 bg-white/[0.04] backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#c9a96e]/15 hover:border-[#c9a96e]/20 transition-all border border-white/[0.06]"
                >
                  <Icon className="w-4 h-4 text-white/40" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-medium mb-6 text-[#c9a96e] tracking-wide uppercase">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '#story' },
                { label: 'Our Products', href: '#products' },
                { label: 'Why Choose Us', href: '#' },
                { label: 'Our Team', href: '#' },
                { label: 'Testimonials', href: '#' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/30 hover:text-[#c9a96e] transition-colors flex items-center gap-2 group text-sm"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-[#c9a96e] transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-sm font-medium mb-6 text-[#c9a96e] tracking-wide uppercase">Our Products</h4>
            <ul className="space-y-4">
              <li>
                <div className="text-white/50 text-sm mb-0.5">Green Cardamom</div>
                <p className="text-white/25 text-xs">Grade A+ Export Quality</p>
              </li>
              <li>
                <div className="text-white/50 text-sm mb-0.5">Black Pepper</div>
                <p className="text-white/25 text-xs">Tellicherry Premium</p>
              </li>
              <li>
                <div className="text-white/50 text-sm mb-0.5">Custom Blends</div>
                <p className="text-white/25 text-xs">Available on Request</p>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-medium mb-6 text-[#c9a96e] tracking-wide uppercase">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#c9a96e]/50 flex-shrink-0 mt-0.5" />
                <span className="text-white/30 text-xs leading-relaxed">
                  Green valley spices,<br />
                  Chellarcovil, Anakkara PO,<br />
                  Idukki, Kerala, 685512
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#c9a96e]/50 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a href="tel:+919447082783" className="text-white/30 hover:text-[#c9a96e] transition-colors text-xs font-medium">
                    +91 94470 82783
                  </a>
                  <a href="tel:+917902829877" className="text-white/30 hover:text-[#c9a96e] transition-colors text-xs font-medium">
                    +91 79028 29877
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#c9a96e]/50 flex-shrink-0" />
                <a href="mailto:greenvalleyank@yahoo.com" className="text-white/30 hover:text-[#c9a96e] transition-colors text-xs">
                  greenvalleyank@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="py-8 border-t border-white/[0.04]">
          <div className="flex flex-wrap justify-center items-center gap-4">
            {['ISO 22000', 'USDA Organic', 'FSSAI', 'Export Excellence'].map((cert) => (
              <div key={cert} className="bg-white/[0.03] rounded-lg px-4 py-2 border border-white/[0.05]">
                <span className="text-white/30 text-[10px] font-medium tracking-wide uppercase">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/[0.04]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/20 text-xs text-center md:text-left">
              © {currentYear} Green Valley Spices. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-white/20">
              <a href="#" className="hover:text-[#c9a96e] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#c9a96e] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#c9a96e] transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom gold glow line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#c9a96e]/15 to-transparent" />
    </footer>
  );
}
