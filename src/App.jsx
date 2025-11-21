import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/ui/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Career from './sections/Career';
import Creative from './sections/Creative';
import Books from './sections/Books';
import YouTube from './sections/YouTube';
import Contact from './sections/Contact';

function App() {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <main className="bg-black min-h-screen text-white selection:bg-white selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Career />
      <Creative />
      <Books />
      <YouTube />
      <Contact />
      {/* Other sections will go here */}
    </main>
  );
}

export default App;
