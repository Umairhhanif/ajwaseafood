'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section className="py-20 bg-[#1E3A5F] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-[#2DD4BF] blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#2DD4BF] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-4xl mb-4 block">🦐</span>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Stay Updated with Our Latest Products
          </h2>
          <p className="text-gray-300 mb-8 max-w-lg mx-auto">
            Subscribe to receive updates about new products, seasonal catches, 
            and exclusive offers for our valued partners.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-[#2DD4BF] transition-colors"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-[#2DD4BF] text-[#0A1628] font-bold hover:bg-[#5EEAD4] transition-colors"
            >
              {isSubmitted ? '✓ Subscribed!' : 'Subscribe'}
            </motion.button>
          </form>

          <p className="text-gray-400 text-sm mt-4">
            Join 500+ businesses receiving our updates
          </p>
        </motion.div>
      </div>
    </section>
  );
}
