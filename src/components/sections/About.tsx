'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { AnimatedButton } from '@/components/ui/AnimatedButton';

const features = [
  {
    icon: '🌊',
    title: 'Arabian Sea Catch',
    description: 'All our seafood is sourced from the pristine waters of the Arabian Sea (FAO 51).',
  },
  {
    icon: '❄️',
    title: 'Flash Frozen',
    description: 'State-of-the-art freezing technology preserves freshness and quality.',
  },
  {
    icon: '✅',
    title: 'Quality Assured',
    description: 'Strict quality control at every step from catch to delivery.',
  },
  {
    icon: '🚢',
    title: 'Global Shipping',
    description: 'We export to China, Thailand, Malaysia, Indonesia, Middle East, and more.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="about" className="section-padding bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#2DD4BF] font-semibold text-sm tracking-wider uppercase"
          >
            About Us
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-black text-[#0A1628] mt-4 mb-6">
            Leading Seafood Supplier
            <br />
            <span className="gradient-text">Since 2000</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Ajwa Foods Enterprises is a leading frozen seafood supplier from Pakistan. 
            We offer all kind of frozen seafood catch from Arabian Sea FAO 51. Our export mainly covers Asian and Middle East countries, fulfilling our customer's requirements with excellence.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden">
              <div className="aspect-[4/3] relative bg-gradient-to-br from-[#1E3A5F] to-[#2DD4BF]">
                <Image
                  src="https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/ribbonfish.jpg"
                  alt="Quality Seafood"
                  fill
                  className="object-cover opacity-90"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                   <div className="text-center p-8 backdrop-blur-sm bg-white/10 rounded-2xl border border-white/20">
                    <p className="text-white text-3xl font-bold mb-2">25+ Years</p>
                    <p className="text-white/90 font-medium">Of Excellence</p>
                   </div>
                </div>
              </div>
            </div>
            
            {/* Experience Badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: 'spring' }}
              className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-[#0A1628] text-white flex flex-col items-center justify-center shadow-2xl"
            >
              <span className="text-4xl font-black">25+</span>
              <span className="text-xs text-[#2DD4BF]">YEARS</span>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-[#0A1628] mb-4">
              Your Trusted Partner in Frozen Seafood
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Since our establishment in 2000, we have been committed to providing the highest quality 
              frozen seafood products. We export to many countries including Thailand, China, Malaysia, 
              Indonesia, Middle-East, Sri-Lanka, Bangladesh, and others. Our main focus is to fulfill 
              our customer’s requirements with precision and quality.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                'Premium quality frozen fish and shellfish',
                'Competitive pricing and flexible order quantities',
                'Reliable shipping to global destinations',
                'Experienced team with industry expertise',
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-[#2DD4BF]/20 text-[#2DD4BF] flex items-center justify-center text-sm">
                    ✓
                  </span>
                  <span className="text-gray-700">{item}</span>
                </motion.div>
              ))}
            </div>

            <AnimatedButton href="#contact" className="inline-block">
              Get In Touch
            </AnimatedButton>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 rounded-xl bg-[#E0F2FE] flex items-center justify-center text-3xl mb-4">
                {feature.icon}
              </div>
              <h4 className="text-lg font-bold text-[#0A1628] mb-2">{feature.title}</h4>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
