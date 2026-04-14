import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

const galleryItems = [
  { id: 1, src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop', tag: 'Gel-X', ratio: 'ratio-portrait' },
  { id: 2, src: 'https://images.unsplash.com/photo-1516975080661-46b085112520?q=80&w=800&auto=format&fit=crop', tag: 'Classic Mani', ratio: 'ratio-square' },
  { id: 3, src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop', tag: 'Nail Art', ratio: 'ratio-tall' },
  { id: 4, src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=800&auto=format&fit=crop', tag: 'Luxury Pedi', ratio: 'ratio-wide' },
  { id: 5, src: 'https://images.unsplash.com/photo-1595868545862-241281b3f715?q=80&w=800&auto=format&fit=crop', tag: 'Gel-X', ratio: 'ratio-square' },
  { id: 6, src: 'https://images.unsplash.com/photo-1589710751893-f9a6770ad71b?q=80&w=800&auto=format&fit=crop', tag: 'Nail Art', ratio: 'ratio-portrait' },
  { id: 7, src: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?q=80&w=800&auto=format&fit=crop', tag: 'Classic Mani', ratio: 'ratio-tall' },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-gg-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-gg-dark mb-4"
          >
            The Lookbook
          </motion.h1>
          <div className="w-16 h-1 bg-gg-coral mx-auto rounded-full"></div>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="relative group cursor-pointer break-inside-avoid"
              onClick={() => setSelectedImage(item.src)}
            >
              <div className={`w-full overflow-hidden organic-mask ${item.ratio} shadow-lg group-hover:shadow-[0_15px_35px_rgba(255,143,163,0.3)] transition-all duration-500`}>
                <img
                  src={item.src}
                  alt={item.tag}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Hover Tag */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="bg-white/80 backdrop-blur-md px-6 py-2 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <span className="font-sans font-semibold text-gg-dark tracking-widest uppercase text-sm">
                    {item.tag}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/40 backdrop-blur-xl"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 end-6 text-white hover:text-gg-coral transition-colors z-50 p-2 bg-black/20 rounded-full backdrop-blur-md"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Enlarged view"
              className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
