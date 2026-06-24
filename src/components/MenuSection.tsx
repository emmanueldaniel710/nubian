/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

interface MenuSectionProps {
  onOpenOrderModal: () => void;
}

export default function MenuSection({ onOpenOrderModal }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [justFavorited, setJustFavorited] = useState<string | null>(null);

  // Load favorites from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('nubian_cook_favorites');
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (e) {
      // Storage error safeguard
    }
  }, []);

  const toggleFavorite = (id: string) => {
    let updated: string[];
    if (favorites.includes(id)) {
      updated = favorites.filter((favId) => favId !== id);
    } else {
      updated = [...favorites, id];
      setJustFavorited(id);
      setTimeout(() => setJustFavorited(null), 1000);
    }
    setFavorites(updated);
    try {
      localStorage.setItem('nubian_cook_favorites', JSON.stringify(updated));
    } catch (e) {
      // Storage error safeguard
    }
  };

  const categories = [
    { key: 'all', label: 'All Dishes' },
    { key: 'rice', label: 'Rice Platters' },
    { key: 'soups', label: 'Soups & Stews' },
    { key: 'grilled', label: 'Grilled Specialties' },
    { key: 'sides', label: 'Healthy Sides' },
  ];

  const filteredItems = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 md:py-28 bg-[#FDF9F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase font-sans tracking-widest text-[#4B5E39] font-bold">
            The Culinary Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1F1410]">
            What’s Cooking
          </h2>
          <div className="w-16 h-1 bg-[#D4A24E] mx-auto"></div>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Every meal is custom-prepared from scratch using fresh, wholesome ingredients. Our menu is dynamic to guarantee we only serve the freshest catches and seasonal produce.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2.5 rounded-sm font-sans text-xs font-semibold uppercase tracking-widest transition-all duration-200 cursor-pointer ${
                activeCategory === cat.key
                  ? 'bg-[#C85A3F] text-white shadow-sm'
                  : 'bg-[#4B5E39]/5 text-gray-700 hover:bg-[#4B5E39]/10 border border-beige-border'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dish Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((dish) => {
              const isFav = favorites.includes(dish.id);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={dish.id}
                  className="bg-[#FDF9F2] rounded-sm overflow-hidden border border-beige-border shadow-sm hover:shadow-md transition-shadow flex flex-col group relative"
                >
                  {/* Dish Image Container */}
                  <div className="relative aspect-video overflow-hidden bg-gray-100">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />

                    {/* Left Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {dish.isPopular && (
                        <span className="bg-[#D4A24E] text-[#1F1410] font-sans font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-sm shadow-sm">
                          <i className="fa-solid fa-fire mr-1"></i> Guest Favorite
                        </span>
                      )}
                      {dish.isHealthy && (
                        <span className="bg-[#4B5E39] text-[#FDF9F2] font-sans font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-sm shadow-sm">
                          <i className="fa-solid fa-leaf mr-1"></i> Healthy Choice
                        </span>
                      )}
                    </div>

                    {/* Right Favorite (Heart) Button */}
                    <button
                      onClick={() => toggleFavorite(dish.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-sm bg-[#FDF9F2]/90 backdrop-blur-sm shadow flex items-center justify-center text-[#C85A3F] hover:scale-110 active:scale-95 transition-all border border-beige-border"
                      aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      <i className={`fa-heart ${isFav ? 'fa-solid' : 'fa-regular'} text-sm`}></i>
                    </button>

                    {/* Favorite Micro Toast Popup */}
                    {justFavorited === dish.id && (
                      <div className="absolute inset-0 bg-[#4B5E39]/80 backdrop-blur-xs flex items-center justify-center text-[#FDF9F2] text-xs font-sans uppercase font-bold tracking-widest pointer-events-none">
                        <i className="fa-solid fa-heart mr-1 text-[#C85A3F]"></i> Saved to Favorites
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-grow space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif font-bold text-xl text-[#1F1410] group-hover:text-[#C85A3F] transition-colors leading-tight">
                        {dish.name}
                      </h3>
                      <span className="text-lg font-serif font-bold text-[#C85A3F] whitespace-nowrap">
                        {dish.price}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 flex-grow leading-relaxed">
                      {dish.description}
                    </p>

                    <div className="pt-4 border-t border-beige-border flex items-center justify-between">
                      <span className="text-[11px] font-sans font-semibold tracking-wider text-gray-400 uppercase">
                        Category: {dish.category}
                      </span>
                      
                      <button
                        onClick={onOpenOrderModal}
                        className="text-xs font-sans font-bold text-[#C85A3F] hover:text-[#B0472F] uppercase tracking-widest flex items-center gap-1 group/btn cursor-pointer"
                      >
                        <span>Order Now</span>
                        <i className="fa-solid fa-chevron-right text-[10px] group-hover/btn:translate-x-1 transition-transform"></i>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Dynamic / Persisted Favorites Counter Bar */}
        {favorites.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 p-4 bg-[#4B5E39]/5 border border-beige-border rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4 max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-sm bg-[#C85A3F]/10 text-[#C85A3F] border border-beige-border">
                <i className="fa-solid fa-heart"></i>
              </span>
              <span className="text-sm text-gray-700">
                You have marked <strong>{favorites.length}</strong> signature dish{favorites.length > 1 ? 'es' : ''} as your favorite!
              </span>
            </div>
            <button
              onClick={() => {
                setFavorites([]);
                localStorage.removeItem('nubian_cook_favorites');
              }}
              className="text-xs font-sans uppercase font-bold text-[#C85A3F] hover:underline"
            >
              Clear Favorites
            </button>
          </motion.div>
        )}

        {/* CTA Bar */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-[#4B5E39] text-[#FDF9F2] px-8 py-5 rounded-sm shadow-md border border-beige-border max-w-3xl w-full">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <h4 className="font-serif font-semibold text-lg text-white">Looking for something specific?</h4>
                <p className="text-xs text-white/80 font-sans mt-0.5">Call us to request customized pots, soup bowls, and tailored catering menu plans.</p>
              </div>
              <button
                onClick={onOpenOrderModal}
                className="flex items-center gap-2 bg-[#D4A24E] hover:bg-[#c19241] text-[#1F1410] font-sans font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-sm shadow-sm border border-beige-border whitespace-nowrap transition-all cursor-pointer"
              >
                <i className="fa-solid fa-phone"></i>
                <span>Ask What’s Fresh</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
