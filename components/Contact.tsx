'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaFacebook, FaInstagram } from 'react-icons/fa';
import { GiIndianPalace } from 'react-icons/gi';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      title: 'Temple Address',
      detail: 'Vadakkumpuram, Kerala, India',
      malayalam: 'വടക്കുംപുരം, കേരളം',
    },
    {
      icon: <FaPhone />,
      title: 'Phone',
      detail: '+91 XXXXX XXXXX',
      malayalam: 'ഫോൺ',
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      detail: 'info@vadakkumpuramtemple.in',
      malayalam: 'ഇമെയിൽ',
    },
  ];

  const socialLinks = [
    { icon: <FaWhatsapp />, name: 'WhatsApp', color: 'hover:text-green-500' },
    { icon: <FaFacebook />, name: 'Facebook', color: 'hover:text-blue-500' },
    { icon: <FaInstagram />, name: 'Instagram', color: 'hover:text-pink-500' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" ref={ref} className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-divine-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-divine-gold/5 via-transparent to-divine-red/5"></div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.05 } : {}}
          transition={{ duration: 1 }}
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(220, 20, 60, 0.1) 1px, transparent 0)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, type: 'spring' }}
            className="inline-block mb-4"
          >
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-16 h-16 bg-gradient-to-br from-divine-gold to-divine-red rounded-full flex items-center justify-center text-3xl flame-glow"
            >
              <GiIndianPalace />
            </motion.div>
          </motion.div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-divine-gold to-divine-red bg-clip-text text-transparent">
              Contact Us
            </span>
          </h2>
          <p className="font-malayalam text-xl text-divine-gold/80">ബന്ധപ്പെടുക</p>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-divine-gold to-transparent mx-auto mt-6"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="card-premium p-6 rounded-xl flex items-start gap-4"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl text-divine-gold"
                  >
                    {info.icon}
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-semibold text-divine-gold mb-1">
                      {info.title}
                    </h3>
                    <p className="font-malayalam text-xs text-divine-red/70 mb-2">
                      {info.malayalam}
                    </p>
                    <p className="text-gray-300">{info.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="card-premium p-6 rounded-xl"
            >
              <h3 className="font-display text-xl font-semibold text-divine-gold mb-4 flex items-center gap-2">
                <FaMapMarkerAlt />
                Find Us
              </h3>
              <div className="aspect-video bg-gradient-to-br from-divine-gold/20 to-divine-red/20 rounded-lg flex items-center justify-center relative overflow-hidden">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="text-6xl text-divine-gold/30"
                >
                  📍
                </motion.div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-divine-bg/90 backdrop-blur-sm border border-divine-gold/30 text-divine-gold font-semibold rounded-lg hover:bg-divine-gold/10 transition-all"
                  >
                    Open in Maps
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="card-premium p-6 rounded-xl"
            >
              <h3 className="font-display text-xl font-semibold text-divine-gold mb-4">
                Connect With Us
              </h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className={`text-4xl text-gray-400 ${social.color} transition-colors`}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="card-premium p-8 rounded-2xl">
              <h3 className="font-display text-2xl font-bold text-divine-gold mb-2">
                Send Us a Message
              </h3>
              <p className="font-malayalam text-divine-red/80 mb-6">സന്ദേശം അയയ്ക്കുക</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-divine-bgLight border border-divine-gold/20 rounded-lg text-white placeholder-gray-500 focus:border-divine-gold focus:outline-none focus:ring-2 focus:ring-divine-gold/20 transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-divine-bgLight border border-divine-gold/20 rounded-lg text-white placeholder-gray-500 focus:border-divine-gold focus:outline-none focus:ring-2 focus:ring-divine-gold/20 transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-divine-bgLight border border-divine-gold/20 rounded-lg text-white placeholder-gray-500 focus:border-divine-gold focus:outline-none focus:ring-2 focus:ring-divine-gold/20 transition-all"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-divine-bgLight border border-divine-gold/20 rounded-lg text-white placeholder-gray-500 focus:border-divine-gold focus:outline-none focus:ring-2 focus:ring-divine-gold/20 transition-all resize-none"
                    placeholder="Your message or inquiry..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(255, 215, 0, 0.4)' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-gradient-to-r from-divine-gold to-divine-red text-divine-bg font-bold text-lg rounded-lg shadow-lg hover:shadow-divine-gold/50 transition-all"
                >
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="card-premium p-6 rounded-xl max-w-2xl mx-auto">
            <p className="text-gray-400 text-sm">
              🙏 Our temple office is open from 9:00 AM to 6:00 PM on all days. For urgent matters or emergency pooja bookings, please call directly.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
