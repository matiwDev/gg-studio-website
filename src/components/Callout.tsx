import React from 'react';
import { motion } from 'motion/react';

export default function Callout() {
  return (
    <section id="booking-section" className="w-full py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gg-bg via-gg-sand/50 to-gg-bg relative overflow-hidden">
      {/* Decorative floating orbs */}
      <motion.div 
        animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 start-1/4 w-64 h-64 bg-gg-coral-light/20 rounded-full blur-3xl -z-10"
      />
      <motion.div 
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 end-1/4 w-80 h-80 bg-gg-pink/20 rounded-full blur-3xl -z-10"
      />

      <div className="max-w-3xl mx-auto text-center z-10 relative">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-5xl md:text-7xl text-gg-dark mb-8"
        >
          Ready to <span className="italic text-gg-coral">Glow?</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-sans text-lg md:text-xl text-gg-dark/70 mb-12 font-light"
        >
          Secure your spot and treat yourself to the ultimate nail care experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <a 
            href="https://calendar.google.com/appointments/schedules/AcZssZ9..." 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-gg-coral text-white font-sans font-medium text-lg px-12 py-5 rounded-full shadow-[0_10px_30px_rgba(255,143,163,0.4)] hover:shadow-[0_0_35px_rgba(255,143,163,0.7)] hover:-translate-y-1 transition-all duration-300 uppercase tracking-widest inline-block"
          >
            Book Your Session
          </a>
        </motion.div>
      </div>
    </section>
  );
}
