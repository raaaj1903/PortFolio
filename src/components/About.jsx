import React from "react";
import { GraduationCap, Target, Heart } from "lucide-react";
import { motion } from "framer-motion";

export function About({ aboutData }) {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 uppercase tracking-tight">
            About Me
          </h2>
          <div className="w-12 h-1 bg-accent-blue rounded-full mt-2.5"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Left Column: Goals & Passions */}
          <div className="md:col-span-7 space-y-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="flex items-center gap-2.5 text-accent-blue font-bold font-display text-sm tracking-wide uppercase">
                <Target className="w-4 h-4" />
                <span>Career Goals</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                {aboutData.goals}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="flex items-center gap-2.5 text-accent-cyan font-bold font-display text-sm tracking-wide uppercase">
                <Heart className="w-4 h-4" />
                <span>Passion for Analytics & AI</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                {aboutData.passion}
              </p>
            </div>
          </div>

          {/* Right Column: Timeline / Education */}
          <div className="md:col-span-5 relative space-y-6">
            <div className="flex items-center gap-2.5 text-slate-700 font-bold font-display text-sm tracking-wide uppercase mb-2">
              <GraduationCap className="w-5.5 h-5.5 text-accent-blue" />
              <span>Education Timeline</span>
            </div>

            <div className="relative border-l-2 border-slate-100 pl-6 ml-3 space-y-8">
              {aboutData.education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline Dot Indicator */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-white bg-accent-blue shadow-sm group-hover:scale-110 transition-transform"></div>
                  
                  <span className="text-[10px] font-bold text-accent-blue font-mono bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {edu.duration}
                  </span>
                  
                  <h4 className="font-display font-bold text-sm text-slate-800 mt-2">
                    {edu.degree}
                  </h4>
                  
                  <div className="text-xs font-semibold text-slate-500 mt-0.5">
                    {edu.institution} • <span className="text-emerald-600 font-mono">{edu.gpa}</span>
                  </div>
                  
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {edu.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
