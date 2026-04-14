import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    text: 'GG completely transformed my nails. The attention to detail is unmatched, and the studio vibe is so relaxing!',
  },
  {
    id: 2,
    name: 'Elena Rodriguez',
    text: 'I’ve never had Gel-X last this long without lifting. The nail art was exactly what I pictured, but better.',
  },
  {
    id: 3,
    name: 'Chloe Kim',
    text: 'A true artist. The dry manicure process is so gentle, and my cuticles have never looked this flawless.',
  },
  {
    id: 4,
    name: 'Mia Thompson',
    text: 'Every appointment feels like a luxury spa day. GG is so warm and welcoming, I recommend her to everyone.',
  },
];

export default function Testimonials() {
  // Duplicate the array to create a seamless infinite scroll effect
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="w-full py-24 bg-gg-bg overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <h2 className="font-serif text-4xl md:text-5xl text-gg-dark mb-4">Client Love</h2>
        <div className="w-16 h-1 bg-gg-coral mx-auto rounded-full"></div>
      </div>

      {/* Carousel Container */}
      <div className="relative w-full flex overflow-hidden pb-[50px]">
        {/* Gradient Masks for smooth fade on edges */}
        <div className="absolute top-0 start-0 w-32 h-full bg-gradient-to-r rtl:bg-gradient-to-l from-gg-bg to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 end-0 w-32 h-full bg-gradient-to-l rtl:bg-gradient-to-r from-gg-bg to-transparent z-10 pointer-events-none"></div>

        <div className="flex space-x-8 px-4 w-max animate-marquee hover:[animation-play-state:paused]">
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.id}-${index}`}
              className="w-[350px] md:w-[450px] flex-shrink-0 glass-panel p-8 rounded-3xl shadow-lg"
            >
              <div className="flex space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="text-gg-gold" fill="currentColor" />
                ))}
              </div>
              <p className="font-serif text-xl text-gg-dark leading-relaxed mb-8 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gg-coral-light/30 rounded-full flex items-center justify-center font-serif font-bold text-gg-coral text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <span className="font-sans font-medium text-gg-dark tracking-wide uppercase text-sm">
                  {testimonial.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
