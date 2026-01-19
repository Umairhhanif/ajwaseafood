'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { AnimatedButton } from '@/components/ui/AnimatedButton';

// Dynamically import 3D scene to avoid SSR issues
const HeroCanvas = dynamic(
  () => import('@/components/3d/Scene').then((mod) => mod.HeroCanvas),
  { ssr: false }
);

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#E0F2FE] via-[#F8FAFC] to-[#E0F2FE]"
    >
      {/* 3D Background */}
      <HeroCanvas />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-[#2DD4BF]/10 text-[#1E3A5F] px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse" />
              Since 2000 • FAO 51 Arabian Sea
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black text-[#0A1628] leading-tight mb-6"
            >
              Leading Frozen{' '}
              <span className="gradient-text">Seafood Supplier</span>
              <br />
              From{' '}
              <span className="text-[#2DD4BF]">Pakistan</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed"
            >
              Ajwa Foods Enterprises is a leading frozen seafood supplier from Pakistan. 
              We offer premium quality catch including fish, shellfish, shrimps, and squid 
              to customers worldwide.
            </motion.p>

            <div className="flex flex-wrap gap-4">
              <AnimatedButton href="#products">
                Explore Products
              </AnimatedButton>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Contact Us
              </motion.a>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200"
            >
              {[
                { value: '25+', label: 'Years Experience' },
                { value: '8+', label: 'Export Countries' },
                { value: '50+', label: 'Product Types' },
              ].map((stat, index) => (
                <div key={index}>
                  <div className="text-3xl font-black text-[#1E3A5F]">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Featured Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative">
                <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl"
              >
                <div className="aspect-[4/5] relative bg-gradient-to-br from-[#1E3A5F] to-[#0A1628]">
                  <Image 
                    src="https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/bsc.jpg"
                    alt="Blue Swimming Crab"
                    fill
                    className="object-cover opacity-80 hover:opacity-100 transition-opacity duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-transparent to-transparent flex flex-col justify-end p-8">
                     <p className="text-white text-xl font-semibold">Premium Quality</p>
                     <p className="text-[#2DD4BF]">Fresh from the Sea</p>
                  </div>
                </div>
                
                {/* Overlay Gradient */}
                {/* <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/50 to-transparent" /> */}
              </motion.div>

              {/* Floating Product Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                whileHover={{ y: -5 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-4"
              >
                <div className="w-16 h-16 rounded-xl bg-[#E0F2FE] flex items-center justify-center text-3xl">
                  🦀
                </div>
                <div>
                  <p className="font-bold text-[#0A1628]">Blue Swimming Crab</p>
                  <p className="text-sm text-[#2DD4BF]">Best Seller</p>
                </div>
              </motion.div>

              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-[#2DD4BF] text-white flex flex-col items-center justify-center shadow-lg animate-pulse-glow"
              >
                <span className="text-2xl font-black">100%</span>
                <span className="text-xs">Natural</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg
          className="relative block w-full h-20"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            fill="#F8FAFC"
          />
        </svg>
      </div>
    </section>
  );
}
