'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { categories, type Product } from '@/data/products';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { AnimatedButton } from '@/components/ui/AnimatedButton';

// Dynamically import 3D scene to avoid SSR issues
const ProductsCanvas = dynamic(
  () => import('@/components/3d/ProductsScene').then((mod) => mod.ProductsCanvas),
  { ssr: false }
);

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const displayedCategories = activeCategory 
    ? categories.filter(c => c.id === activeCategory)
    : categories;

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Hero Section with 3D Animation */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#E0F2FE] via-[#F8FAFC] to-[#E0F2FE]">
          {/* 3D Background */}
          <ProductsCanvas />

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-[#2DD4BF]/10 text-[#1E3A5F] px-4 py-2 rounded-full text-sm font-medium mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse" />
                53+ Premium Products
              </motion.div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-[#0A1628] leading-tight mb-6">
                Premium Frozen{' '}
                <span className="gradient-text">Seafood</span>
                <br />
                <span className="text-[#2DD4BF]">Products</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                Explore our comprehensive range of frozen seafood products, 
                all sourced from the pristine waters of the Arabian Sea and Gulf.
              </p>
            </motion.div>

            {/* Category Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap justify-center gap-3 mt-8"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(null)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeCategory === null
                    ? 'bg-[#1E3A5F] text-white shadow-lg'
                    : 'bg-white text-[#1E3A5F] hover:bg-[#E0F2FE] border border-[#1E3A5F]/20'
                }`}
              >
                All Categories
              </motion.button>
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 rounded-full font-medium transition-all flex items-center gap-2 ${
                    activeCategory === category.id
                      ? 'bg-[#1E3A5F] text-white shadow-lg'
                      : 'bg-white text-[#1E3A5F] hover:bg-[#E0F2FE] border border-[#1E3A5F]/20'
                  }`}
                >
                  <span>{category.icon}</span>
                  {category.name}
                </motion.button>
              ))}
            </motion.div>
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

        {/* Categories Grid */}
        <section className="px-6 lg:px-8 py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="sync">
              {displayedCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                  className="mb-16"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-5xl">{category.icon}</span>
                    <div>
                      <h2 className="text-3xl font-bold text-[#0A1628]">{category.name}</h2>
                      <p className="text-gray-500">{category.description}</p>
                    </div>
                    <span className="ml-auto bg-[#2DD4BF]/20 text-[#1E3A5F] px-4 py-2 rounded-full text-sm font-medium">
                      {category.products.length} Products
                    </span>
                  </div>

                  {/* Products Grid */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {category.products.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        whileHover={{ y: -8, scale: 1.02 }}
                        onClick={() => setSelectedProduct(product)}
                        className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#2DD4BF]/50 hover:shadow-xl hover:shadow-[#2DD4BF]/10 transition-all"
                      >
                        {/* Product Image */}
                        <div className="aspect-square relative overflow-hidden bg-gradient-to-br from-[#E0F2FE] to-[#F8FAFC]">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="p-5">
                          <h3 className="text-lg font-bold text-[#0A1628] group-hover:text-[#2DD4BF] transition-colors">
                            {product.name}
                          </h3>
                          <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                            {product.description}
                          </p>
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
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* Product Modal */}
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
                className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl my-8 max-h-[90vh] overflow-y-auto"
              >
                {/* Header with Image */}
                <div className="relative h-64 md:h-80">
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
                    <h3 className="text-3xl md:text-4xl font-bold text-white">
                      {selectedProduct.name}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  {/* Quick Info Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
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
                    {selectedProduct.grades && (
                      <span className="inline-flex items-center gap-1.5 bg-[#FEF3C7] text-[#92400E] px-3 py-1.5 rounded-full text-sm font-medium">
                        <span>⭐</span> Grade: {selectedProduct.grades}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {selectedProduct.longDescription || selectedProduct.description}
                  </p>

                  {/* Specifications Grid */}
                  {(selectedProduct.sizes || selectedProduct.packaging) && (
                    <div className="bg-[#F8FAFC] rounded-2xl p-5 mb-6">
                      <h4 className="text-lg font-bold text-[#0A1628] mb-4 flex items-center gap-2">
                        <span className="w-8 h-8 bg-[#1E3A5F] rounded-lg flex items-center justify-center text-white text-sm">📋</span>
                        Specifications
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {selectedProduct.sizes && (
                          <div className="bg-white rounded-xl p-4 border border-gray-100">
                            <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Available Sizes</span>
                            <p className="text-[#0A1628] font-semibold mt-1">{selectedProduct.sizes}</p>
                          </div>
                        )}
                        {selectedProduct.packaging && (
                          <div className="bg-white rounded-xl p-4 border border-gray-100">
                            <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Packaging</span>
                            <p className="text-[#0A1628] font-semibold mt-1">{selectedProduct.packaging}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Nutrition Info */}
                  {selectedProduct.nutritionInfo && (
                    <div className="bg-gradient-to-br from-[#E0F2FE] to-[#F0FDF4] rounded-2xl p-5 mb-6">
                      <h4 className="text-lg font-bold text-[#0A1628] mb-4 flex items-center gap-2">
                        <span className="w-8 h-8 bg-[#2DD4BF] rounded-lg flex items-center justify-center text-white text-sm">🥗</span>
                        Nutrition Information
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {selectedProduct.nutritionInfo.calories && (
                          <div className="bg-white/80 backdrop-blur rounded-xl p-3 text-center">
                            <span className="text-2xl font-bold text-[#1E3A5F]">{selectedProduct.nutritionInfo.calories.split(' ')[0]}</span>
                            <p className="text-xs text-gray-500 mt-1">Calories</p>
                          </div>
                        )}
                        {selectedProduct.nutritionInfo.protein && (
                          <div className="bg-white/80 backdrop-blur rounded-xl p-3 text-center">
                            <span className="text-2xl font-bold text-[#1E3A5F]">{selectedProduct.nutritionInfo.protein.split(' ')[0]}</span>
                            <p className="text-xs text-gray-500 mt-1">Protein</p>
                          </div>
                        )}
                        {selectedProduct.nutritionInfo.fat && (
                          <div className="bg-white/80 backdrop-blur rounded-xl p-3 text-center">
                            <span className="text-2xl font-bold text-[#1E3A5F]">&lt;1g</span>
                            <p className="text-xs text-gray-500 mt-1">Fat</p>
                          </div>
                        )}
                        {selectedProduct.nutritionInfo.carbs && (
                          <div className="bg-white/80 backdrop-blur rounded-xl p-3 text-center">
                            <span className="text-2xl font-bold text-[#1E3A5F]">{selectedProduct.nutritionInfo.carbs}</span>
                            <p className="text-xs text-gray-500 mt-1">Carbs</p>
                          </div>
                        )}
                      </div>
                      {/* Nutrient badges */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {selectedProduct.nutritionInfo.omega3 && (
                          <span className="bg-white/60 text-[#1E3A5F] px-3 py-1 rounded-full text-xs font-medium">Omega-3 Rich</span>
                        )}
                        {selectedProduct.nutritionInfo.vitaminB12 && (
                          <span className="bg-white/60 text-[#1E3A5F] px-3 py-1 rounded-full text-xs font-medium">Vitamin B12</span>
                        )}
                        {selectedProduct.nutritionInfo.selenium && (
                          <span className="bg-white/60 text-[#1E3A5F] px-3 py-1 rounded-full text-xs font-medium">Selenium</span>
                        )}
                        {selectedProduct.nutritionInfo.zinc && (
                          <span className="bg-white/60 text-[#1E3A5F] px-3 py-1 rounded-full text-xs font-medium">Zinc</span>
                        )}
                        {selectedProduct.nutritionInfo.iron && (
                          <span className="bg-white/60 text-[#1E3A5F] px-3 py-1 rounded-full text-xs font-medium">Iron</span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Health Benefits */}
                  {selectedProduct.healthBenefits && selectedProduct.healthBenefits.length > 0 && (
                    <div className="bg-[#FEF3C7]/30 rounded-2xl p-5 mb-6">
                      <h4 className="text-lg font-bold text-[#0A1628] mb-4 flex items-center gap-2">
                        <span className="w-8 h-8 bg-[#F59E0B] rounded-lg flex items-center justify-center text-white text-sm">💪</span>
                        Health Benefits
                      </h4>
                      <ul className="space-y-2">
                        {selectedProduct.healthBenefits.map((benefit, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="w-5 h-5 bg-[#2DD4BF] rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">✓</span>
                            <span className="text-gray-700">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <Link
                      href="/#contact"
                      className="flex-1 py-3.5 rounded-xl bg-[#1E3A5F] text-white font-semibold text-center hover:bg-[#0A1628] transition-colors flex items-center justify-center gap-2"
                    >
                      <span>📧</span> Request Quote
                    </Link>
                    <a
                      href="https://wa.me/923343736676"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3.5 rounded-xl bg-[#25D366] text-white font-semibold text-center hover:bg-[#1ebe5b] transition-colors flex items-center justify-center gap-2"
                    >
                      <span>💬</span> WhatsApp
                    </a>
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="px-6 py-3.5 rounded-xl border border-gray-200 text-[#0A1628] font-medium hover:bg-gray-50 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back to Home Link */}
        <section className="py-12 text-center bg-[#F8FAFC]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#1E3A5F] font-semibold hover:text-[#2DD4BF] transition-colors"
          >
            <span>←</span>
            Back to Home
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
