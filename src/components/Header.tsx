/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';

interface HeaderProps {
  onOpenOrderModal: () => void;
}

export default function Header({ onOpenOrderModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FDF9F2]/95 backdrop-blur-md shadow-sm py-3 border-b border-beige-border'
          : 'bg-[#FDF9F2] py-4 border-b border-beige-border/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Wordmark */}
          <a href="#home" className="flex items-center gap-2 group">
            <span className="flex items-center justify-center w-8 h-8 rounded-sm bg-[#C85A3F]/10 text-[#C85A3F] transition-transform duration-300 group-hover:rotate-12">
              <i className="fa-solid fa-utensils"></i>
            </span>
            <span className="text-xl sm:text-2xl font-serif font-bold text-[#C85A3F] tracking-tight">
              The Nubian Cook
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-[11px] font-sans font-semibold uppercase tracking-widest">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#2E2E2E] hover:text-[#C85A3F] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:08094318595"
              className="text-sm font-sans font-semibold text-[#4B5E39] hover:text-[#C85A3F] transition-colors"
            >
              <i className="fa-solid fa-phone mr-1"></i> 0809 431 8595
            </a>
            <button
              onClick={onOpenOrderModal}
              id="header-order-btn"
              className="px-6 py-2.5 bg-[#C85A3F] hover:bg-[#B0472F] text-white font-sans font-semibold text-xs uppercase tracking-widest rounded-sm shadow-sm transition-all duration-200 cursor-pointer"
            >
              Order Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={onOpenOrderModal}
              className="p-2 bg-[#C85A3F]/10 text-[#C85A3F] rounded-sm text-sm"
              aria-label="Order Hotline"
            >
              <i className="fa-solid fa-phone"></i>
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#2E2E2E] hover:text-[#C85A3F] transition-colors"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#FDF9F2] border-b border-beige-border px-4 pt-2 pb-6 space-y-3">
          <nav className="flex flex-col gap-4 py-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xs font-sans uppercase font-semibold text-[#2E2E2E] hover:text-[#C85A3F] tracking-widest py-1.5 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-beige-border flex flex-col gap-3">
            <a
              href="tel:08094318595"
              className="flex items-center justify-center gap-2 py-2.5 text-xs font-sans font-semibold text-[#4B5E39] border border-[#4B5E39]/20 rounded-sm bg-[#4B5E39]/5"
            >
              <i className="fa-solid fa-phone"></i>
              <span>0809 431 8595</span>
            </a>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenOrderModal();
              }}
              className="w-full py-3 bg-[#C85A3F] hover:bg-[#B0472F] text-white font-sans font-bold text-xs uppercase tracking-widest rounded-sm text-center shadow"
            >
              Order Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
