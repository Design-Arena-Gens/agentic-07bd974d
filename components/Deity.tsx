'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GiFireSpellCast, GiShieldBash, GiMagicSwirl, GiCrownedSkull } from 'react-icons/gi';

const Deity = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const deities = [
    {
      name: 'Lord Vishnumaya',
      malayalam: 'വിഷ്ണുമായ',
      description: 'The fierce and protective manifestation of divine energy, Vishnumaya stands as the guardian deity who dispels darkness and grants protection to devotees. Known for swift justice and miraculous interventions.',
      powers: ['Divine Protection', 'Justice & Truth', 'Removal of Obstacles', 'Spiritual Awakening'],
      icon: <GiFireSpellCast className="text-6xl" />,
      color: 'from-divine-gold to-yellow-500',
    },
    {
      name: 'Sri Kuttichathan',
      malayalam: 'കുട്ടിച്ചാത്താൻ',
      description: 'The powerful deity known for fulfilling sincere wishes and offering fierce protection. Kuttichathan is revered for His ability to remove negative energies and bestow prosperity upon devoted followers.',
      powers: ['Wish Fulfillment', 'Protection from Evil', 'Prosperity & Success', 'Energy Cleansing'],
      icon: <GiCrownedSkull className="text-6xl" />,
      color: 'from-divine-red to-red-600',
    },
  ];

  return (
    <section id="deity" ref={ref} className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-divine-bg">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.1 } : {}}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNGRkQ3MDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"
        ></motion.div>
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
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-16 h-16 bg-gradient-to-br from-divine-gold to-divine-red rounded-full flex items-center justify-center text-3xl flame-glow"
            >
              <GiMagicSwirl />
            </motion.div>
          </motion.div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-divine-gold via-divine-red to-divine-gold bg-clip-text text-transparent">
              The Divine Deities
            </span>
          </h2>
          <p className="font-malayalam text-xl text-divine-gold/80">ദേവതകൾ</p>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-divine-gold to-transparent mx-auto mt-6"></div>
        </motion.div>

        {/* Deities Grid */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-16">
          {deities.map((deity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="card-premium p-8 rounded-2xl relative overflow-hidden group"
            >
              {/* Background Glow */}
              <motion.div
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
                className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${deity.color} opacity-20 blur-3xl rounded-full`}
              />

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                  className={`text-transparent bg-gradient-to-br ${deity.color} bg-clip-text mb-6 inline-block`}
                >
                  {deity.icon}
                </motion.div>

                {/* Name */}
                <h3 className={`font-display text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r ${deity.color} bg-clip-text text-transparent`}>
                  {deity.name}
                </h3>
                <p className="font-malayalam text-xl text-divine-gold/80 mb-6">{deity.malayalam}</p>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed mb-6">
                  {deity.description}
                </p>

                {/* Powers */}
                <div className="space-y-3">
                  <h4 className="font-display text-lg font-semibold text-divine-gold flex items-center gap-2">
                    <GiShieldBash className="text-xl" />
                    Divine Powers
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {deity.powers.map((power, powerIndex) => (
                      <motion.div
                        key={powerIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: index * 0.2 + powerIndex * 0.1 }}
                        whileHover={{ x: 5 }}
                        className="flex items-start gap-2 text-sm text-gray-400"
                      >
                        <span className={`text-lg bg-gradient-to-r ${deity.color} bg-clip-text text-transparent`}>✦</span>
                        <span>{power}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hover Border Effect */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className={`absolute inset-0 border-2 border-transparent bg-gradient-to-r ${deity.color} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity`}
                style={{ padding: '2px' }}
              />
            </motion.div>
          ))}
        </div>

        {/* Divine Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="card-premium p-8 md:p-12 rounded-2xl max-w-4xl mx-auto relative overflow-hidden">
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-divine-gold/10 to-divine-red/10 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                rotate: -360,
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute -bottom-20 -left-20 w-64 h-64 bg-gradient-to-br from-divine-red/10 to-divine-gold/10 rounded-full blur-3xl"
            />

            <div className="relative z-10">
              <div className="text-5xl mb-4">🕉️</div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-divine-gold mb-4">
                Surrender with Faith
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-4">
                Come with an open heart and sincere devotion. The divine powers of Vishnumaya and Kuttichathan
                manifest for those who seek with pure intentions and unwavering faith.
              </p>
              <p className="font-malayalam text-divine-red/80 text-xl">
                വിശ്വാസത്തോടെ സമർപ്പിക്കുക
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Deity;
