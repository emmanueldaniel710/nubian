/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function Services() {
  return (
    <section id="services" className="py-20 bg-[#F4EDE0]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase font-sans tracking-widest text-[#C85A3F] font-bold">
            Service Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1F1410]">
            How to Enjoy Our Meals
          </h2>
          <div className="w-16 h-1 bg-[#D4A24E] mx-auto"></div>
          <p className="text-gray-600 font-sans">
            Whether you want to swing by our estate kitchen or prefer piping-hot meals dispatched directly to you, we have you fully covered.
          </p>
        </div>

        {/* Dual Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Pick Up Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#FDF9F2] rounded-sm p-8 shadow-sm border border-beige-border border-t-4 border-t-[#4B5E39] flex flex-col md:flex-row items-start gap-6 group hover:shadow-md transition-all duration-300"
          >
            <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-sm bg-[#D4A24E]/10 text-[#D4A24E] group-hover:bg-[#C85A3F]/10 group-hover:text-[#C85A3F] transition-all duration-300 border border-beige-border">
              <i className="fa-solid fa-bag-shopping text-2xl"></i>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-serif font-bold text-[#1F1410] tracking-tight">
                Pick Up & Takeaway
              </h3>
              <p className="text-[#2E2E2E] text-sm leading-relaxed">
                Swing by Queen’s Park Estate along Eneka Road, Rumunduru, Umuola. Your order will be pristine, carefully packaged in eco-friendly warm containers, and waiting for you.
              </p>
              <span className="inline-flex items-center text-xs font-sans tracking-widest font-bold uppercase text-[#4B5E39] pt-2">
                <i className="fa-solid fa-location-dot mr-1.5"></i> Easy estate access
              </span>
            </div>
          </motion.div>

          {/* Delivery Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#FDF9F2] rounded-sm p-8 shadow-sm border border-beige-border border-t-4 border-t-[#4B5E39] flex flex-col md:flex-row items-start gap-6 group hover:shadow-md transition-all duration-300"
          >
            <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-sm bg-[#D4A24E]/10 text-[#D4A24E] group-hover:bg-[#C85A3F]/10 group-hover:text-[#C85A3F] transition-all duration-300 border border-beige-border">
              <i className="fa-solid fa-motorcycle text-2xl"></i>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-serif font-bold text-[#1F1410] tracking-tight">
                Piping Hot Delivery
              </h3>
              <p className="text-[#2E2E2E] text-sm leading-relaxed">
                Enjoy home-style luxury delivered straight to your residence or workplace in Port Harcourt. Our thermal delivery bags guarantee your meal arrives exactly as if it just left our oven.
              </p>
              <span className="inline-flex items-center text-xs font-sans tracking-widest font-bold uppercase text-[#4B5E39] pt-2">
                <i className="fa-solid fa-truck-ramp-box mr-1.5"></i> Fast dispatch agents
              </span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
