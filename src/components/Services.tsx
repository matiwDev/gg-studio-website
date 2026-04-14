import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

const specialties = [
  {
    id: 1,
    title: 'Gel-X Extensions',
    description: 'Flawless length and durability with our premium soft gel extension system.',
    price: '$85',
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop',
    complex: false,
  },
  {
    id: 2,
    title: 'Classic Mani',
    description: 'Precision cuticle care and shaping for a pristine, long-lasting finish.',
    price: '$45',
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop',
    complex: false,
  },
  {
    id: 3,
    title: 'Luxury Pedi',
    description: 'Relaxing foot care with exfoliation, massage, and perfect polish application.',
    price: '$65',
    img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop',
    complex: false,
  },
  {
    id: 4,
    title: 'Custom Nail Art',
    description: 'Hand-painted miniature masterpieces tailored to your unique aesthetic.',
    price: '$25+',
    img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop',
    complex: true,
  }
];

export default function Services() {
  const handleWhatsAppQuote = (serviceTitle: string) => {
    const isHebrew = document.documentElement.dir === 'rtl';
    const text = isHebrew 
      ? `היי GG! אני מעוניינת ב${serviceTitle}.`
      : `Hi GG! I'm interested in the ${serviceTitle}.`;
    const url = `https://wa.me/972528555696?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="services" className="w-full py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gg-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl text-gg-dark mb-4"
          >
            Our Specialties
          </motion.h2>
          <div className="w-16 h-1 bg-gg-coral mx-auto rounded-full"></div>
        </div>

        {/* Auto-fill responsive grid */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8">
          {specialties.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-5 rounded-2xl shadow-lg hover:shadow-[0_15px_35px_rgba(255,143,163,0.15)] hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl mb-6">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="flex flex-col flex-grow px-2">
                <h3 className="font-serif text-2xl text-gg-dark mb-3">{service.title}</h3>
                <p className="font-sans text-gg-dark/70 text-sm leading-relaxed flex-grow mb-6">
                  {service.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="font-sans font-semibold text-gg-coral tracking-wide text-sm uppercase">
                    Starting at {service.price}
                  </div>
                  <button
                    onClick={() => handleWhatsAppQuote(service.title)}
                    className="text-gg-fuchsia hover:text-white hover:bg-gg-fuchsia transition-all flex items-center space-x-1 bg-gg-fuchsia/10 px-3 py-1.5 rounded-full"
                    title="Get Custom Quote via WhatsApp"
                  >
                    <MessageCircle size={16} />
                    <span className="font-sans text-xs font-medium uppercase tracking-wider">Quote</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
