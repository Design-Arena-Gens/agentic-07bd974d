'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GiSunrise, GiSunset, GiNightSky } from 'react-icons/gi';
import { BiTime } from 'react-icons/bi';

const Timings = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const timings = [
    {
      title: 'Morning Darshan',
      malayalam: 'പ്രഭാത ദർശനം',
      time: '5:30 AM - 12:00 PM',
      icon: <GiSunrise />,
      description: 'Begin your day with divine blessings during the sacred morning hours',
      color: 'from-yellow-400 to-divine-gold',
    },
    {
      title: 'Evening Darshan',
      malayalam: 'സന്ധ്യാ ദർശനം',
      time: '5:00 PM - 8:00 PM',
      icon: <GiSunset />,
      description: 'Experience the serene atmosphere during evening prayers and rituals',
      color: 'from-orange-500 to-divine-red',
    },
    {
      title: 'Special Poojas',
      malayalam: 'പ്രത്യേക പൂജകൾ',
      time: 'By Appointment',
      icon: <GiNightSky />,
      description: 'Book advance appointments for special ceremonies and offerings',
      color: 'from-divine-red to-purple-600',
    },
  ];

  const importantDays = [
    { day: 'Fridays', malayalam: 'വെള്ളിയാഴ്ച', special: 'Dedicated to Vishnumaya' },
    { day: 'Tuesdays', malayalam: 'ചൊവ്വാഴ്ച', special: 'Special Kuttichathan Pooja' },
    { day: 'New Moon', malayalam: 'അമാവാസി', special: 'Powerful Tantric Rituals' },
    { day: 'Full Moon', malayalam: 'പൗർണമി', special: 'Extended Darshan Hours' },
  ];

  return (
    <section id="timings" ref={ref} className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-divine-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-divine-gold/5 via-transparent to-divine-red/5"></div>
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
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="w-16 h-16 bg-gradient-to-br from-divine-gold to-divine-red rounded-full flex items-center justify-center text-3xl flame-glow"
            >
              <BiTime />
            </motion.div>
          </motion.div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-divine-gold to-divine-red bg-clip-text text-transparent">
              Darshan Timings
            </span>
          </h2>
          <p className="font-malayalam text-xl text-divine-gold/80">ദർശന സമയം</p>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-divine-gold to-transparent mx-auto mt-6"></div>
        </motion.div>

        {/* Timings Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {timings.map((timing, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="card-premium p-8 rounded-2xl text-center relative overflow-hidden group"
            >
              {/* Animated Background */}
              <motion.div
                animate={{
                  opacity: [0.2, 0.4, 0.2],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
                className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${timing.color} opacity-20 blur-3xl rounded-full`}
              />

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className={`text-6xl mb-4 inline-block bg-gradient-to-br ${timing.color} bg-clip-text text-transparent`}
                >
                  {timing.icon}
                </motion.div>

                {/* Title */}
                <h3 className="font-display text-2xl font-bold text-divine-gold mb-2">
                  {timing.title}
                </h3>
                <p className="font-malayalam text-sm text-divine-red/80 mb-4">
                  {timing.malayalam}
                </p>

                {/* Time */}
                <div className={`text-2xl font-bold mb-4 bg-gradient-to-r ${timing.color} bg-clip-text text-transparent`}>
                  {timing.time}
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {timing.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Important Days */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <div className="card-premium p-8 md:p-12 rounded-2xl">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              <span className="bg-gradient-to-r from-divine-gold to-divine-red bg-clip-text text-transparent">
                Special Days & Festivals
              </span>
            </h3>
            <p className="font-malayalam text-center text-divine-gold/80 mb-8">പ്രത്യേക ദിവസങ്ങൾ</p>

            <div className="grid md:grid-cols-2 gap-6">
              {importantDays.map((day, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-start gap-4 p-4 rounded-lg bg-divine-bgLight/50 border border-divine-gold/10 hover:border-divine-gold/30 transition-all"
                >
                  <div className="text-3xl">✦</div>
                  <div className="flex-1">
                    <h4 className="font-display text-lg font-semibold text-divine-gold mb-1">
                      {day.day}
                    </h4>
                    <p className="font-malayalam text-xs text-divine-red/70 mb-2">
                      {day.malayalam}
                    </p>
                    <p className="text-sm text-gray-400">{day.special}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {/* Contact Info */}
          <div className="card-premium p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-3xl">📞</div>
              <h4 className="font-display text-xl font-semibold text-divine-gold">
                Contact for Booking
              </h4>
            </div>
            <p className="text-gray-400 text-sm mb-3">
              For advance pooja bookings and special arrangements, please contact the temple office
            </p>
            <p className="text-divine-gold font-semibold">Phone: +91 XXXXX XXXXX</p>
          </div>

          {/* Important Note */}
          <div className="card-premium p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-3xl">ℹ️</div>
              <h4 className="font-display text-xl font-semibold text-divine-gold">
                Important Note
              </h4>
            </div>
            <p className="text-gray-400 text-sm">
              Temple timings may vary on special occasions and festivals. Please confirm before visiting for specific ceremonies.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Timings;
