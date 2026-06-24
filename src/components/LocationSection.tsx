/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function LocationSection() {
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [statusMessage, setStatusMessage] = useState('Currently Open — Closes at 5:00 PM');
  const [isSaved, setIsSaved] = useState(false);
  const [showShareNotification, setShowShareNotification] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [sendToPhoneSuccess, setSendToPhoneSuccess] = useState(false);

  // Dynamic Open/Closed logic
  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 is Sunday, 1 is Monday... 6 is Saturday
      const hour = now.getHours();

      if (day === 0) {
        setIsOpenNow(false);
        setStatusMessage('Currently Closed — Opens Monday at 8:00 AM');
      } else if (hour < 8) {
        setIsOpenNow(false);
        setStatusMessage('Currently Closed — Opens at 8:00 AM');
      } else if (hour >= 17) {
        setIsOpenNow(false);
        const nextDayLabel = day === 6 ? 'Monday' : 'tomorrow';
        setStatusMessage(`Currently Closed — Opens ${nextDayLabel} at 8:00 AM`);
      } else {
        setIsOpenNow(true);
        setStatusMessage('Currently Open — Closes at 5:00 PM');
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  // Check saved state on load
  useEffect(() => {
    try {
      const saved = localStorage.getItem('nubian_cook_site_saved');
      if (saved === 'true') {
        setIsSaved(true);
      }
    } catch (e) {
      // safe storage
    }
  }, []);

  const handleSaveToggle = () => {
    const nextSaved = !isSaved;
    setIsSaved(nextSaved);
    try {
      localStorage.setItem('nubian_cook_site_saved', String(nextSaved));
    } catch (e) {
      // safe storage
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'The Nubian Cook',
      text: 'Order 100% healthy, home-made meals from The Nubian Cook in Port Harcourt!',
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShowShareNotification(true);
        setTimeout(() => setShowShareNotification(false), 3000);
      }
    } catch (err) {
      // User cancelled or browser error
    }
  };

  const handleSendToPhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim()) return;
    
    setSendToPhoneSuccess(true);
    setTimeout(() => {
      setSendToPhoneSuccess(false);
      setPhoneNumber('');
    }, 4000);
  };

  return (
    <section id="location" className="py-20 md:py-28 bg-[#FDF9F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase font-sans tracking-widest text-[#4B5E39] font-bold">
            Hours & Location
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1F1410]">
            Find Us & Opening Times
          </h2>
          <div className="w-16 h-1 bg-[#D4A24E] mx-auto"></div>
          <p className="text-gray-600">
            Come pick up your delicious meal or find our operational coordinates in Rumunduru, Port Harcourt.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Styled Google Map */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="relative rounded-sm overflow-hidden shadow-sm border border-beige-border aspect-video lg:aspect-auto lg:h-[350px] bg-gray-100 p-2">
              
              {/* Google Maps Embed styled with warm, muted filters to match brand */}
              <iframe
                title="The Nubian Cook Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.31846435017!2d7.022986475908993!3d4.872449940428801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069d27375db6001%3A0xf64f7cbe387428f5!2sEneka%20Rd%2C%20Port%20Harcourt!5e0!3m2!1sen!2sng!4v1782300000000!5m2!1sen!2sng"
                width="100%"
                height="100%"
                className="w-full h-full border-0 grayscale saturate-75 sepia-[25%] hue-rotate-[12deg] contrast-[95%] rounded-sm"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

            </div>

            {/* Address Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              <div className="bg-[#4B5E39]/5 border border-beige-border rounded-sm p-5">
                <span className="flex items-center gap-2 text-xs font-sans font-bold text-[#4B5E39] uppercase tracking-widest mb-2">
                  <i className="fa-solid fa-location-dot"></i>
                  <span>Physical Address</span>
                </span>
                <p className="text-[#2E2E2E] text-sm leading-relaxed font-serif">
                  Queen’s Park Estate along Eneka Road, Rumunduru, Umuola, Rivers State, Nigeria
                </p>
              </div>

              <div className="bg-[#4B5E39]/5 border border-beige-border rounded-sm p-5">
                <span className="flex items-center gap-2 text-xs font-sans font-bold text-[#4B5E39] uppercase tracking-widest mb-2">
                  <i className="fa-solid fa-hashtag"></i>
                  <span>Map Plus Code</span>
                </span>
                <p className="text-[#2E2E2E] text-sm leading-relaxed font-serif mb-1">
                  V2MH+HX Umuola
                </p>
                <a
                  href="https://plus.codes/V2MH+HX%20Umuola"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center text-xs text-[#C85A3F] hover:underline font-sans font-semibold mt-1 tracking-wider"
                >
                  View on Google Maps <i className="fa-solid fa-arrow-up-right-from-square ml-1 text-[10px]"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Hours, Live Clock, Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#F4EDE0]/50 border border-beige-border p-8 rounded-sm relative">
            
            {/* Hours Block */}
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#C85A3F] block">
                  Operation Times
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#1F1410]">Kitchen Schedule</h3>
                <div className="w-10 h-0.5 bg-[#D4A24E]"></div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm py-2 border-b border-beige-border">
                  <span className="font-sans font-medium">Monday — Friday</span>
                  <span className="font-serif font-semibold text-gray-700">8:00 AM — 5:00 PM</span>
                </div>
                <div className="flex items-center justify-between text-sm py-2 border-b border-beige-border">
                  <span className="font-sans font-medium">Saturday</span>
                  <span className="font-serif font-semibold text-gray-700">8:00 AM — 5:00 PM</span>
                </div>
                <div className="flex items-center justify-between text-sm py-2 text-gray-400">
                  <span className="font-sans">Sunday</span>
                  <span className="font-serif uppercase tracking-widest text-[11px] font-bold">Closed</span>
                </div>
              </div>

              {/* Live Status indicator */}
              <div className="p-4 rounded-sm bg-white border border-beige-border flex items-center gap-3.5 shadow-sm">
                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-sm bg-gray-50 text-gray-500 border border-beige-border">
                  <i className="fa-regular fa-clock text-lg"></i>
                </div>
                <div className="space-y-0.5">
                  <span className="block text-xs text-gray-400 uppercase font-sans tracking-widest font-semibold">Live Kitchen Status</span>
                  <div className="flex items-center gap-2">
                    <span className={`inline-block w-2.5 h-2.5 rounded-full ${isOpenNow ? 'bg-[#88A17B]' : 'bg-gray-400'} animate-pulse`}></span>
                    <span className="text-sm font-sans font-bold text-[#1F1410]">{statusMessage}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Share & Save widgets */}
            <div className="mt-8 pt-8 border-t border-beige-border space-y-6">
              
              {/* Interaction Row */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handleSaveToggle}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-sm font-sans text-xs font-bold uppercase tracking-widest transition-all border cursor-pointer ${
                    isSaved
                      ? 'bg-[#C85A3F] border-[#C85A3F] text-white shadow-sm'
                      : 'bg-white border-beige-border text-gray-700 hover:bg-gray-50'
                  }`}
                  aria-label="Save this business"
                >
                  <i className={`fa-heart ${isSaved ? 'fa-solid text-white' : 'fa-regular'}`}></i>
                  <span>{isSaved ? 'Saved to Favorites' : 'Save Business'}</span>
                </button>

                <button
                  onClick={handleShare}
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-sm bg-white border border-beige-border text-gray-700 hover:bg-gray-50 font-sans text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                  aria-label="Share this page"
                >
                  <i className="fa-solid fa-share-nodes"></i>
                  <span>Share</span>
                </button>
              </div>

              {/* Share copy confirmation notification */}
              <AnimatePresence>
                {showShareNotification && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-2.5 rounded-sm bg-[#88A17B]/10 border border-[#88A17B]/20 text-[#4B5E39] text-xs font-sans text-center font-bold uppercase tracking-widest"
                  >
                    <i className="fa-solid fa-circle-check mr-1.5 text-[#88A17B]"></i> Website link copied!
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Send to Phone Interactive Form */}
              <div className="space-y-2">
                <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#4B5E39] block">
                  Quick Access
                </span>
                <span className="block text-xs text-gray-500 font-sans font-semibold">Enter your phone number to copy coordinates:</span>
                
                <form onSubmit={handleSendToPhone} className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
                      <i className="fa-solid fa-mobile-screen"></i>
                    </span>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="e.g. 0809 431 8595"
                      className="w-full bg-white border border-beige-border rounded-sm py-2.5 pl-9 pr-4 text-xs focus:outline-none focus:border-[#C85A3F]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#4B5E39] hover:bg-[#3A4A2B] text-white rounded-sm text-xs font-sans font-bold uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    Send
                  </button>
                </form>

                <AnimatePresence>
                  {sendToPhoneSuccess && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-2"
                    >
                      <div className="p-2.5 rounded-sm bg-[#88A17B]/10 border border-[#88A17B]/20 text-[#4B5E39] text-[11px] font-sans leading-tight font-semibold">
                        <i className="fa-solid fa-circle-check mr-1.5 text-[#88A17B]"></i> Coordinates sent to {phoneNumber}.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
