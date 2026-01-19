'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatedButton } from '@/components/ui/AnimatedButton';

const categories = ['All', 'Fish', 'Shellfish', 'Shrimps', 'Squid'];

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  scientificName?: string;
  sizes?: string;
  processing?: string;
  origin?: string;
}

const products: Product[] = [
  // Fish
  { id: 1, name: 'Ribbonfish', category: 'Fish', description: 'Premium quality ribbonfish, frozen fresh', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/ribbonfish.jpg', scientificName: 'Trichiurus Lepturus', sizes: 'U/3, 2/4, 4/6, 6/8 pcs per kg', processing: 'IQF Frozen Whole Round', origin: 'Pakistan' },
  { id: 2, name: 'Indian Mackerel', category: 'Fish', description: 'Fresh Indian mackerel', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/indianmackerel.jpg', scientificName: 'Rastrelliger Kanagurta', sizes: 'U/3, 2/4, 4/6, 6/8, 8/10, 10/12, 12/15 pcs per kg', processing: 'IQF Frozen Whole Round', origin: 'Pakistan' },
  { id: 3, name: 'Sardine', category: 'Fish', description: 'High-quality sardines (Gulf)', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/sardinegulf.jpg', scientificName: 'Sardinella Longiceps', sizes: '8/10, 10/12, 12/15, 16/20 pcs per kg', processing: 'IQF Frozen Whole Round', origin: 'Pakistan' },
  { id: 4, name: 'Croaker', category: 'Fish', description: 'Tiger croaker (TT Croaker)', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/tigercroaker.jpg', scientificName: 'Otolithes Ruber', sizes: 'All Sizes', processing: 'IQF Frozen Whole Round', origin: 'Pakistan' },
  { id: 5, name: 'Silver Pomfret', category: 'Fish', description: 'Prized silver pomfret', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/silverpomfret-300x300.jpg', scientificName: 'Pampus Argenteus', sizes: '200/300, 300/500, 500/700, 700/1000, 1000/Up gm', processing: 'IQF IWP Frozen Whole Round', origin: 'Pakistan' },
  { id: 6, name: 'Black Pomfret', category: 'Fish', description: 'Premium black pomfret', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/blackpomfret-300x300.jpg', scientificName: 'Parastromateus Niger', sizes: '200/300, 300/500, 500/700, 700/1000, 1000/Up gm', processing: 'IQF Frozen Whole Round', origin: 'Pakistan' },
  { id: 7, name: 'Mahi Mahi', category: 'Fish', description: 'FROZEN MAHI MAHI FISH OMAN ORIGIN', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/mahimahigulf-300x300.jpg', sizes: '1000/2000, 2000/4000, 4000gm/Up', processing: 'Frozen Whole Round', origin: 'Gulf / Oman' },
  { id: 8, name: 'Catfish', category: 'Fish', description: 'Frozen catfish available', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/catfish-300x300.jpg', scientificName: 'Arius Polystaphylodon', sizes: '300/500 to 3000gm/Up', processing: 'IQF Frozen', origin: 'Pakistan' },
  { id: 9, name: 'Cuttlefish', category: 'Fish', description: 'Cuttlefish (Gulf)', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/cuttlefishgulf.jpg', scientificName: 'Sepia Sp', sizes: 'U/50 to 1000gm/Up', processing: 'Whole Round Block Frozen', origin: 'Pakistan / Gulf' },
  { id: 10, name: 'Japanese Thread Fin Bream', category: 'Fish', description: 'Premium quality', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/jtbwr-300x300.jpg', scientificName: 'Nemipterus Japonicus', sizes: '200/300, 300/500, 500/700, 700/1000, 1000/Up gm', processing: 'IQF Frozen Whole Round', origin: 'Pakistan' },
  { id: 11, name: 'Yellow Tail Scad', category: 'Fish', description: 'Frozen Yellow Tail Scad', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/ytscad-300x300.jpg', scientificName: 'Atule Mate', sizes: 'U/5, 2/4, 4/6, 6/8 pcs per kg', processing: 'IQF Frozen', origin: 'Pakistan' },
  { id: 12, name: 'Tuna', category: 'Fish', description: 'High grade Yellow Fin Tuna', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/yftunagulf-300x300.jpg', sizes: '5/10, 10/20, 20/30, 30kg/Up', processing: 'Frozen Whole Round / Loins', origin: 'Gulf / Oman' },
  
  // Shellfish
  { id: 13, name: 'Blue Swimming Crab', category: 'Shellfish', description: 'Premium blue swimming crab', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/bsc.jpg', scientificName: 'Portunus Pelagicus', sizes: '50/100, 100/150, 150/200, 200/300, 300/500 gm/pc', processing: 'IQF W/R, IW Rubberband, Half Cut', origin: 'Pakistan' },
  { id: 14, name: 'Three Spot Crab', category: 'Shellfish', description: 'Frozen Three Spot Crab', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/3sc.jpg', scientificName: 'Portunus Sanguinolentus', sizes: '50/100, 100/150, 150/200, 200/300, 300/400 gm/pc', processing: 'Frozen Whole Round', origin: 'Pakistan' },
  { id: 15, name: 'Topshell', category: 'Shellfish', description: 'Frozen Cooked Topshell 花螺', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/topshell-300x300.jpg', scientificName: 'Babylonia Spp', sizes: '10/20 to 80/120 pcs/kg', processing: 'IQF, Sands Free', origin: 'Pakistan' },
  { id: 16, name: 'Razor Clam', category: 'Shellfish', description: 'Razor Clam Shell', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/razorshell-300x300.jpg', scientificName: 'Solen Truncatus', sizes: '6/8, 8/10, 10/12, 12/Up pcs/kg', processing: 'IQF, Sands Free', origin: 'Pakistan' },
  
  // Shrimps
  { id: 17, name: 'PUD Shrimp', category: 'Shrimps', description: 'Peeled Undeveined shrimps', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/pud.jpg', sizes: '21/25, 26/30, 31/40, 41/50, 51/60, 61/70 count', processing: 'Peeled Undeveined (PUD)', origin: 'Pakistan' },
  { id: 18, name: 'HOSO Shrimp', category: 'Shrimps', description: 'Head-on Shell-on shrimps', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/hosowhite-300x300.jpg', sizes: '10/20, 16/20, 21/25, 26/30, 31/40, 41/50 count', processing: 'Head On Shell On (HOSO)', origin: 'Pakistan' },
  { id: 19, name: 'HLSO Shrimp', category: 'Shrimps', description: 'Headless Shell-on shrimps', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/hlwhite-300x300.jpg', sizes: '16/20, 21/25, 26/30, 31/40, 41/50, 51/60 count', processing: 'Headless Shell On (HLSO)', origin: 'Pakistan' },
  
  // Squid & Others
  { id: 20, name: 'Loligo Squid', category: 'Squid', description: 'Frozen Whole Round Loligo Squid (Big Sizes)', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/loligosquid.jpg', scientificName: 'Loligo Duvauceli', sizes: 'U/3, 3/6, 6/10, 10/20, 20/40, 40/60, 60/80 pcs/kg', processing: 'Whole Round Block Frozen', origin: 'Pakistan' },
  { id: 21, name: 'Octopus', category: 'Squid', description: 'Fresh frozen octopus', image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/octopus.jpg', scientificName: 'Vulgaris', sizes: 'U/50 to 1000gm/Up', processing: 'Whole Round Block Frozen', origin: 'Pakistan' },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = products.filter(
    (product) => activeCategory === 'All' || product.category === activeCategory
  );

  return (
    <section id="products" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-[#2DD4BF] font-semibold text-sm tracking-wider uppercase">
            Our Products
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#0A1628] mt-4 mb-6">
            Frozen Seafood
            <br />
            <span className="gradient-text">Collection</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Explore our wide range of premium frozen seafood products, 
            all caught fresh from the Arabian Sea.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? 'bg-[#1E3A5F] text-white shadow-lg'
                  : 'bg-[#E0F2FE] text-[#1E3A5F] hover:bg-[#1E3A5F]/10'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -10 }}
                className="product-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100"
              >
                {/* Product Image */}
                <div className="aspect-square bg-gradient-to-br from-[#E0F2FE] to-[#F8FAFC] flex items-center justify-center overflow-hidden relative">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full relative"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </motion.div>
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-[#0A1628]">{product.name}</h3>
                    <span className="text-xs px-2 py-1 rounded-full bg-[#2DD4BF]/10 text-[#1E3A5F]">
                      {product.category}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm mb-4">{product.description}</p>
                  <div className="mt-4">
                    <AnimatedButton
                      onClick={() => setSelectedProduct(product)}
                      className="w-full"
                      variant="light"
                    >
                      Inquire Now
                    </AnimatedButton>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-[#1E3A5F] font-semibold hover:text-[#2DD4BF] transition-colors"
          >
            View All 53+ Products
            <span>→</span>
          </Link>
        </motion.div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full shadow-2xl my-8"
            >
              {/* Header with Image */}
              <div className="relative h-64">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-[#0A1628] hover:bg-white transition-colors shadow-lg"
                >
                  ✕
                </button>
                
                {/* Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block bg-[#2DD4BF] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                    {selectedProduct.category}
                  </span>
                  <h3 className="text-3xl font-bold text-white">
                    {selectedProduct.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Quick Info Pills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProduct.origin && (
                    <span className="inline-flex items-center gap-1.5 bg-[#E0F2FE] text-[#1E3A5F] px-3 py-1.5 rounded-full text-sm font-medium">
                      <span>🌍</span> {selectedProduct.origin}
                    </span>
                  )}
                  {selectedProduct.scientificName && (
                    <span className="inline-flex items-center gap-1.5 bg-[#F3E8FF] text-[#6B21A8] px-3 py-1.5 rounded-full text-sm font-medium italic">
                      <span>🔬</span> {selectedProduct.scientificName}
                    </span>
                  )}
                  {selectedProduct.processing && (
                    <span className="inline-flex items-center gap-1.5 bg-[#F0FDF4] text-[#166534] px-3 py-1.5 rounded-full text-sm font-medium">
                      <span>❄️</span> {selectedProduct.processing}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-gray-600 text-lg mb-4">
                  {selectedProduct.description}
                </p>

                {/* Specifications */}
                {selectedProduct.sizes && (
                  <div className="bg-[#F8FAFC] rounded-xl p-4 mb-4">
                    <h4 className="text-sm font-bold text-[#0A1628] mb-2 flex items-center gap-2">
                      <span className="w-6 h-6 bg-[#1E3A5F] rounded-lg flex items-center justify-center text-white text-xs">📋</span>
                      Available Sizes
                    </h4>
                    <p className="text-[#1E3A5F] font-medium">{selectedProduct.sizes}</p>
                  </div>
                )}

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <a
                    href="/#contact"
                    onClick={() => setSelectedProduct(null)}
                    className="flex-1 py-3 rounded-xl bg-[#1E3A5F] text-white font-semibold text-center hover:bg-[#0A1628] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>📧</span> Request Quote
                  </a>
                  <a
                    href="https://wa.me/923281295453"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 rounded-xl bg-[#25D366] text-white font-semibold text-center hover:bg-[#1ebe5b] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>💬</span> WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
