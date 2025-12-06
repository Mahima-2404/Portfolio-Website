import React from 'react';
import { SKILL_CATEGORIES } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="reveal mx-auto mt-20 max-w-6xl px-6 py-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl tracking-tight md:text-5xl font-manrope font-bold text-white mb-4">Technical Arsenal</h2>
        <p className="text-white/60 max-w-2xl mx-auto font-sans">
          A robust set of tools and technologies I use to turn data into meaningful stories.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {SKILL_CATEGORIES.map((category, idx) => (
          <div 
            key={idx} 
            className="glass group p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 border border-white/10"
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 group-hover:scale-110 transition-transform duration-300">
              {category.icon}
            </div>
            <h3 className="text-lg font-bold font-manrope text-white mb-3">{category.category}</h3>
            <ul className="space-y-2">
              {category.skills.map((skill, sIdx) => (
                <li key={sIdx} className="flex items-center gap-2 text-sm text-white/70 font-sans">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
