import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Buzz from './components/Buzz';
import Callout from './components/Callout';
import Testimonials from './components/Testimonials';
import Philosophy from './components/Philosophy';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Buzz />
      <Callout />
      <Testimonials />
      <Philosophy />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div id="top" className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
