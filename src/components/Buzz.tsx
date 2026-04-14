import React from 'react';
import { motion } from 'motion/react';

export default function Buzz() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gg-fuchsia via-gg-coral to-gg-pink relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 start-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="font-serif text-5xl md:text-6xl text-white mb-6 drop-shadow-md"
        >
          Seasonal Specials
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-sans text-xl md:text-2xl text-white/90 mb-10 font-light tracking-wide"
        >
          Mention <span className="font-bold text-white">THE GLOW</span> for 15% off your first visit this month!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <a 
            href="#booking-section" 
            className="bg-gg-coral text-white font-sans font-medium text-sm px-8 py-4 rounded-full shadow-lg hover:shadow-[0_0_20px_rgba(255,143,163,0.6)] hover:-translate-y-0.5 transition-all duration-300 uppercase tracking-widest inline-block"
          >
            Claim Offer
          </a>
        </motion.div>
      </div>
    </section>
  );
}
