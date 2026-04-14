import React from 'react';
import { motion } from 'motion/react';

const sets = [
  { id: 1, title: 'Chrome Hearts', img: 'https://picsum.photos/seed/chrome_hearts/600/600' },
  { id: 2, title: 'Neon Drip', img: 'https://picsum.photos/seed/neon_drip/600/600' },
  { id: 3, title: 'Y2K Vibes', img: 'https://picsum.photos/seed/y2k_vibes/600/600' },
  { id: 4, title: 'Gothic Glam', img: 'https://picsum.photos/seed/gothic_glam/600/600' },
];

export default function Showcase() {
  return (
    <section id="gallery" className="w-full bg-gg-white py-20 px-4 sm:px-6 lg:px-8 border-b-4 border-gg-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="font-serif font-black text-5xl md:text-6xl text-gg-black uppercase mb-4">
            Featured Sets
          </h2>
          <div className="w-24 h-2 bg-gg-fuchsia mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {sets.map((set, index) => (
            <motion.div
              key={set.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative aspect-square w-full bg-gray-100 brutal-border brutal-shadow transition-transform duration-300 group-hover:-translate-y-2 group-hover:-translate-x-2 group-hover:shadow-[12px_12px_0px_0px_#FF3366]">
                <img
                  src={set.img}
                  alt={set.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Overlay Label */}
                <div className="absolute bottom-0 left-0 w-full bg-gg-white/90 border-t-4 border-gg-black p-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-serif font-bold text-xl text-gg-black uppercase">{set.title}</span>
                  <span className="font-sans font-bold text-gg-fuchsia">View Details &rarr;</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
