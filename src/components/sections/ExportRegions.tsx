'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

// Dynamically import 3D globe to avoid SSR issues
const GlobeCanvas = dynamic(
  () => import('@/components/3d/Scene').then((mod) => mod.GlobeCanvas),
  { ssr: false }
);

const exportCountries = [
  { name: 'China', flag: '🇨🇳', products: 'Squid, Crab, Fish' },
  { name: 'Thailand', flag: '🇹🇭', products: 'Shrimps, Fish' },
  { name: 'Malaysia', flag: '🇲🇾', products: 'Shellfish, Squid' },
  { name: 'Indonesia', flag: '🇮🇩', products: 'Fish, Shrimps' },
  { name: 'Middle East', flag: '🇦🇪', products: 'Premium Fish' },
  { name: 'Sri Lanka', flag: '🇱🇰', products: 'Fish, Shrimps' },
  { name: 'Bangladesh', flag: '🇧🇩', products: 'Fish, Cuttlefish' },
];

export default function ExportRegions() {
  return (
    <section id="exports" className="section-padding bg-[#0A1628] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-[#2DD4BF] font-semibold text-sm tracking-wider uppercase">
            Global Reach
          </span>
          <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6">
            We Export
            <br />
            <span className="text-[#2DD4BF]">Worldwide</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Our frozen seafood products reach customers across Asia and the Middle East, 
            ensuring fresh quality delivery to every destination.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <GlobeCanvas />
            
            {/* Pakistan Origin Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#2DD4BF] flex items-center justify-center mx-auto mb-2 animate-pulse-glow">
                <span className="text-3xl">🇵🇰</span>
              </div>
              <p className="text-sm font-semibold text-white">Pakistan</p>
              <p className="text-xs text-[#2DD4BF]">Origin</p>
            </motion.div>
          </motion.div>

          {/* Export Countries List */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold mb-6">Export Destinations</h3>
            
            {exportCountries.map((country, index) => (
              <motion.div
                key={country.name}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span className="text-3xl">{country.flag}</span>
                <div className="flex-1">
                  <h4 className="font-semibold text-white">{country.name}</h4>
                  <p className="text-sm text-gray-400">{country.products}</p>
                </div>
                <motion.span
                  whileHover={{ x: 5 }}
                  className="text-[#2DD4BF]"
                >
                  →
                </motion.span>
              </motion.div>
            ))}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 mt-8 border-t border-white/10">
              {[
                { value: '8+', label: 'Countries' },
                { value: '100+', label: 'Shipments/Year' },
                { value: '1000+', label: 'Tons Exported' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-black text-[#2DD4BF]">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
