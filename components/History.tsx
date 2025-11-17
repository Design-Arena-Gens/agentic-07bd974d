'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GiScrollUnfurled, GiCrystalBall, GiAncientColumns } from 'react-icons/gi';

const History = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const timeline = [
    {
      period: 'Ancient Origins',
      description: 'The temple\'s foundation dates back centuries, rooted in sacred tantric traditions and divine manifestations witnessed by ancient sages.',
      icon: <GiAncientColumns />,
    },
    {
      period: 'Divine Revelations',
      description: 'Through generations, devotees experienced miraculous interventions and divine protection, establishing the temple\'s reputation for spiritual power.',
      icon: <GiCrystalBall />,
    },
    {
      period: 'Living Legacy',
      description: 'Today, the temple continues its sacred mission, preserving ancient rituals while serving thousands of devotees seeking divine blessings.',
      icon: <GiScrollUnfurled />,
    },
  ];

  return (
    <section id="history" ref={ref} className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-divine-bg via-divine-bgLight to-divine-bg">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-divine-red/10 via-transparent to-transparent"></div>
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
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ duration: 0.8, type: 'spring' }}
            className="inline-block mb-4"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-divine-red to-divine-gold rounded-full flex items-center justify-center text-3xl flame-glow">
              <GiScrollUnfurled />
            </div>
          </motion.div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-divine-red to-divine-gold bg-clip-text text-transparent">
              Temple History
            </span>
          </h2>
          <p className="font-malayalam text-xl text-divine-gold/80">ക്ഷേത്ര ചരിത്രം</p>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-divine-red to-transparent mx-auto mt-6"></div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-divine-gold via-divine-red to-divine-gold transform -translate-x-1/2"></div>

          <div className="space-y-16">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative grid lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 0 ? 'lg:text-right' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12 lg:col-start-2'}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="card-premium p-8 rounded-2xl"
                  >
                    <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
                      <div className="text-4xl text-divine-gold">{item.icon}</div>
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-divine-gold">
                        {item.period}
                      </h3>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-lg">
                      {item.description}
                    </p>
                  </motion.div>
                </div>

                {/* Timeline Dot */}
                <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    className="relative"
                  >
                    <motion.div
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.5,
                      }}
                      className="absolute inset-0 w-6 h-6 bg-divine-gold rounded-full"
                    />
                    <div className="w-6 h-6 bg-gradient-to-br from-divine-gold to-divine-red rounded-full border-4 border-divine-bg flame-glow relative z-10"></div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="card-premium p-8 md:p-12 rounded-2xl max-w-4xl mx-auto">
            <div className="text-6xl text-divine-gold mb-6">🕉️</div>
            <p className="font-display text-2xl md:text-3xl text-divine-gold italic mb-4">
              "A temple where the past whispers to the present, and divine grace flows through eternity"
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-divine-gold to-transparent mx-auto"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default History;
