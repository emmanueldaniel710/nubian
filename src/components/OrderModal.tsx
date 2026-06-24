/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderModal({ isOpen, onClose }: OrderModalProps) {
  const [copied, setCopied] = useState(false);
  const phoneNumber = '08094318595';
  const displayPhone = '0809 431 8595';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-md overflow-hidden rounded-sm bg-[#FDF9F2] border border-beige-border p-8 shadow-2xl text-center animate-in fade-in zoom-in-95 duration-200"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-[#C85A3F] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>

            {/* Title */}
            <div className="mb-6">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-[#C85A3F]/10 text-[#C85A3F] mb-3 border border-beige-border">
                <i className="fa-solid fa-utensils text-xl"></i>
              </span>
              <h3 className="text-2xl font-serif text-[#1F1410] font-bold">Order From The Nubian Cook</h3>
              <p className="text-xs text-gray-500 font-sans tracking-widest uppercase font-bold mt-1.5">Freshly prepared & hand-delivered</p>
            </div>

            {/* Main Phone Block */}
            <div className="bg-[#4B5E39]/5 border border-beige-border rounded-sm p-6 mb-6">
              <span className="block text-xs uppercase font-sans tracking-widest text-[#4B5E39] font-bold mb-1">Direct Hotline</span>
              <a
                href={`tel:${phoneNumber}`}
                className="block text-3xl font-serif font-bold text-[#C85A3F] hover:underline"
              >
                {displayPhone}
              </a>
              <span className="block text-xs text-gray-500 mt-2 font-semibold">Open Monday – Saturday: 8:00 AM – 5:00 PM</span>
            </div>

            {/* Actions Grid */}
            <div className="grid grid-cols-1 gap-3">
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#C85A3F] hover:bg-[#B0472F] text-white font-sans font-semibold text-xs uppercase tracking-widest rounded-sm shadow-sm transition-all duration-200"
              >
                <i className="fa-solid fa-phone"></i>
                <span>Call Directly</span>
              </a>

              <a
                href={`https://wa.me/2348094318595?text=Hello%20The%20Nubian%20Cook%2C%20I%20would%20like%20to%20place%20an%20order%20for%20today.`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#4B5E39] hover:bg-[#3A4A2B] text-white font-sans font-semibold text-xs uppercase tracking-widest rounded-sm shadow-sm transition-all duration-200"
              >
                <i className="fa-brands fa-whatsapp text-lg"></i>
                <span>Order on WhatsApp</span>
              </a>

              <button
                onClick={handleCopy}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-white hover:bg-gray-50 text-gray-700 font-sans font-semibold text-xs uppercase tracking-widest rounded-sm border border-beige-border transition-all duration-200 cursor-pointer"
              >
                <i className={`fa-solid ${copied ? 'fa-check text-[#88A17B]' : 'fa-copy'}`}></i>
                <span>{copied ? 'Copied Number!' : 'Copy Phone Number'}</span>
              </button>
            </div>

            {/* Note */}
            <p className="text-xs text-gray-400 mt-6 leading-relaxed">
              We cook 100% healthy, homemade meals from scratch. Delivery times range between 30-45 minutes depending on your location in Port Harcourt.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
