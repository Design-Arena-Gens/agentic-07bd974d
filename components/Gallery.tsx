'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { GiPhotoCamera } from 'react-icons/gi';

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryItems = [
    {
      title: 'Temple Entrance',
      malayalam: 'ക്ഷേത്ര പ്രവേശനം',
      description: 'The divine gateway adorned with sacred symbols',
      gradient: 'from-divine-gold/80 to-divine-red/80',
    },
    {
      title: 'Main Sanctum',
      malayalam: 'ശ്രീകോവിൽ',
      description: 'The holy sanctum sanctorum of Lord Vishnumaya',
      gradient: 'from-divine-red/80 to-purple-600/80',
    },
    {
      title: 'Evening Aarti',
      malayalam: 'സന്ധ്യാ ആരതി',
      description: 'The mesmerizing evening prayer ceremony',
      gradient: 'from-orange-500/80 to-divine-red/80',
    },
    {
      title: 'Pooja Rituals',
      malayalam: 'പൂജാ കർമങ്ങൾ',
      description: 'Sacred rituals performed with devotion',
      gradient: 'from-divine-gold/80 to-yellow-500/80',
    },
    {
      title: 'Festival Celebration',
      malayalam: 'ഉത്സവ ആഘോഷം',
      description: 'Grand temple festivals with divine splendor',
      gradient: 'from-divine-red/80 to-pink-600/80',
    },
    {
      title: 'Sacred Offerings',
      malayalam: 'വഴിപാടുകൾ',
      description: 'Traditional offerings to the divine deities',
      gradient: 'from-divine-gold/80 to-divine-red/80',
    },
  ];

  return (
    <section id="gallery" ref={ref} className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-divine-bg via-divine-bgLight to-divine-bg"></div>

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
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-16 h-16 bg-gradient-to-br from-divine-gold to-divine-red rounded-full flex items-center justify-center text-3xl flame-glow"
            >
              <GiPhotoCamera />
            </motion.div>
          </motion.div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-divine-gold to-divine-red bg-clip-text text-transparent">
              Temple Gallery
            </span>
          </h2>
          <p className="font-malayalam text-xl text-divine-gold/80">ചിത്രശാല</p>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-divine-gold to-transparent mx-auto mt-6"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Glimpses of divine beauty and sacred moments from Vadakkumpuram Temple
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              onClick={() => setSelectedImage(selectedImage === index ? null : index)}
              className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group"
            >
              {/* Placeholder Image with Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                <motion.div
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="text-8xl opacity-30"
                >
                  ॐ
                </motion.div>
              </div>

              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-t from-divine-bg via-divine-bg/80 to-transparent flex flex-col justify-end p-6 transition-opacity duration-300"
              >
                <h3 className="font-display text-xl font-bold text-divine-gold mb-2">
                  {item.title}
                </h3>
                <p className="font-malayalam text-sm text-divine-red/80 mb-2">
                  {item.malayalam}
                </p>
                <p className="text-gray-300 text-sm">
                  {item.description}
                </p>
              </motion.div>

              {/* Border Effect */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 border-2 border-divine-gold/50 rounded-xl pointer-events-none"
              />

              {/* Shine Effect */}
              <motion.div
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="card-premium p-8 rounded-2xl max-w-3xl mx-auto">
            <div className="text-4xl mb-4">📸</div>
            <h3 className="font-display text-2xl font-bold text-divine-gold mb-4">
              Share Your Divine Moments
            </h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              Have beautiful pictures from your temple visit? We would love to feature them in our gallery.
              Share your spiritual journey with fellow devotees.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-divine-gold to-divine-red text-divine-bg font-bold rounded-full hover:shadow-lg hover:shadow-divine-gold/30 transition-all"
            >
              Submit Photos
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
