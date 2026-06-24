/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

interface HeroProps {
  onOpenOrderModal: () => void;
}

export default function Hero({ onOpenOrderModal }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Immersive Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_food_plated_1782302586414.jpg"
          alt="Warm plated Jollof Rice with grilled chicken and plantains"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Dark-to-Light Vignette Overlay for Premium Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1F1410]/95 via-[#1F1410]/75 to-transparent md:bg-gradient-to-r" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-left w-full">
        <div className="max-w-2xl">
          {/* Rating Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-[#FDF9F2]/10 backdrop-blur-md border border-white/20 rounded-sm px-4 py-1.5 mb-6"
          >
            <span className="flex items-center gap-0.5 text-[#D4A24E]">
              <i className="fa-solid fa-star text-xs"></i>
              <i className="fa-solid fa-star text-xs"></i>
              <i className="fa-solid fa-star text-xs"></i>
              <i className="fa-solid fa-star text-xs"></i>
              <i className="fa-solid fa-star text-xs"></i>
            </span>
            <span className="text-white text-xs font-sans tracking-wider uppercase font-semibold">
              5.0 · 21 Guest Reviews
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#FDF9F2] leading-tight mb-6"
          >
            The Best Home-Cooked Meals in Port Harcourt
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg sm:text-xl text-[#FDF9F2]/80 font-sans font-light tracking-wide leading-relaxed mb-8"
          >
            100% healthy, homemade, and tastefully prepared — delivered warm and fresh straight to your doorstep.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              onClick={onOpenOrderModal}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-[#C85A3F] hover:bg-[#B0472F] text-white font-sans font-semibold text-[12px] tracking-widest uppercase rounded-sm shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              <i className="fa-solid fa-phone"></i>
              <span>Book a Meal</span>
            </button>

            <a
              href="#menu"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-[#FDF9F2]/10 hover:bg-[#FDF9F2]/20 text-[#FDF9F2] border border-white/30 font-sans font-semibold text-[12px] tracking-widest uppercase rounded-sm backdrop-blur-sm transition-all duration-200"
            >
              <span>View Menu</span>
              <i className="fa-solid fa-arrow-down"></i>
            </a>
          </motion.div>

          {/* Feature highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-12 pt-8 border-t border-white/10 grid grid-cols-3 gap-4"
          >
            <div className="flex items-center gap-2 text-white/85">
              <span className="text-[#D4A24E] text-sm md:text-base">
                <i className="fa-solid fa-heart-pulse"></i>
              </span>
              <span className="text-xs font-sans tracking-wide">100% Healthy</span>
            </div>
            <div className="flex items-center gap-2 text-white/85">
              <span className="text-[#D4A24E] text-sm md:text-base">
                <i className="fa-solid fa-kitchen-set"></i>
              </span>
              <span className="text-xs font-sans tracking-wide">Made from Scratch</span>
            </div>
            <div className="flex items-center gap-2 text-white/85">
              <span className="text-[#D4A24E] text-sm md:text-base">
                <i className="fa-solid fa-motorcycle"></i>
              </span>
              <span className="text-xs font-sans tracking-wide">Hot Delivery</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
