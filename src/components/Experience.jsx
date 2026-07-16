import React from "react";
import { Briefcase, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export function Experience({ experiences }) {
  return (
    <section id="experience" className="py-20 bg-slate-50/50 border-y border-gray-200/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 uppercase tracking-tight">
            Work Experience
          </h2>
          <div className="w-12 h-1 bg-accent-blue rounded-full mt-2.5"></div>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-slate-200/80 pl-6 ml-3 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group text-left"
            >
              {/* Timeline Dot Indicator */}
              <div className="absolute -left-[32.5px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-slate-50 bg-accent-blue shadow-sm group-hover:scale-110 transition-transform"></div>

              {/* Card Container */}
              <div className="bg-white border border-gray-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-300">
                
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4 pb-4 border-b border-slate-50">
                  <div className="space-y-0.5">
                    <h3 className="font-display font-bold text-base text-slate-800">
                      {exp.role}
                    </h3>
                    <div className="text-xs font-semibold text-accent-blue">
                      {exp.company}
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-400 font-mono bg-slate-50 border border-slate-100 px-3 py-1 rounded-full uppercase tracking-wider self-start sm:self-auto">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.duration}
                  </span>
                </div>

                {/* Bullets List */}
                <ul className="space-y-2.5 text-xs text-slate-500 leading-relaxed">
                  {exp.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 shrink-0"></span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
