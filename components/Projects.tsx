import React from 'react';
import { ArrowUpRight, Github, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="reveal mx-auto mt-20 max-w-6xl px-6 py-20">
      <div className="mb-16 md:flex md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl tracking-tight md:text-5xl font-manrope font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-white/60 font-sans">
             Showcasing my journey through data analysis, automation, and dashboard creation.
          </p>
        </div>
        <a href="#" className="hidden md:flex items-center gap-2 text-brand-400 hover:text-brand-300 font-medium transition-colors">
          View all on GitHub <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, idx) => (
          <article key={idx} className="group glass overflow-hidden rounded-2xl border border-white/10 hover:border-brand-500/30 transition-all duration-500 hover:shadow-glow flex flex-col">
            <div className="relative h-48 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1116] to-transparent z-10 opacity-60"></div>
              <img 
                src={project.image} 
                alt={project.title} 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4 z-20 flex gap-2">
                 <button className="p-2 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-white hover:text-black transition-colors">
                    <Github className="w-4 h-4" />
                 </button>
              </div>
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.map((tech, tIdx) => (
                  <span key={tIdx} className="px-2 py-1 rounded text-[10px] uppercase tracking-wider font-bold bg-white/5 text-white/60 border border-white/5">
                    {tech}
                  </span>
                ))}
              </div>
              
              <h3 className="text-xl font-bold font-manrope text-white mb-2 group-hover:text-brand-400 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-sm text-white/60 font-sans leading-relaxed flex-grow">
                {project.description}
              </p>
              
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                 <span className="text-xs text-white/40 font-mono">2024</span>
                 <a href="#" className="text-sm font-semibold text-white flex items-center gap-1 hover:gap-2 transition-all">
                    Case Study <ArrowRight className="w-4 h-4" />
                 </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      
      <div className="mt-8 text-center md:hidden">
        <a href="#" className="inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 font-medium">
          View all on GitHub <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default Projects;