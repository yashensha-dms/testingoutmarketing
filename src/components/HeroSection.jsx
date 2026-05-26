import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 bg-[#F5F5F0]">
      {/* Grid decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1B4F72/5_1px,transparent_1px),linear-gradient(to_bottom,#1B4F72/5_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.span 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold bg-[#F39C12]/10 text-[#F39C12] mb-6"
        >
          🚀 Kerala & Gulf's Leading Digital Agency
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-5xl sm:text-7xl font-extrabold tracking-tight text-[#1A1A1A] max-w-4xl mx-auto leading-[1.1] mb-8"
        >
          Brands That <span className="text-[#1B4F72] relative inline-block">Move People<span className="absolute bottom-1 left-0 w-full h-3 bg-[#F39C12]/30 -z-10"></span></span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-lg sm:text-xl text-[#1A1A1A]/70 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We help mid-size businesses in Kerala and the Gulf launch, scale, and dominate their markets through high-impact social media, performance ads, and brand design.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="/contact" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#1B4F72] text-[#F5F5F0] font-heading font-semibold text-base transition-custom hover:bg-[#1B4F72]/95 hover:shadow-lg hover:shadow-[#1B4F72]/20 hover:-translate-y-0.5">
            Work With Us
          </a>
          <a href="/courses" className="w-full sm:w-auto px-8 py-4 rounded-xl border-2 border-[#1B4F72]/20 text-[#1B4F72] font-heading font-semibold text-base transition-custom hover:bg-[#1B4F72]/5 hover:-translate-y-0.5">
            Explore Courses
          </a>
        </motion.div>
      </div>
    </section>
  );
}
