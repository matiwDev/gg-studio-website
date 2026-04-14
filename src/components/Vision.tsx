import React from 'react';

export default function Vision() {
  return (
    <section className="w-full bg-gg-white py-20 px-4 sm:px-6 lg:px-8 border-b-4 border-gg-black">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-block mb-6 transform -rotate-2">
            <span className="bg-gg-cyan text-gg-black font-serif font-bold text-xl px-4 py-2 brutal-border brutal-shadow-sm uppercase">
                The Mission
            </span>
        </div>
        <h2 className="font-serif font-black text-4xl md:text-6xl lg:text-7xl leading-tight text-gg-black uppercase mb-8">
          "Elevating your aesthetic through <span className="text-gg-fuchsia bg-gg-black px-2">precision</span>, <span className="text-gg-cyan underline decoration-4 decoration-gg-black underline-offset-4">color</span>, and self-care luxury."
        </h2>
        <p className="font-sans text-xl md:text-2xl font-medium text-gg-black/70 max-w-3xl mx-auto">
            At GG Beauty Studio, we don't just do nails. We curate vibes. Every set is a masterpiece, every appointment is a reset.
        </p>
      </div>
    </section>
  );
}
