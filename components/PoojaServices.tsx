'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { GiFireBowl, GiTwoCoins, GiCandleFlame, GiFlowerPot, GiInfinity } from 'react-icons/gi';
import { FaPrayingHands } from 'react-icons/fa';

const PoojaServices = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedPooja, setSelectedPooja] = useState<number | null>(null);

  const poojas = [
    {
      name: 'Vishnumaya Pooja',
      malayalam: 'വിഷ്ണുമായ പൂജ',
      icon: <GiFireBowl />,
      description: 'Complete divine worship ritual for Lord Vishnumaya with all sacred offerings',
      benefits: ['Divine Protection', 'Justice in Legal Matters', 'Removal of Evil Eye', 'Success in Ventures'],
      duration: '2-3 hours',
      offerings: 'Flowers, Incense, Naivedyam, Fruits',
    },
    {
      name: 'Kuttichathan Seva',
      malayalam: 'കുട്ടിച്ചാത്താൻ സേവ',
      icon: <GiCandleFlame />,
      description: 'Special worship service for Sri Kuttichathan with traditional offerings',
      benefits: ['Wish Fulfillment', 'Protection from Enemies', 'Financial Growth', 'Energy Cleansing'],
      duration: '1-2 hours',
      offerings: 'Black Sesame, Toddy, Special Flowers, Rice',
    },
    {
      name: 'Archana',
      malayalam: 'അർച്ചന',
      icon: <GiFlowerPot />,
      description: 'Sacred chanting of divine names with flower offerings',
      benefits: ['Peace of Mind', 'Quick Blessings', 'Mental Clarity', 'Positive Energy'],
      duration: '30-45 minutes',
      offerings: 'Sacred Flowers, Tulsi Leaves',
    },
    {
      name: 'Abhishekam',
      malayalam: 'അഭിഷേകം',
      icon: <GiInfinity />,
      description: 'Sacred ritual bathing of the deity with holy waters and offerings',
      benefits: ['Deep Purification', 'Karmic Cleansing', 'Spiritual Elevation', 'Divine Grace'],
      duration: '1-2 hours',
      offerings: 'Milk, Honey, Sacred Water, Sandalwood',
    },
    {
      name: 'Ganapathi Homam',
      malayalam: 'ഗണപതി ഹോമം',
      icon: <GiFireBowl />,
      description: 'Fire ritual to Lord Ganesha for removing obstacles before major undertakings',
      benefits: ['Obstacle Removal', 'New Beginnings', 'Success Assurance', 'Prosperity'],
      duration: '2-3 hours',
      offerings: 'Sacred Fire, Ghee, Herbs, Grains',
    },
    {
      name: 'Special Offering',
      malayalam: 'പ്രത്യേക വഴിപാട്',
      icon: <GiTwoCoins />,
      description: 'Customized offerings and prayers for specific intentions and wishes',
      benefits: ['Personalized Blessings', 'Specific Intentions', 'Quick Results', 'Divine Favor'],
      duration: 'Variable',
      offerings: 'As per requirement',
    },
  ];

  return (
    <section id="services" ref={ref} className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-divine-bg via-divine-bgLight to-divine-bg">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.05 } : {}}
          transition={{ duration: 1 }}
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255, 215, 0, 0.15) 1px, transparent 0)',
            backgroundSize: '40px 40px',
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
                rotate: [0, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="w-16 h-16 bg-gradient-to-br from-divine-gold to-divine-red rounded-full flex items-center justify-center text-3xl flame-glow"
            >
              <FaPrayingHands />
            </motion.div>
          </motion.div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-divine-gold to-divine-red bg-clip-text text-transparent">
              Pooja Services
            </span>
          </h2>
          <p className="font-malayalam text-xl text-divine-gold/80">പൂജാ സേവനങ്ങൾ</p>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-divine-gold to-transparent mx-auto mt-6"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Book authentic vedic rituals performed by experienced priests with proper mantras and offerings
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {poojas.map((pooja, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              onClick={() => setSelectedPooja(selectedPooja === index ? null : index)}
              className="card-premium p-6 rounded-xl cursor-pointer group relative overflow-hidden"
            >
              {/* Background Glow */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-br from-divine-gold/10 to-divine-red/10 rounded-xl"
              />

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                  className="text-5xl text-divine-gold mb-4"
                >
                  {pooja.icon}
                </motion.div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold text-divine-gold mb-1 group-hover:text-glow transition-all">
                  {pooja.name}
                </h3>
                <p className="font-malayalam text-sm text-divine-red/80 mb-3">{pooja.malayalam}</p>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {pooja.description}
                </p>

                {/* Duration */}
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                  <span>⏱️</span>
                  <span>{pooja.duration}</span>
                </div>

                {/* Expandable Details */}
                <motion.div
                  initial={false}
                  animate={{ height: selectedPooja === index ? 'auto' : 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 border-t border-divine-gold/20 space-y-3">
                    {/* Benefits */}
                    <div>
                      <h4 className="text-xs font-semibold text-divine-gold mb-2">Benefits:</h4>
                      <ul className="space-y-1">
                        {pooja.benefits.map((benefit, idx) => (
                          <li key={idx} className="text-xs text-gray-400 flex items-start gap-2">
                            <span className="text-divine-gold">✦</span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {/* Offerings */}
                    <div>
                      <h4 className="text-xs font-semibold text-divine-gold mb-2">Offerings:</h4>
                      <p className="text-xs text-gray-400">{pooja.offerings}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Book Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-divine-gold to-divine-red text-divine-bg font-bold text-sm rounded-lg hover:shadow-lg hover:shadow-divine-gold/30 transition-all"
                >
                  Book Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <div className="card-premium p-8 md:p-12 rounded-2xl max-w-3xl mx-auto">
            <div className="text-4xl mb-4">🙏</div>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-divine-gold mb-4">
              Need Custom Pooja?
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              For personalized rituals, special occasions, or specific spiritual needs, contact our temple
              administration for custom pooja arrangements.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-3 bg-gradient-to-r from-divine-red to-red-600 text-white font-bold rounded-full hover:shadow-lg hover:shadow-divine-red/50 transition-all"
            >
              Contact Us
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PoojaServices;
