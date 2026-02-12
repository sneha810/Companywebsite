import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ProjectShowcase from './components/ProjectShowcase';
import SmoothScroll from './components/SmoothScroll';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import WhyUsModal from './components/WhyUsModal';
import { useState } from 'react';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isWhyUsOpen, setIsWhyUsOpen] = useState(false);

  return (
    <SmoothScroll>
      <main style={{ backgroundColor: '#000' }}>
        <Navbar
          onContactClick={() => setIsContactOpen(true)}
          onWhyUsClick={() => setIsWhyUsOpen(true)}
        />
        <Hero />
        <Features />
        <ProjectShowcase />
        <Footer />
        <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        <WhyUsModal isOpen={isWhyUsOpen} onClose={() => setIsWhyUsOpen(false)} />
      </main>
    </SmoothScroll>
  );
}

export default App;
