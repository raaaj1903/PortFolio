import React from "react";
import { Award, ShieldCheck, Trophy, Target, Star } from "lucide-react";
import { motion } from "framer-motion";

export function Certifications({ certifications, achievements }) {
  
  // Custom mock badge colors for issuers
  const getIssuerBadgeStyles = (issuer) => {
    switch (issuer) {
      case "Microsoft":
        return "bg-blue-50 text-blue-600 border-blue-100";
      case "IBM":
        return "bg-cyan-50 text-cyan-600 border-cyan-100";
      case "DeepLearning.AI":
        return "bg-amber-50 text-amber-600 border-amber-100";
      default:
        return "bg-slate-50 text-slate-600 border-slate-100";
    }
  };

  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side: Certifications Grid */}
          <div className="lg:col-span-7 space-y-8">
            <div className="text-left">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 uppercase tracking-tight">
                Certifications
              </h2>
              <div className="w-12 h-1 bg-accent-blue rounded-full mt-2.5"></div>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="bg-slate-50 border border-gray-150 p-5 rounded-2xl flex items-center justify-between gap-4 group hover:bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-300"
                >
                  <div className="flex items-start gap-4 text-left">
                    <div className="p-3 bg-white border border-gray-200/60 text-accent-blue rounded-xl shadow-sm shrink-0 group-hover:scale-105 transition-transform">
                      <ShieldCheck className="w-5.5 h-5.5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-slate-800">
                        {cert.title}
                      </h4>
                      <div className="text-xs font-semibold text-slate-500 mt-0.5">
                        {cert.issuer}
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                        Completed: {cert.date}
                      </span>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1.5 rounded-xl text-[9px] font-bold uppercase tracking-wider border shrink-0 hidden sm:inline-block ${getIssuerBadgeStyles(cert.issuer)}`}>
                    {cert.badge}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Achievements List */}
          <div className="lg:col-span-5 space-y-8">
            <div className="text-left">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 uppercase tracking-tight">
                Key Achievements
              </h2>
              <div className="w-12 h-1 bg-accent-cyan rounded-full mt-2.5"></div>
            </div>

            <div className="space-y-4">
              {achievements.map((ach, index) => (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="p-5 rounded-2xl border border-gray-150 bg-slate-50/50 text-left space-y-2 group hover:bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-300"
                >
                  <div className="flex items-center gap-2.5 text-accent-blue font-bold font-display text-xs uppercase tracking-wide">
                    {index === 0 ? <Trophy className="w-4 h-4 text-amber-500" /> : index === 1 ? <Target className="w-4 h-4 text-rose-500" /> : <Star className="w-4 h-4 text-cyan-500 animate-pulse" />}
                    <span>{ach.title}</span>
                    <span className="text-[9px] text-slate-400 font-mono ml-auto">{ach.date}</span>
                  </div>
                  
                  <p className="text-xs text-slate-500 leading-relaxed pl-6.5">
                    {ach.detail}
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
