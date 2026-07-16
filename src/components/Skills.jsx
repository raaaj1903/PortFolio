import React from "react";
import { Terminal, BarChart2, Cpu, Database, Code } from "lucide-react";
import { motion } from "framer-motion";

export function Skills({ skills }) {
  const getCategoryStyles = (category) => {
    switch (category) {
      case "Programming":
        return {
          icon: Terminal,
          badgeColor: "bg-blue-50 text-blue-600 border-blue-100",
          iconColor: "text-blue-500",
          hoverColor: "hover:border-blue-200"
        };
      case "Data Analytics":
        return {
          icon: BarChart2,
          badgeColor: "bg-cyan-50 text-cyan-600 border-cyan-100",
          iconColor: "text-cyan-500",
          hoverColor: "hover:border-cyan-200"
        };
      case "Machine Learning":
        return {
          icon: Cpu,
          badgeColor: "bg-indigo-50 text-indigo-600 border-indigo-100",
          iconColor: "text-indigo-500",
          hoverColor: "hover:border-indigo-200"
        };
      case "Database":
        return {
          icon: Database,
          badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
          iconColor: "text-emerald-500",
          hoverColor: "hover:border-emerald-200"
        };
      case "Development":
        return {
          icon: Code,
          badgeColor: "bg-amber-50 text-amber-600 border-amber-100",
          iconColor: "text-amber-500",
          hoverColor: "hover:border-amber-200"
        };
      default:
        return {
          icon: Code,
          badgeColor: "bg-slate-50 text-slate-600 border-slate-100",
          iconColor: "text-slate-500",
          hoverColor: "hover:border-slate-200"
        };
    }
  };

  return (
    <section id="skills" className="py-20 bg-slate-50/50 border-y border-gray-200/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 uppercase tracking-tight">
            Core Skill Sets
          </h2>
          <div className="w-12 h-1 bg-accent-blue rounded-full mt-2.5"></div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skillGroup, index) => {
            const config = getCategoryStyles(skillGroup.category);
            const Icon = config.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`bg-white border border-gray-200/80 rounded-2xl p-6 transition-all duration-300 shadow-sm ${config.hoverColor} hover:shadow-md hover:-translate-y-1`}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2 rounded-xl bg-slate-50 border border-slate-100 ${config.iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-slate-800 text-sm tracking-wide uppercase">
                    {skillGroup.category}
                  </h3>
                </div>

                {/* Skills Pills */}
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${config.badgeColor}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
