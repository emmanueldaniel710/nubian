/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Inquiry } from '../types';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [localInquiries, setLocalInquiries] = useState<Inquiry[]>([]);

  // Load any previously submitted inquiries from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('nubian_cook_inquiries');
      if (stored) {
        setLocalInquiries(JSON.parse(stored));
      }
    } catch (e) {
      // safe storage
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    setSubmitting(true);

    // Simulate database write / Formspree submission delay
    setTimeout(() => {
      const newInquiry: Inquiry = {
        name: name.trim(),
        phone: phone.trim(),
        message: message.trim() || 'I would like to make an inquiry regarding your daily menu.',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };

      const updated = [newInquiry, ...localInquiries];
      setLocalInquiries(updated);
      try {
        localStorage.setItem('nubian_cook_inquiries', JSON.stringify(updated));
      } catch (err) {
        // safe storage
      }

      setSubmitting(false);
      setSuccess(true);

      // Reset Form fields
      setName('');
      setPhone('');
      setMessage('');

      // Auto-dismiss success message
      setTimeout(() => setSuccess(false), 5000);
    }, 1200);
  };

  return (
    <section id="order" className="py-20 md:py-28 bg-[#F4EDE0]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase font-sans tracking-widest text-[#C85A3F] font-bold">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1F1410]">
            Ready to Eat?
          </h2>
          <div className="w-16 h-1 bg-[#D4A24E] mx-auto"></div>
          <p className="text-gray-600">
            Send an instant order inquiry through our portal or call our hotline directly. We prepare and deliver fast.
          </p>
        </div>

        {/* Form and CTA Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Left Column: Direct Call Callout */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#4B5E39] text-[#FDF9F2] p-8 md:p-10 rounded-sm shadow-sm border border-beige-border/20">
            <div className="space-y-6">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-white/10 text-[#D4A24E] border border-white/25">
                <i className="fa-solid fa-phone-volume text-xl"></i>
              </span>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-serif font-bold text-white leading-tight">Call Us Directly</h3>
                <p className="text-xs text-white/80 font-sans uppercase tracking-widest font-bold">Immediate order placement</p>
              </div>

              <p className="text-sm text-white/85 leading-relaxed font-sans">
                For prompt home delivery or precise packaging of today&apos;s special menus, we highly recommend calling our active kitchen hotline. 
              </p>

              {/* Huge Display */}
              <div className="bg-white/5 border border-white/20 rounded-sm p-6 text-center space-y-1">
                <span className="text-[10px] uppercase font-sans tracking-widest text-[#D4A24E] font-bold">Hotline Telephone</span>
                <a
                  href="tel:08094318595"
                  className="block text-2xl sm:text-3xl font-serif font-bold text-white hover:text-[#D4A24E] hover:underline transition-colors"
                >
                  0809 431 8595
                </a>
                <span className="block text-[11px] text-white/60">Tap to call from your mobile device</span>
              </div>
            </div>

            <div className="pt-8 border-t border-white/15 flex items-center gap-2 text-white/70 text-xs">
              <i className="fa-solid fa-phone text-[#D4A24E]"></i>
              <p>Prefer to order via call? We love hearing from you.</p>
            </div>
          </div>

          {/* Right Column: Contact/Order Form */}
          <div className="lg:col-span-7 bg-[#FDF9F2] border border-beige-border p-8 md:p-10 rounded-sm shadow-sm flex flex-col justify-between">
            <div className="space-y-6 w-full">
              <h3 className="text-xl font-serif font-bold text-[#1F1410] flex items-center gap-2">
                <i className="fa-solid fa-pen-clip text-[#C85A3F] text-base"></i>
                <span>Order Inquiry Portal</span>
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="form-name" className="text-xs uppercase font-sans tracking-widest font-bold text-gray-500">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="form-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-[#F4EDE0]/30 border border-beige-border rounded-sm p-3 text-sm focus:outline-none focus:border-[#C85A3F] transition-colors"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label htmlFor="form-phone" className="text-xs uppercase font-sans tracking-widest font-bold text-gray-500">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="form-phone"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0809 431 8595"
                    className="w-full bg-[#F4EDE0]/30 border border-beige-border rounded-sm p-3 text-sm focus:outline-none focus:border-[#C85A3F] transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="form-message" className="text-xs uppercase font-sans tracking-widest font-bold text-gray-500">
                    What would you like to order?
                  </label>
                  <textarea
                    id="form-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="I’d like to order Jollof Rice for 5 people."
                    className="w-full bg-[#F4EDE0]/30 border border-beige-border rounded-sm p-3 text-sm focus:outline-none focus:border-[#C85A3F] transition-colors"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-[#C85A3F] hover:bg-[#B0472F] disabled:bg-gray-400 text-white font-sans font-semibold text-xs uppercase tracking-widest rounded-sm shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <i className="fa-solid fa-spinner animate-spin"></i>
                      <span>Submitting Order...</span>
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-paper-plane"></i>
                      <span>Submit Order Inquiry</span>
                    </>
                  )}
                </button>
              </form>

              {/* Success Notification Alert */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 rounded-sm bg-[#88A17B]/10 border border-[#88A17B]/25 text-[#4B5E39] flex items-start gap-3"
                  >
                    <span className="text-[#88A17B] text-lg mt-0.5">
                      <i className="fa-solid fa-circle-check"></i>
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-sans font-bold text-sm leading-tight text-[#1F1410]">Message sent!</h4>
                      <p className="text-xs text-gray-600 leading-normal">
                        Your inquiry has been processed successfully. Since we are fully local, our staff will contact you at your phone number shortly to confirm.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Simulated Live Order Queue Log */}
            {localInquiries.length > 0 && (
              <div className="mt-8 pt-6 border-t border-beige-border">
                <span className="text-[10px] uppercase font-sans font-bold tracking-widest text-[#4B5E39] block mb-2">
                  Recent Inquiries ({localInquiries.length})
                </span>
                <div className="space-y-2 max-h-24 overflow-y-auto pr-1">
                  {localInquiries.map((inq, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-4 p-2 bg-[#4B5E39]/5 rounded-sm border border-beige-border text-xs">
                      <div className="truncate">
                        <strong>{inq.name}</strong> <span className="text-gray-400">({inq.phone})</span>: <span className="text-gray-600 truncate">{inq.message}</span>
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono whitespace-nowrap">{inq.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
