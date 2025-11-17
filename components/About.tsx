'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GiTempleGate, GiIndianPalace, GiFireBowl } from 'react-icons/gi';
import { FaPrayingHands } from 'react-icons/fa';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const features = [
    {
      icon: <GiTempleGate className="text-5xl" />,
      title: 'Ancient Heritage',
      description: 'A temple steeped in centuries of divine tradition and spiritual wisdom',
    },
    {
      icon: <GiFireBowl className="text-5xl" />,
      title: 'Sacred Rituals',
      description: 'Authentic vedic ceremonies performed with devotion and precision',
    },
    {
      icon: <FaPrayingHands className="text-5xl" />,
      title: 'Divine Blessings',
      description: 'Experience the protective power and grace of Lord Vishnumaya',
    },
    {
      icon: <GiIndianPalace className="text-5xl" />,
      title: 'Holy Sanctuary',
      description: 'A sacred space for spiritual awakening and divine connection',
    },
  ];

  return (
    <section id="about" ref={ref} className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-divine-bg via-divine-bgLight to-divine-bg"></div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 0.1, scale: 1 } : {}}
        transition={{ duration: 1 }}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-divine-gold rounded-full blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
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
            <div className="w-16 h-16 bg-gradient-to-br from-divine-gold to-divine-red rounded-full flex items-center justify-center text-3xl flame-glow">
              ॐ
            </div>
          </motion.div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-divine-gold to-divine-red bg-clip-text text-transparent">
              About the Temple
            </span>
          </h2>
          <p className="font-malayalam text-xl text-divine-gold/80">ക്ഷേത്രത്തെക്കുറിച്ച്</p>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-divine-gold to-transparent mx-auto mt-6"></div>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="card-premium p-8 rounded-2xl">
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-divine-gold mb-6">
                The Sacred Abode of Divine Power
              </h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Vadakkumpuram Vishnumaya Kuttichathan Temple stands as a beacon of divine energy,
                  attracting devotees from across the land seeking blessings, protection, and
                  spiritual guidance.
                </p>
                <p>
                  Lord Vishnumaya, the divine protector and powerful deity, resides here in all His
                  glory. The temple is renowned for its miraculous powers and the transformative
                  spiritual experiences of countless devotees.
                </p>
                <p>
                  Kuttichathan, known for His fierce protection and ability to fulfill sincere
                  devotees' wishes, manifests His divine presence through sacred rituals and
                  ancient traditions preserved through generations.
                </p>
                <p className="text-divine-gold font-semibold pt-4">
                  "Where faith meets divine power, and miracles become reality"
                </p>
              </div>
            </div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative aspect-square">
              {/* Animated Rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 border-4 border-divine-gold/30 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-8 border-4 border-divine-red/30 rounded-full"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-16 border-4 border-divine-gold/20 rounded-full"
              />

              {/* Center Divine Symbol */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="text-9xl bg-gradient-to-br from-divine-gold to-divine-red bg-clip-text text-transparent flame-glow"
                >
                  ॐ
                </motion.div>
              </div>

              {/* Orbiting Elements */}
              {[0, 120, 240].map((angle, index) => (
                <motion.div
                  key={index}
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 15 + index * 5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute inset-0"
                  style={{ transformOrigin: 'center' }}
                >
                  <div
                    className="absolute w-4 h-4 bg-gradient-to-r from-divine-gold to-divine-red rounded-full"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: `rotate(${angle}deg) translateX(180px)`,
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="card-premium p-6 rounded-xl text-center group cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="text-divine-gold mb-4 inline-block"
              >
                {feature.icon}
              </motion.div>
              <h4 className="font-display text-xl font-semibold text-divine-gold mb-3 group-hover:text-glow transition-all">
                {feature.title}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
