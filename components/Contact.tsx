import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="reveal mx-auto mt-20 max-w-4xl px-6 py-20 pb-32">
      <div className="glass relative overflow-hidden rounded-3xl p-8 md:p-12 text-center border border-white/10">
        <h2 className="text-3xl tracking-tight md:text-5xl font-manrope font-bold mb-6">Let's Connect</h2>
        <p className="mx-auto max-w-xl text-white/70 font-sans mb-10 text-lg">
          Currently exploring new opportunities in Data Analysis and Development.
          Feel free to reach out if you have a question or just want to say hi!
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <a href={`mailto:${RESUME_DATA.contact.email}`} className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-white/5 transition-colors group">
            <div className="p-3 rounded-full bg-brand-500/10 text-brand-400 group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6" />
            </div>
            <span className="text-sm text-white/80">{RESUME_DATA.contact.email}</span>
          </a>
          
          <div className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-white/5 transition-colors group">
            <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform">
              <Phone className="w-6 h-6" />
            </div>
            <span className="text-sm text-white/80">{RESUME_DATA.contact.phone}</span>
          </div>

          <div className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-white/5 transition-colors group">
            <div className="p-3 rounded-full bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform">
              <MapPin className="w-6 h-6" />
            </div>
            <span className="text-sm text-white/80">{RESUME_DATA.contact.location}</span>
          </div>
        </div>
        
        <div className="flex justify-center gap-4">
           <a href={RESUME_DATA.socials.linkedin} className="px-6 py-3 rounded-full bg-white text-black font-bold flex items-center gap-2 hover:bg-gray-200 transition-colors">
              <Linkedin className="w-5 h-5" /> LinkedIn
           </a>
           <a href={RESUME_DATA.socials.github} className="px-6 py-3 rounded-full border border-white/20 bg-white/5 text-white font-bold flex items-center gap-2 hover:bg-white/10 transition-colors">
              <Github className="w-5 h-5" /> GitHub
           </a>
        </div>

        {/* Ambient Glow */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500 opacity-20 blur-3xl"></div>
      </div>
    </section>
  );
};

export default Contact;
