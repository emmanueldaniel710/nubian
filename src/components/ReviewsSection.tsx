/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS } from '../data';

export default function ReviewsSection() {
  const [showAll, setShowAll] = useState(false);

  // Split reviews into featured (first 3) and remaining (next 18)
  const featuredReviews = REVIEWS.slice(0, 3);
  const remainingReviews = REVIEWS.slice(3);

  return (
    <section id="reviews" className="py-20 md:py-28 bg-[#F4EDE0]/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title & Summary Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-sans tracking-widest text-[#C85A3F] font-bold">
            Customer Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1F1410]">
            21 People Can’t Be Wrong
          </h2>
          <div className="w-16 h-1 bg-[#D4A24E] mx-auto"></div>
          
          {/* Main 5.0 Aggregate Rating Badge */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-[#FDF9F2] px-6 py-4 rounded-sm border border-beige-border shadow-sm mt-4">
            <div className="flex items-center gap-1">
              <span className="text-3xl font-serif font-bold text-[#1F1410] mr-1">5.0</span>
              <span className="flex items-center gap-0.5 text-[#D4A24E] text-lg">
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
              </span>
            </div>
            <div className="h-px w-8 bg-gray-200 sm:h-6 sm:w-px"></div>
            <span className="text-sm text-gray-600 font-sans tracking-widest uppercase font-bold">
              Based on 21 Verified Guest Reviews
            </span>
          </div>
        </div>

        {/* Featured 3 Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredReviews.map((rev) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              key={rev.id}
              className="bg-[#FDF9F2] rounded-sm p-8 shadow-sm border border-beige-border border-l-4 border-l-[#D4A24E] hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              {/* Quote Mark Decoration */}
              <div className="absolute top-4 right-6 text-[#D4A24E]/10 text-4xl font-serif select-none pointer-events-none">
                <i className="fa-solid fa-quote-right"></i>
              </div>

              {/* Review Content */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  {/* Verified Badge */}
                  <span className="inline-flex items-center gap-1 text-[11px] font-sans font-bold tracking-widest uppercase text-[#4B5E39]">
                    <i className="fa-solid fa-circle-check"></i> Verified Guest
                  </span>
                  <span className="text-xs text-gray-400 font-sans">{rev.date}</span>
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 text-[#D4A24E] text-sm">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fa-solid fa-star"></i>
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-gray-700 font-serif italic text-[15px] leading-relaxed">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-6 pt-4 border-t border-beige-border">
                <h4 className="font-sans font-bold text-sm text-[#1F1410]">{rev.name}</h4>
                <p className="text-xs text-gray-400 font-sans mt-0.5">{rev.reviewsCount} local review{rev.reviewsCount > 1 ? 's' : ''}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Expandable Remaining 18 Reviews Section */}
        <AnimatePresence>
          {showAll && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="overflow-hidden mt-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
                {remainingReviews.map((rev, index) => (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: (index % 3) * 0.1 }}
                    key={rev.id}
                    className="bg-[#FDF9F2] rounded-sm p-8 shadow-sm border border-beige-border border-l-4 border-l-[#4B5E39]/40 hover:shadow-md transition-shadow relative flex flex-col justify-between"
                  >
                    <div className="absolute top-4 right-6 text-[#4B5E39]/10 text-4xl font-serif select-none pointer-events-none">
                      <i className="fa-solid fa-quote-right"></i>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[11px] font-sans font-bold tracking-widest uppercase text-[#4B5E39]">
                          <i className="fa-solid fa-circle-check"></i> Verified Guest
                        </span>
                        <span className="text-xs text-gray-400 font-sans">{rev.date}</span>
                      </div>

                      <div className="flex gap-0.5 text-[#D4A24E] text-xs">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className="fa-solid fa-star"></i>
                        ))}
                      </div>

                      <p className="text-gray-700 font-serif italic text-sm leading-relaxed">
                        &ldquo;{rev.text}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-beige-border">
                      <h4 className="font-sans font-bold text-sm text-[#1F1410]">{rev.name}</h4>
                      <p className="text-xs text-gray-400 font-sans mt-0.5">{rev.reviewsCount} local review{rev.reviewsCount > 1 ? 's' : ''}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white border-2 border-beige-border text-[#C85A3F] hover:bg-[#FDF9F2] hover:border-[#C85A3F] font-sans font-bold text-xs uppercase tracking-widest rounded-sm shadow-sm hover:shadow transition-all duration-300 cursor-pointer"
          >
            <span>{showAll ? 'Collapse Guest Reviews' : 'Load All 21 Reviews'}</span>
            <motion.span
              animate={{ rotate: showAll ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="inline-block"
            >
              <i className="fa-solid fa-chevron-down text-[10px]"></i>
            </motion.span>
          </button>
        </div>

      </div>
    </section>
  );
}
