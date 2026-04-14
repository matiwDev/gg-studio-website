import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function Contact() {
  const handleWhatsAppClick = () => {
    const isHebrew = document.documentElement.dir === 'rtl';
    const text = isHebrew 
      ? 'היי, אשמח לקבוע תור!'
      : 'Hi, I would like to book an appointment!';
    const url = `https://wa.me/972528555696?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-gg-bg flex items-center justify-center">
      <div className="max-w-3xl w-full mx-auto relative">
        {/* Decorative floating orbs */}
        <motion.div 
          animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-10 -start-10 w-64 h-64 bg-gg-coral-light/30 rounded-full blur-3xl -z-10"
        />
        <motion.div 
          animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-10 -end-10 w-80 h-80 bg-gg-pink/30 rounded-full blur-3xl -z-10"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-8 sm:p-12 rounded-[40px] shadow-2xl relative overflow-hidden"
        >
          <div className="text-center mb-10">
            <h1 className="font-serif text-4xl md:text-5xl text-gg-dark mb-4">
              Get in Touch
            </h1>
            <p className="font-sans text-gg-dark/70 font-light text-lg">
              Ready for your glow up? Drop us a message.
            </p>
          </div>

          <form 
            action="https://formspree.io/f/gabrielamw88@gmail.com" 
            method="POST" 
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="block font-sans text-sm font-medium text-gg-dark rtl:text-right">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full bg-[#FDFBF7] border-2 border-[#EAD8D4] rounded-2xl px-4 py-3 font-sans text-gg-dark placeholder:text-gg-dark/40 focus:outline-none focus:ring-2 focus:ring-gg-coral/50 focus:border-[#FF8FA3] transition-all rtl:text-right leading-normal"
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="block font-sans text-sm font-medium text-gg-dark rtl:text-right">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full bg-[#FDFBF7] border-2 border-[#EAD8D4] rounded-2xl px-4 py-3 font-sans text-gg-dark placeholder:text-gg-dark/40 focus:outline-none focus:ring-2 focus:ring-gg-coral/50 focus:border-[#FF8FA3] transition-all rtl:text-right leading-normal"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="service" className="block font-sans text-sm font-medium text-gg-dark rtl:text-right">
                Service Requested
              </label>
              <select
                id="service"
                name="service"
                className="w-full bg-[#FDFBF7] border-2 border-[#EAD8D4] rounded-2xl px-4 py-3 font-sans text-gg-dark focus:outline-none focus:ring-2 focus:ring-gg-coral/50 focus:border-[#FF8FA3] transition-all rtl:text-right appearance-none leading-normal"
              >
                <option value="">Select a service...</option>
                <option value="gel-x">Gel-X Extensions</option>
                <option value="mani">Classic Mani</option>
                <option value="pedi">Luxury Pedi</option>
                <option value="art">Custom Nail Art</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="block font-sans text-sm font-medium text-gg-dark rtl:text-right">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full bg-[#FDFBF7] border-2 border-[#EAD8D4] rounded-2xl px-4 py-3 font-sans text-gg-dark placeholder:text-gg-dark/40 focus:outline-none focus:ring-2 focus:ring-gg-coral/50 focus:border-[#FF8FA3] transition-all rtl:text-right resize-none leading-normal"
                placeholder="Tell us about your vibe..."
              ></textarea>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="submit"
                className="bg-gg-dark text-white font-sans font-medium text-sm px-10 py-4 rounded-full shadow-lg hover:bg-gg-fuchsia hover:shadow-[0_0_25px_rgba(255,51,102,0.6)] hover:-translate-y-1 transition-all duration-300 uppercase tracking-widest w-full sm:w-auto"
              >
                Send Message
              </button>
              
              <span className="text-gg-dark/50 font-sans text-sm italic">or</span>

              <button
                type="button"
                onClick={handleWhatsAppClick}
                className="bg-[#25D366] text-white font-sans font-medium text-sm px-8 py-4 rounded-full shadow-lg hover:shadow-[0_0_25px_rgba(37,211,102,0.6)] hover:-translate-y-1 transition-all duration-300 uppercase tracking-widest w-full sm:w-auto flex items-center justify-center space-x-2"
              >
                <MessageCircle size={18} />
                <span>WhatsApp Us</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
