import React from 'react';
import { Sparkles } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0f1116]/80 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 text-lg font-semibold text-white/90 font-manrope">
          <Sparkles className="h-5 w-5 text-brand-400" />
          <span>Mahima Ghosh</span>
        </div>
        
        <p className="text-sm text-white/40 font-sans">
          © {new Date().getFullYear()} All rights reserved. Built with React & Tailwind.
        </p>

        <div className="flex gap-6 text-sm font-medium text-white/60">
           <a href="#" className="hover:text-brand-400 transition-colors">Resume</a>
           <a href="#" className="hover:text-brand-400 transition-colors">Projects</a>
           <a href="#" className="hover:text-brand-400 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
