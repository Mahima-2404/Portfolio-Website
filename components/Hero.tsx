import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 md:pt-48 md:pb-32 text-center">
      <div className="reveal active">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-brand-300 mb-8 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          Open to Work
        </div>
        
        <h1 className="text-5xl leading-tight tracking-tight md:text-7xl lg:text-8xl font-manrope font-semibold text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/50">
          Data Analyst <br className="hidden md:block" /> 
          &amp; Tech Enthusiast
        </h1>
        
        <p className="mx-auto mt-8 max-w-2xl text-lg text-white/70 md:text-xl font-sans leading-relaxed">
          Hi, I'm <span className="text-white font-semibold">{RESUME_DATA.name}</span>. 
          {RESUME_DATA.summary}
        </p>
        
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#projects" className="group flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-bold text-black hover:bg-gray-200 transition-all font-sans">
            View Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#" className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-3.5 text-base font-medium text-white hover:bg-white/10 transition-colors font-sans backdrop-blur-sm">
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="reveal absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 hidden lg:block opacity-50 pointer-events-none" style={{ animationDelay: '0.3s' }}>
        <div className="h-64 w-64 rounded-full border border-white/5 bg-gradient-to-br from-brand-500/10 to-transparent blur-2xl"></div>
      </div>
      <div className="reveal absolute bottom-0 right-0 translate-y-1/4 translate-x-1/4 hidden lg:block opacity-50 pointer-events-none" style={{ animationDelay: '0.5s' }}>
         <div className="h-96 w-96 rounded-full border border-white/5 bg-gradient-to-tl from-purple-500/10 to-transparent blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;
