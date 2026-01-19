'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatedButton } from '@/components/ui/AnimatedButton';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/#about' },
  { name: 'Products', href: '/products' },
  { name: 'Exports', href: '/#exports' },
  { name: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2"
            >
              <div className="relative w-14 h-14">
                <Image
                  src="https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/ajwa-logo4.png"
                  alt="Ajwa Foods Enterprises Logo"
                  fill
                  className="object-contain"
                  sizes="56px"
                />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-[#0A1628] tracking-tight">
                  AJWA FOODS
                </h1>
                <p className="text-xs text-[#1E3A5F] -mt-1">Enterprises</p>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[#0A1628] hover:text-[#2DD4BF] font-medium transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#2DD4BF] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
            <AnimatedButton href="#contact" className="text-sm">
              Get Quote
            </AnimatedButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2"
          >
            <motion.div
              animate={isMobileMenuOpen ? 'open' : 'closed'}
              className="w-6 h-6 flex flex-col justify-center items-center gap-1.5"
            >
              <motion.span
                variants={{
                  open: { rotate: 45, y: 4 },
                  closed: { rotate: 0, y: 0 },
                }}
                className="w-6 h-0.5 bg-[#0A1628] block transition-all"
              />
              <motion.span
                variants={{
                  open: { opacity: 0 },
                  closed: { opacity: 1 },
                }}
                className="w-6 h-0.5 bg-[#0A1628] block transition-all"
              />
              <motion.span
                variants={{
                  open: { rotate: -45, y: -4 },
                  closed: { rotate: 0, y: 0 },
                }}
                className="w-6 h-0.5 bg-[#0A1628] block transition-all"
              />
            </motion.div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-md border-t"
          >
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-[#0A1628] hover:text-[#2DD4BF] font-medium py-2"
                >
                  {link.name}
                </Link>
              ))}
              <div className="w-full flex justify-center">
                <AnimatedButton href="#contact" className="w-full">
                  Get Quote
                </AnimatedButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
