'use client';

import Hero from '@/components/Hero';
import About from '@/components/About';
import History from '@/components/History';
import Deity from '@/components/Deity';
import PoojaServices from '@/components/PoojaServices';
import Timings from '@/components/Timings';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingParticles from '@/components/FloatingParticles';

export default function Home() {
  return (
    <main className="relative">
      <FloatingParticles />
      <Navbar />
      <Hero />
      <About />
      <History />
      <Deity />
      <PoojaServices />
      <Timings />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
