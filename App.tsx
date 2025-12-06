import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Background from './components/Background';
import { useReveal } from './hooks/useReveal';

function App() {
  useReveal();

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden selection:bg-brand-500/30 selection:text-brand-200">
      <Background />
      <Navbar />
      
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
