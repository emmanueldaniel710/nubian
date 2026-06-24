/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import MenuSection from './components/MenuSection';
import ReviewsSection from './components/ReviewsSection';
import LocationSection from './components/LocationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';

export default function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const openOrderModal = () => setIsOrderModalOpen(true);
  const closeOrderModal = () => setIsOrderModalOpen(false);

  return (
    <div className="relative min-h-screen flex flex-col font-body bg-[#FDF9F2] text-[#2E2E2E] selection:bg-[#C85A3F]/20 selection:text-[#C85A3F]">
      {/* Sticky Header */}
      <Header onOpenOrderModal={openOrderModal} />

      {/* Main Single Page Sections */}
      <main className="flex-grow">
        
        {/* Hero Banner Section */}
        <Hero onOpenOrderModal={openOrderModal} />

        {/* About - The Nubian Promise */}
        <About />

        {/* Services - Takeaway & Delivery */}
        <Services />

        {/* Menu Grid - What's Cooking */}
        <MenuSection onOpenOrderModal={openOrderModal} />

        {/* Testimonials - 21 People Can't Be Wrong */}
        <ReviewsSection />

        {/* Find Us & Operating Hours */}
        <LocationSection />

        {/* Contact/Order CTA Form */}
        <ContactSection />

      </main>

      {/* Footer Branding & Links */}
      <Footer />

      {/* Interactive Order Hotline Overlay Modal */}
      <OrderModal isOpen={isOrderModalOpen} onClose={closeOrderModal} />
    </div>
  );
}
