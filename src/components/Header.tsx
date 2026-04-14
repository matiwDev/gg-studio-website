import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lang, setLang] = useState<'EN' | 'HE'>('EN');
  const location = useLocation();

  const toggleLang = () => {
    const newLang = lang === 'EN' ? 'HE' : 'EN';
    setLang(newLang);
    document.documentElement.dir = newLang === 'HE' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('rtl', newLang === 'HE');
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/#services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact Me', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="/" className="font-serif font-bold text-4xl tracking-tight text-gg-dark hover:text-gg-coral transition-colors duration-300">
              GG.
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              link.href.startsWith('/#') ? (
                <a
                  key={link.name}
                  href={link.href === '/#services' && location.pathname === '/' ? '#services' : link.href}
                  className="font-sans font-medium text-sm text-gg-dark/80 hover:text-gg-coral uppercase tracking-widest transition-colors duration-300"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  className="font-sans font-medium text-sm text-gg-dark/80 hover:text-gg-coral uppercase tracking-widest transition-colors duration-300"
                >
                  {link.name}
                </Link>
              )
            ))}
            
            <button 
              onClick={toggleLang}
              className="glass-panel px-4 py-2 rounded-full font-sans font-medium text-xs text-gg-dark hover:text-gg-coral transition-colors flex items-center space-x-2 shadow-sm"
              aria-label="Toggle Language"
            >
              <Globe size={14} />
              <span>
                <span className={lang === 'EN' ? 'font-bold' : 'opacity-60'}>EN</span>
                <span className="mx-1 opacity-30">|</span>
                <span className={lang === 'HE' ? 'font-bold' : 'opacity-60'}>HE</span>
              </span>
            </button>

            <a 
              href="https://calendar.google.com/appointments/schedules/AcZssZ9..." 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gg-coral text-white font-sans font-medium text-sm px-8 py-3 rounded-full shadow-lg hover:shadow-[0_0_20px_rgba(255,143,163,0.6)] hover:-translate-y-0.5 transition-all duration-300 uppercase tracking-widest inline-block"
            >
              Book Now
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gg-dark hover:text-gg-coral focus:outline-none transition-colors"
            >
              {isMenuOpen ? <X size={28} strokeWidth={2} /> : <Menu size={28} strokeWidth={2} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-gg-bg/95 backdrop-blur-xl border-b border-gg-coral/20"
          >
            <div className="px-4 pt-4 pb-8 space-y-6 flex flex-col items-center">
              {navLinks.map((link) => (
                link.href.startsWith('/#') ? (
                  <a
                    key={link.name}
                    href={link.href === '/#services' && location.pathname === '/' ? '#services' : link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-serif font-medium text-2xl text-gg-dark hover:text-gg-coral transition-colors"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-serif font-medium text-2xl text-gg-dark hover:text-gg-coral transition-colors"
                  >
                    {link.name}
                  </Link>
                )
              ))}
              
              <button 
                onClick={toggleLang}
                className="glass-panel px-6 py-3 rounded-full font-sans font-medium text-sm text-gg-dark hover:text-gg-coral transition-colors flex items-center space-x-2 shadow-sm mt-2"
              >
                <Globe size={16} />
                <span>
                  <span className={lang === 'EN' ? 'font-bold' : 'opacity-60'}>EN</span>
                  <span className="mx-2 opacity-30">|</span>
                  <span className={lang === 'HE' ? 'font-bold' : 'opacity-60'}>HE</span>
                </span>
              </button>

              <a 
                href="https://calendar.google.com/appointments/schedules/AcZssZ9..." 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)} 
                className="w-full max-w-xs bg-gg-coral text-white font-sans font-medium text-sm px-8 py-4 rounded-full shadow-lg hover:shadow-[0_0_20px_rgba(255,143,163,0.6)] transition-all uppercase tracking-widest mt-4 text-center inline-block"
              >
                Book Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
