'use client';

import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const quickLinks = [
    { name: 'About Temple', href: '#about' },
    { name: 'History', href: '#history' },
    { name: 'Deities', href: '#deity' },
    { name: 'Services', href: '#services' },
  ];

  const services = [
    { name: 'Pooja Booking', href: '#services' },
    { name: 'Darshan Timings', href: '#timings' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <footer className="relative bg-divine-bg border-t border-divine-gold/20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255, 215, 0, 0.3) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-divine-gold to-divine-red flex items-center justify-center text-xl font-bold">
                ॐ
              </div>
              <div>
                <div className="text-divine-gold font-display font-bold text-lg">Vadakkumpuram</div>
                <div className="text-divine-red text-xs font-malayalam">വടക്കുംപുരം</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Experience divine blessings and spiritual awakening at the sacred abode of Vishnumaya Kuttichathan.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <FaHeart className="text-divine-red" />
              <span>Serving devotees with devotion</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-divine-gold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="text-gray-400 hover:text-divine-gold text-sm transition-all flex items-center gap-2"
                  >
                    <span className="text-divine-gold">›</span>
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-lg font-semibold text-divine-gold mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <motion.a
                    href={service.href}
                    whileHover={{ x: 5 }}
                    className="text-gray-400 hover:text-divine-gold text-sm transition-all flex items-center gap-2"
                  >
                    <span className="text-divine-gold">›</span>
                    {service.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg font-semibold text-divine-gold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <FaMapMarkerAlt className="text-divine-gold mt-1 flex-shrink-0" />
                <span>Vadakkumpuram, Kerala, India</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <FaPhone className="text-divine-gold flex-shrink-0" />
                <span>+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <FaEnvelope className="text-divine-gold flex-shrink-0" />
                <span className="break-all">info@vadakkumpuramtemple.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-divine-gold/30 to-transparent mb-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <span>© 2025 Vadakkumpuram Temple.</span>
            <span className="hidden md:inline">|</span>
            <span>All rights reserved.</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Made with</span>
            <motion.span
              animate={{
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="text-divine-red"
            >
              <FaHeart />
            </motion.span>
            <span>for devotees</span>
          </div>
        </div>

        {/* Divine Symbol */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 text-center"
        >
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="inline-block text-4xl text-divine-gold/30"
          >
            ॐ
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
