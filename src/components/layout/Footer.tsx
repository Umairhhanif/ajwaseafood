'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const footerLinks = {
  company: [
    { name: 'About Us', href: '/#about' },
    { name: 'Our Products', href: '/products' },
    { name: 'Export Regions', href: '/#exports' },
    { name: 'Contact', href: '/#contact' },
  ],
  products: [
    { name: 'Fin Fishes', href: '/products' },
    { name: 'Shell Fish', href: '/products' },
    { name: 'Shrimps & Lobster', href: '/products' },
    { name: 'Gulf Production', href: '/products' },
  ],
  contact: [
    { icon: '📍', text: '604, 6th Floor, Hassan Chamber, Bohri Road Opp: Hassan Chamber, Karachi Pakistan' },
    { icon: '📧', text: 'ajwafoods@yahoo.com' },
    { icon: '📞', text: '+92-21-32312238 / +92-21-32311465' },
    { icon: '📱', text: '+92 334 3736676' },
  ],
};

const socialLinks = [
  { name: 'Facebook', icon: '📘', href: 'https://web.facebook.com/ajwafoods' },
  { name: 'Twitter', icon: '🐦', href: 'https://www.twitter.com/ajwa_foods' },
  { name: 'Instagram', icon: '📸', href: 'https://www.instagram.com/ajwafoods_pak/' },
  { name: 'LinkedIn', icon: '💼', href: 'https://www.linkedin.com/in/ajwa-foods-enterprises-2197131a3/' },
  { name: 'YouTube', icon: '📺', href: 'https://www.youtube.com/channel/UCg3y8TRguZkXcdpeMJF5MJg' },
];

export default function Footer({ hideWave = false }: { hideWave?: boolean }) {
  return (
    <footer className="bg-[#0A1628] text-white">
      {/* Wave Top - only shown on light pages */}
      {!hideWave && (
        <div className="w-full overflow-hidden leading-none">
          <svg
            className="relative block w-full h-16"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              fill="#F8FAFC"
            />
          </svg>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="relative w-14 h-14 flex-shrink-0">
                <Image
                  src="https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/ajwa-logo4.png"
                  alt="Ajwa Foods Enterprises Logo"
                  fill
                  className="object-contain"
                  sizes="56px"
                />
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight">
                  AJWA FOODS
                </h2>
                <p className="text-xs text-[#2DD4BF] -mt-0.5">Enterprises</p>
              </div>
            </motion.div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Leading frozen seafood supplier from Pakistan since 2000. 
              Premium quality catch from the Arabian Sea (FAO 51).
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#2DD4BF] transition-colors"
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-lg font-bold mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#2DD4BF] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Products Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-lg font-bold mb-6">Products</h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#2DD4BF] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              {footerLinks.contact.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-gray-400 text-sm">{item.text}</span>
                </li>
              ))}
            </ul>
            {/* QR Codes for WeChat */}
            <div className="mt-6 space-y-4">
              <p className="text-xs text-[#2DD4BF] font-semibold uppercase tracking-wider">Scan to Connect</p>
              <div className="grid grid-cols-2 gap-3">
                {/* A.Samad WeChat */}
                <div className="bg-white/5 rounded-xl p-3 text-center">
                  <div className="w-full aspect-square bg-white rounded-lg overflow-hidden relative mb-2">
                    <Image
                      src="https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/abdulsamadwechat-150x150.png"
                      alt="A.Samad WeChat QR Code"
                      fill
                      className="object-contain p-1"
                      sizes="80px"
                    />
                  </div>
                  <p className="text-xs text-gray-400">A.Samad 凯文</p>
                  <p className="text-[10px] text-[#2DD4BF]">WeChat</p>
                </div>
                {/* Muhammad Iqbal WeChat */}
                <div className="bg-white/5 rounded-xl p-3 text-center">
                  <div className="w-full aspect-square bg-white rounded-lg overflow-hidden relative mb-2">
                    <Image
                      src="https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/muhammadiqbalwechat-150x150.png"
                      alt="Muhammad Iqbal WeChat QR Code"
                      fill
                      className="object-contain p-1"
                      sizes="80px"
                    />
                  </div>
                  <p className="text-xs text-gray-400">M. Iqbal</p>
                  <p className="text-[10px] text-[#2DD4BF]">WeChat</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Ajwa Foods Enterprises. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Premium Seafood from Arabian Sea 🌊
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
