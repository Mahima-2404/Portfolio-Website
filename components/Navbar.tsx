import React, { useState, useEffect } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navLinks = [
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'glass py-3' : 'py-5'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-2 text-xl font-bold tracking-tight font-manrope text-white">
            <Sparkles className="h-6 w-6 text-brand-400" />
            <span>Mahima<span className="text-brand-400">.</span>Ghosh</span>
          </a>
          
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                className="text-sm font-medium text-white/80 hover:text-white transition-colors font-sans"
              >
                {link.name}
              </a>
            ))}
          </nav>
          
          <div className="hidden md:flex">
             <a href="#contact" className="rounded-full bg-white px-5 py-2 text-sm font-bold text-black hover:bg-gray-200 transition-colors font-sans">
              Get in Touch
            </a>
          </div>

          <button 
            onClick={toggleMenu} 
            className="md:hidden text-white hover:opacity-80 p-1"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-24 px-6 md:hidden flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-medium text-white hover:text-brand-400 transition-colors font-manrope"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-4 rounded-full bg-white px-8 py-3 text-base font-bold text-black hover:bg-gray-200 transition-colors font-sans"
          >
             Get in Touch
          </a>
        </div>
      )}
    </>
  );
};

export default Navbar;
