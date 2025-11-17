'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-divine-bg via-divine-bgLight to-divine-bg">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-divine-red/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-divine-gold/10 via-transparent to-transparent animate-pulse-slow"></div>
      </div>

      {/* Divine Light Rays */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, rotate: i * 60 }}
            animate={{ opacity: [0.1, 0.3, 0.1], rotate: i * 60 }}
            transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
            className="absolute top-1/2 left-1/2 w-1 h-full bg-gradient-to-b from-divine-gold/50 to-transparent"
            style={{ transformOrigin: 'top center' }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Divine Symbol */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, type: 'spring' }}
          className="mb-8 inline-block"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="w-32 h-32 border-4 border-divine-gold/30 rounded-full absolute -inset-4"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="w-24 h-24 border-4 border-divine-red/30 rounded-full absolute -inset-2"
            />
            <div className="w-20 h-20 bg-gradient-to-br from-divine-gold to-divine-red rounded-full flex items-center justify-center text-5xl flame-glow relative z-10">
              ॐ
            </div>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-4"
        >
          <span className="bg-gradient-to-r from-divine-gold via-yellow-400 to-divine-gold bg-clip-text text-transparent animate-glow">
            Vadakkumpuram
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-6"
        >
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-semibold mb-2">
            <span className="bg-gradient-to-r from-divine-red via-red-500 to-divine-red bg-clip-text text-transparent text-glow-red">
              Vishnumaya Kuttichathan
            </span>
          </h2>
          <p className="font-malayalam text-2xl md:text-3xl text-divine-gold/90">
            വിഷ്ണുമായ കുട്ടിച്ചാത്താൻ ക്ഷേത്രം
          </p>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed"
        >
          Experience the divine power and eternal blessings of Lord Vishnumaya Kuttichathan.
          A sacred temple of miracles, protection, and spiritual awakening.
        </motion.p>

        {/* Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="w-64 h-1 bg-gradient-to-r from-transparent via-divine-gold to-transparent mx-auto mb-8"
        />

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#services"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 215, 0, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-divine-gold to-yellow-500 text-divine-bg font-bold text-lg rounded-full shadow-lg hover:shadow-divine-gold/50 transition-all"
          >
            Book Pooja Online
          </motion.a>
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-transparent border-2 border-divine-gold text-divine-gold font-bold text-lg rounded-full hover:bg-divine-gold/10 transition-all"
          >
            Explore Temple
          </motion.a>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-divine-gold rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-divine-gold rounded-full"
            />
          </div>
        </motion.div>
      </div>

      {/* Divine Aura Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-divine-gold/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-divine-red/20 rounded-full blur-3xl"
        />
      </div>
    </section>
  );
};

export default Hero;
