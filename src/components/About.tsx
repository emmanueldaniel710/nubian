/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#FDF9F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Copywriting */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <span className="text-xs uppercase font-sans tracking-widest text-[#4B5E39] font-semibold">
                Our Story & Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1F1410] leading-tight">
                From Our Kitchen to Your Table
              </h2>
              <div className="w-12 h-1 bg-[#D4A24E] mt-2"></div>
            </div>

            <p className="text-lg text-gray-700 font-serif italic leading-relaxed">
              &ldquo;The Nubian Cook is the standard for food lovers. Every dish is crafted from scratch with fresh, wholesome ingredients. The sight alone makes you salivate; the taste turns customers into family.&rdquo;
            </p>

            <p className="text-[#2E2E2E] leading-relaxed">
              For over five years, we have served as Port Harcourt&apos;s premier kitchen for healthy, genuine homemade culinary delights. Nestled along Eneka Road at Queen&apos;s Park Estate, our mission has always been simple: to prepare food with utmost hygiene, premium ingredients, and a touch of golden warmth. 
            </p>

            <p className="text-[#2E2E2E] leading-relaxed">
              We never cut corners. We don&apos;t use artificial additives, heavy fats, or low-grade substitutes. Instead, we select fresh garden produce, local herbs, and organic spices to deliver flavors that nurture your well-being. That is why our family of loyal customers consistently rates us with an unblemished 5.0 stars.
            </p>

            {/* Micro Highlights */}
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="border-l-2 border-[#C85A3F] pl-4">
                <span className="block text-2xl font-serif font-bold text-[#C85A3F]">5+ Years</span>
                <span className="text-xs uppercase font-sans text-gray-500 tracking-widest font-semibold">Culinary Trust</span>
              </div>
              <div className="border-l-2 border-[#C85A3F] pl-4">
                <span className="block text-2xl font-serif font-bold text-[#C85A3F]">21 Verified</span>
                <span className="text-xs uppercase font-sans text-gray-500 tracking-widest font-semibold">Perfect 5.0 Reviews</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Imagery */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            {/* Background design accents */}
            <div className="absolute -inset-4 bg-[#4B5E39]/5 rounded-sm border border-beige-border -rotate-1 z-0" />
            <div className="absolute inset-4 bg-[#D4A24E]/5 rounded-sm border border-beige-border rotate-2 z-0" />

            <div className="relative z-10 overflow-hidden rounded-sm shadow-md border border-beige-border bg-white p-2">
              <img
                src="/src/assets/images/chef_about_1782302633536.jpg"
                alt="Chef hands finishing a healthy dish with fresh leaf garnish"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500 rounded-sm"
                referrerPolicy="no-referrer"
              />
              {/* Subtle caption bar */}
              <div className="absolute bottom-2 inset-x-4 bg-[#1F1410]/90 p-4 text-center rounded-sm">
                <p className="text-xs text-[#FDF9F2] font-sans tracking-widest uppercase font-semibold">
                  <i className="fa-solid fa-leaf text-[#D4A24E] mr-1.5"></i> Wholesome, Fresh Ingredients
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
