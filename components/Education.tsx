import React from 'react';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';
import { EDUCATION, CERTIFICATES } from '../constants';

const Education: React.FC = () => {
  return (
    <section id="education" className="reveal mx-auto mt-20 max-w-5xl px-6 py-20">
       <div className="grid md:grid-cols-2 gap-16">
         
         {/* Education Column */}
         <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 rounded-lg bg-blue-500/20 text-blue-400">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-manrope font-bold">Education</h2>
            </div>
            
            <div className="space-y-8 border-l-2 border-white/10 ml-3 pl-8 relative">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="relative group">
                  <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full border-4 border-[#0f1116] bg-brand-500 transition-transform group-hover:scale-125"></span>
                  <div className="glass p-5 rounded-xl border border-white/5 hover:border-white/20 transition-colors">
                    <h3 className="text-xl font-bold text-white font-manrope">{edu.degree}</h3>
                    <p className="text-brand-300 font-medium mt-1">{edu.institution}</p>
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-white/50 font-sans">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {edu.year}</span>
                      {edu.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {edu.location}</span>}
                    </div>
                    {edu.details && (
                      <div className="mt-3 inline-block rounded bg-white/5 px-2 py-1 text-xs font-semibold text-white/80">
                        {edu.details}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
         </div>

         {/* Certificates Column */}
         <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 rounded-lg bg-purple-500/20 text-purple-400">
                <Award className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-manrope font-bold">Certificates</h2>
            </div>

            <div className="grid gap-4">
              {CERTIFICATES.map((cert, idx) => (
                <div key={idx} className="glass p-6 rounded-xl border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all group">
                   <div className="flex items-start gap-4">
                      <div className="mt-1 h-2 w-2 rounded-full bg-purple-500 group-hover:shadow-[0_0_10px_rgba(168,85,247,0.5)] transition-shadow"></div>
                      <p className="text-lg font-medium text-white/90 leading-snug font-manrope">{cert}</p>
                   </div>
                </div>
              ))}
              
              {/* Additional generic cards for visual balance if needed */}
               <div className="glass p-6 rounded-xl border border-white/5 border-dashed flex items-center justify-center text-white/40">
                  <span className="text-sm">More loading...</span>
               </div>
            </div>
         </div>

       </div>
    </section>
  );
};

export default Education;
