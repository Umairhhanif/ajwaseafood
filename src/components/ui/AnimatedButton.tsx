'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface AnimatedButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: 'default' | 'light';
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  href,
  onClick,
  className = '',
  variant = 'default',
}) => {
  const isLight = variant === 'light';
  
  const innerStyles = isLight 
    ? "bg-[#E0F2FE] text-[#1E3A5F] hover:bg-[#D0EBFE]"
    : "bg-gradient-to-r from-[#1E3A5F] to-[#2DD4BF] text-white";

  const borderGradient = isLight
    ? "bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_55%,#1E3A5F_100%)]"
    : "bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_55%,#2DD4BF_100%)]";

  const Content = (
    <div className="relative overflow-hidden rounded-full p-[2px] group w-full h-full">
      {/* Rotating Gradient Border - "Running Line" Effect */}
      <span className={`absolute inset-[-1000%] animate-[spin_3s_linear_infinite] ${borderGradient}`} />
      
      {/* Inner Button */}
      <div className={`relative h-full w-full rounded-full px-8 py-3 font-semibold backdrop-blur-3xl transition-all duration-300 group-hover:scale-[0.99] flex items-center justify-center whitespace-nowrap ${innerStyles}`}>
        {children}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className={`inline-block ${className}`} onClick={onClick}>
        <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            {Content}
        </motion.div>
      </Link>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={`inline-block border-none bg-transparent p-0 cursor-pointer ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {Content}
    </motion.button>
  );
};
