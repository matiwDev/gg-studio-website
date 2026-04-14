import React from 'react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center overflow-hidden">
      {/* Decorative background blur elements */}
      <div className="absolute top-20 start-10 w-72 h-72 bg-gg-coral/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 end-20 w-96 h-96 bg-gg-coral-light/20 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Typography */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-start z-10"
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-gg-dark leading-[1.1] mb-6">
              Artistry at <br />
              <span className="italic text-gg-coral">your Fingertips.</span>
            </h1>
            <p className="font-sans text-lg md:text-xl text-gg-dark/70 max-w-lg mx-auto lg:mx-0 mb-10 font-light leading-relaxed">
              Bespoke nail designs tailored to your unique vibe. Experience luxury self-care elevated to an art form.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
              <a 
                href="https://calendar.google.com/appointments/schedules/AcZssZ9..." 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gg-coral text-white font-sans font-medium text-sm px-8 py-4 rounded-full shadow-[0_8px_20px_rgba(255,143,163,0.4)] hover:shadow-[0_0_25px_rgba(255,143,163,0.7)] hover:-translate-y-1 transition-all duration-300 uppercase tracking-widest w-full sm:w-auto text-center inline-block"
              >
                Book an Appointment
              </a>
              <a href="#services" className="font-sans font-medium text-sm text-gg-dark hover:text-gg-coral uppercase tracking-widest transition-colors duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-gg-coral hover:after:w-full after:transition-all after:duration-300">
                Explore Services
              </a>
            </div>
          </motion.div>

          {/* Right Side: Floating Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[400px] sm:h-[500px] lg:h-[700px] flex justify-center items-center z-10"
          >
            <motion.div
              animate={{ y: [-15, 15, -15] }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="relative w-full h-full max-w-[280px] sm:max-w-md lg:max-w-lg overflow-visible"
            >
              {/* Using a high-quality hand/manicure placeholder */}
              <img 
                src="https://lh3.googleusercontent.com/u/0/d/1I-P_O0g8ICRjKtGVF_0KbEajwCqpXu0S" 
                alt="Elegant Manicure" 
                className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.3)]"
                referrerPolicy="no-referrer"
              />
              
              {/* Decorative floating accent */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-10 -start-10 w-32 h-32 border border-gg-coral/30 rounded-full border-dashed"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
