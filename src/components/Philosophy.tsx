import React from 'react';
import { motion } from 'motion/react';

export default function Philosophy() {
  return (
    <section className="w-full py-24 px-4 sm:px-6 lg:px-8 bg-gg-bg relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] lg:h-[800px] w-full max-w-md mx-auto lg:mx-0"
          >
            <div className="absolute inset-0 bg-gg-brown/20 rounded-[2rem] transform translate-x-6 translate-y-6"></div>
            <img
              src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=800&auto=format&fit=crop"
              alt="GG in her studio"
              className="relative w-full h-full object-cover rounded-[2rem] shadow-xl"
              referrerPolicy="no-referrer"
            />
            {/* Floating aesthetic badge */}
            <motion.div 
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -end-8 glass-panel p-6 rounded-full shadow-xl"
            >
              <div className="w-24 h-24 border border-gg-coral rounded-full flex items-center justify-center text-center">
                <span className="font-serif italic text-gg-coral text-sm leading-tight">Est.<br/>2026</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side: Copy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gg-dark mb-6 leading-tight">
              The Vision <br />
              <span className="italic text-gg-coral">Behind the Art.</span>
            </h2>
            <div className="w-16 h-1 bg-gg-brown mb-10"></div>
            
            <div className="space-y-6 font-sans text-lg text-gg-dark/80 font-light leading-relaxed">
              <p>
                Hi, I'm GG. I believe that getting your nails done shouldn't just be an errand—it should be an experience. A moment to pause, breathe, and treat yourself to the luxury you deserve.
              </p>
              <p>
                My philosophy is simple: healthy nails are the foundation of beautiful art. That's why I specialize in dry manicures and premium soft gel extensions, ensuring your natural nails stay strong while we create something stunning.
              </p>
              <p>
                Whether you're looking for a clean, minimalist aesthetic or intricate, hand-painted designs, my studio is a safe, welcoming space for you to express your unique vibe. Let's create something beautiful together.
              </p>
            </div>

            <div className="mt-12">
              <img 
                src="https://lh3.googleusercontent.com/u/0/d/14ymm97F4FD4ggR7A6UVw7Phdgyem0eFF" 
                alt="GG Signature" 
                className="h-16 opacity-60 filter invert-[20%] sepia-[10%] saturate-[500%] hue-rotate-[340deg]"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
