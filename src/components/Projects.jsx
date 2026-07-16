import React, { useState } from "react";
import { ExternalLink, Database, FileText, Cpu, BarChart2, Sparkles, TrendingUp } from "lucide-react";

// Inline SVG — Github was removed from lucide-react v1.0+
const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
import { motion, AnimatePresence } from "framer-motion";

export function Projects({ projects }) {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Analytics", "Machine Learning", "AI & NLP"];

  // Filter project cards
  const filteredProjects = projects.filter((project) => {
    if (filter === "All") return true;
    return project.category === filter;
  });

  // Render a custom geometric SVG cover art for each project based on its id/title
  const renderCoverArt = (id) => {
    switch (id) {
      case 1: // Zomato Data Analysis
        return (
          <div className="relative w-full h-44 bg-gradient-to-br from-rose-50 to-red-100/50 flex items-center justify-center overflow-hidden border-b border-gray-100">
            <div className="absolute inset-0 opacity-[0.03] grid-dots"></div>
            {/* Visualizing rating distributions/clusters */}
            <div className="relative flex items-end justify-center gap-2 h-20 w-44">
              <div className="w-5 bg-red-400 rounded-t-md h-[40%] animate-pulse"></div>
              <div className="w-5 bg-red-500 rounded-t-md h-[70%]"></div>
              <div className="w-5 bg-rose-600 rounded-t-md h-[95%]"></div>
              <div className="w-5 bg-rose-500 rounded-t-md h-[60%]"></div>
              <div className="w-5 bg-rose-400 rounded-t-md h-[30%]"></div>
            </div>
            <div className="absolute top-3 left-3 p-1.5 rounded-lg bg-white border border-red-100 text-red-500 shadow-sm">
              <BarChart2 className="w-4 h-4" />
            </div>
          </div>
        );
      case 2: // Retail Sales Dashboard
        return (
          <div className="relative w-full h-44 bg-gradient-to-br from-blue-50 to-indigo-100/50 flex items-center justify-center overflow-hidden border-b border-gray-100">
            <div className="absolute inset-0 opacity-[0.03] grid-dots"></div>
            {/* Sales Dashboard KPIs visual */}
            <div className="relative w-52 h-24 bg-white border border-slate-100 rounded-xl shadow-md p-3 space-y-2 flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Revenue YTD</span>
                <span className="text-[8px] font-mono bg-emerald-50 text-emerald-600 px-1 py-0.5 rounded font-bold">+18.4%</span>
              </div>
              <div className="text-lg font-bold text-slate-800 font-display">$84,120</div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-accent-blue rounded-full w-3/4"></div>
              </div>
            </div>
            <div className="absolute top-3 left-3 p-1.5 rounded-lg bg-white border border-blue-100 text-accent-blue shadow-sm">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
        );
      case 3: // Customer Churn Prediction
        return (
          <div className="relative w-full h-44 bg-gradient-to-br from-cyan-50 to-teal-100/50 flex items-center justify-center overflow-hidden border-b border-gray-100">
            <div className="absolute inset-0 opacity-[0.03] grid-dots"></div>
            {/* Churn flow diagram nodes */}
            <div className="relative flex items-center gap-6 z-10">
              <div className="w-10 h-10 rounded-xl bg-white border border-cyan-100 shadow-sm flex items-center justify-center text-cyan-500 font-bold font-mono text-xs">IN</div>
              <div className="flex flex-col gap-2">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping"></div>
                <div className="w-12 h-0.5 bg-dashed bg-cyan-200"></div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-500 shadow-md flex items-center justify-center text-white"><Cpu className="w-5 h-5" /></div>
              <div className="flex flex-col gap-2">
                <div className="w-12 h-0.5 bg-dashed bg-teal-200"></div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white border border-teal-100 shadow-sm flex items-center justify-center text-teal-500 font-bold font-mono text-xs">OUT</div>
            </div>
            <div className="absolute top-3 left-3 p-1.5 rounded-lg bg-white border border-cyan-100 text-cyan-500 shadow-sm">
              <Cpu className="w-4 h-4" />
            </div>
          </div>
        );
      case 4: // House Price Prediction
        return (
          <div className="relative w-full h-44 bg-gradient-to-br from-purple-50 to-violet-100/50 flex items-center justify-center overflow-hidden border-b border-gray-100">
            <div className="absolute inset-0 opacity-[0.03] grid-dots"></div>
            {/* Regression scatter visual */}
            <svg className="w-48 h-20 text-violet-400" viewBox="0 0 100 40">
              <circle cx="15" cy="30" r="2" fill="currentColor" opacity="0.6" />
              <circle cx="30" cy="25" r="2" fill="currentColor" />
              <circle cx="45" cy="28" r="2" fill="currentColor" opacity="0.6" />
              <circle cx="60" cy="18" r="2" fill="currentColor" />
              <circle cx="75" cy="15" r="2" fill="currentColor" opacity="0.6" />
              <circle cx="90" cy="8" r="2" fill="currentColor" />
              {/* Regression line */}
              <line x1="5" y1="35" x2="95" y2="5" stroke="#8b5cf6" strokeWidth="1.5" />
            </svg>
            <div className="absolute top-3 left-3 p-1.5 rounded-lg bg-white border border-purple-100 text-purple-500 shadow-sm">
              <Database className="w-4 h-4" />
            </div>
          </div>
        );
      case 5: // Student Performance Prediction
        return (
          <div className="relative w-full h-44 bg-gradient-to-br from-amber-50 to-orange-100/50 flex items-center justify-center overflow-hidden border-b border-gray-100">
            <div className="absolute inset-0 opacity-[0.03] grid-dots"></div>
            {/* Dynamic gauge / prediction dial visual */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path className="text-amber-100" strokeWidth="2.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className="text-amber-500" strokeWidth="2.5" strokeDasharray="80, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <div className="absolute text-center">
                <span className="text-xs font-mono font-bold text-slate-700">80%</span>
                <span className="block text-[7px] text-slate-400 font-semibold uppercase tracking-wide">Grade</span>
              </div>
            </div>
            <div className="absolute top-3 left-3 p-1.5 rounded-lg bg-white border border-amber-100 text-amber-500 shadow-sm">
              <Database className="w-4 h-4" />
            </div>
          </div>
        );
      case 6: // AI Resume Analyzer
        return (
          <div className="relative w-full h-44 bg-gradient-to-br from-emerald-50 to-green-100/50 flex items-center justify-center overflow-hidden border-b border-gray-100">
            <div className="absolute inset-0 opacity-[0.03] grid-dots"></div>
            {/* Resume scan overlapping document graphics */}
            <div className="relative flex items-center justify-center">
              <div className="w-16 h-22 bg-white border border-emerald-100 rounded-lg shadow-sm rotate-[-6deg] translate-x-2 flex flex-col p-2 space-y-1.5">
                <div className="w-1/2 h-1.5 bg-slate-200 rounded"></div>
                <div className="w-full h-1 bg-slate-100 rounded"></div>
                <div className="w-5/6 h-1 bg-slate-100 rounded"></div>
              </div>
              <div className="w-16 h-22 bg-white border border-emerald-200 rounded-lg shadow-md rotate-[6deg] z-10 flex flex-col p-2 space-y-1.5">
                <div className="w-2/3 h-1.5 bg-emerald-500 rounded"></div>
                <div className="w-full h-1 bg-slate-100 rounded"></div>
                <div className="w-full h-1 bg-emerald-100 rounded"></div>
                <div className="w-4/5 h-1 bg-slate-100 rounded"></div>
              </div>
            </div>
            <div className="absolute top-3 left-3 p-1.5 rounded-lg bg-white border border-emerald-100 text-emerald-600 shadow-sm">
              <FileText className="w-4 h-4" />
            </div>
          </div>
        );
      default:
        return (
          <div className="w-full h-44 bg-slate-100 border-b border-gray-100 flex items-center justify-center text-slate-300">
            <FileText className="w-8 h-8" />
          </div>
        );
    }
  };

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="text-left">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 uppercase tracking-tight">
              Featured Work
            </h2>
            <div className="w-12 h-1 bg-accent-blue rounded-full mt-2.5"></div>
          </div>

          {/* Filtering Chips */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  filter === cat
                    ? "bg-slate-100 text-accent-blue"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden flex flex-col justify-between group shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-300"
              >
                <div>
                  {/* Decorative Geometric Cover Art */}
                  {renderCoverArt(project.id)}

                  {/* Body Content */}
                  <div className="p-5 text-left space-y-3">
                    <span className="text-[10px] font-bold text-accent-blue uppercase tracking-wider">
                      {project.category}
                    </span>
                    <h3 className="font-display font-bold text-base text-slate-800 group-hover:text-accent-blue transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer specs & CTAs */}
                <div className="px-5 pb-5 pt-3 border-t border-slate-50 text-left space-y-4">
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 4).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-lg text-[9px] font-semibold bg-slate-50 border border-slate-100 text-slate-500 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions Buttons */}
                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-gray-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 text-xs font-semibold transition-all shadow-sm"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      Code
                    </a>
                    <a
                      href={project.liveUrl}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-accent-blue hover:bg-blue-600 text-white text-xs font-semibold transition-all shadow-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
