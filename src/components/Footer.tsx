import React from 'react';
import { MapPin, Clock, ArrowUp, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-gg-dark text-gg-bg pt-20 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 mb-20">
          
          {/* Column 1: Visit the Studio */}
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <MapPin className="text-gg-coral" size={28} />
              <h3 className="font-serif text-3xl text-white">Visit the Studio</h3>
            </div>
            <div className="font-sans text-white/70 font-light tracking-wide space-y-6">
              <p className="text-lg leading-relaxed">
                Khibat Tsiyon St 38<br />
                Apt 2, Israel<br />
                Ramat Gan
              </p>
              <a 
                href="http://maps.google.com/?q=Hivat+tzion+38,+Ramat+Gan" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-gg-fuchsia hover:text-white uppercase tracking-widest text-sm font-medium transition-colors border-b border-gg-fuchsia hover:border-white pb-1"
              >
                Open in Maps &rarr;
              </a>
            </div>
          </div>

          {/* Column 2: Studio Hours */}
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <Clock className="text-gg-coral" size={28} />
              <h3 className="font-serif text-3xl text-white">Studio Hours</h3>
            </div>
            <ul className="space-y-4 font-sans text-white/70 font-light tracking-wide">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Sunday - Thursday</span>
                <span>09:00 AM - 3:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Friday</span>
                <span>9:00 AM - 17:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2 text-gg-coral/80">
                <span>Saturday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Minimalist Bottom Footer */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="font-sans text-sm text-white/50 tracking-widest uppercase">
            GG © 2024
          </div>
          
          <div className="flex items-center space-x-6">
            <a href="#" className="text-white/50 hover:text-gg-fuchsia transition-colors" aria-label="Instagram">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-white/50 hover:text-gg-fuchsia transition-colors" aria-label="Facebook">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-white/50 hover:text-gg-fuchsia transition-colors font-sans font-bold text-sm tracking-widest" aria-label="TikTok">
              TIKTOK
            </a>
          </div>

          <button 
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-white/50 hover:text-gg-fuchsia transition-colors group"
          >
            <span className="font-sans text-sm tracking-widest uppercase">Back to Top</span>
            <div className="p-2 rounded-full bg-white/5 group-hover:bg-gg-fuchsia/20 transition-colors">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
