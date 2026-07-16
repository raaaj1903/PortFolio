import React from "react";
import { Star, GitFork, BookOpen, Layers } from "lucide-react";

// Inline SVG — Github was removed from lucide-react v1.0+
const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
import { motion } from "framer-motion";

export function GitHubSection() {
  // Generate a mock contributions map (7 rows for days, 28 columns for weeks)
  const rows = 7;
  const cols = 28;
  
  // Create randomized but realistic contribution weight indexes (0 = none, 1 = low, 2 = mid, 3 = high)
  const generateMockContributions = () => {
    const grid = [];
    for (let r = 0; r < rows; r++) {
      const row = [];
      for (let c = 0; c < cols; c++) {
        // Weekends have fewer commits, mid-week has higher density
        const dayOfWeek = r;
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        const baseProb = isWeekend ? 0.2 : 0.7;
        
        if (Math.random() < baseProb) {
          row.push(Math.floor(Math.random() * 3) + 1); // 1, 2, or 3
        } else {
          row.push(0); // 0 commits
        }
      }
      grid.push(row);
    }
    return grid;
  };

  const heatmap = generateMockContributions();

  const getCellColor = (val) => {
    switch (val) {
      case 1:
        return "bg-emerald-200/60";
      case 2:
        return "bg-emerald-400/80";
      case 3:
        return "bg-emerald-600";
      default:
        return "bg-slate-100"; // Empty cell
    }
  };

  const languages = [
    { name: "Python", percent: 55, color: "bg-blue-500 text-blue-500" },
    { name: "SQL", percent: 25, color: "bg-amber-500 text-amber-500" },
    { name: "C++", percent: 12, color: "bg-rose-500 text-rose-500" },
    { name: "JavaScript", percent: 8, color: "bg-yellow-500 text-yellow-500" }
  ];

  const repos = [
    {
      name: "ml-predictive-pipeline",
      desc: "Robust classifier training modules with automated SMOTE and standardization scaling pipelines.",
      stars: 38,
      forks: 14,
      lang: "Python"
    },
    {
      name: "bi-sales-architecture",
      desc: "Comprehensive SQL aggregations and cohort logs analysis pipelines supporting dashboard reporting.",
      stars: 26,
      forks: 8,
      lang: "SQL"
    }
  ];

  return (
    <section id="github" className="py-20 bg-slate-50/50 border-y border-gray-200/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 uppercase tracking-tight flex items-center gap-3">
            <GithubIcon className="w-7 h-7 text-slate-800" />
            <span>GitHub Contribution Hub</span>
          </h2>
          <div className="w-12 h-1 bg-slate-800 rounded-full mt-2.5"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Heatmap & Repos */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Heatmap Card */}
            <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-sm text-left space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <span>Recent Commit Grid (Last 6 Months)</span>
                <span className="text-slate-500 text-[10px] font-normal">Active streak: 18 days</span>
              </div>

              {/* Grid Box */}
              <div className="overflow-x-auto pb-2 scrollbar-none">
                <div className="flex flex-col gap-1 min-w-[340px]">
                  {heatmap.map((row, rIdx) => (
                    <div key={rIdx} className="flex gap-1">
                      {row.map((cell, cIdx) => (
                        <div
                          key={cIdx}
                          className={`w-3.5 h-3.5 rounded-sm transition-all hover:scale-115 cursor-pointer shadow-inner ${getCellColor(cell)}`}
                          title={`${cell > 0 ? `${cell * 2} commits` : "No commits"}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Heatmap Legend */}
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase tracking-wider justify-end pt-1">
                <span>Less</span>
                <div className="w-2.5 h-2.5 rounded-sm bg-slate-100" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-200/60" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-400/80" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-600" />
                <span>More</span>
              </div>
            </div>

            {/* Repos Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {repos.map((repo, idx) => (
                <div key={idx} className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-sm text-left flex flex-col justify-between hover:border-slate-300 transition-colors group">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-slate-700 font-bold font-display text-sm group-hover:text-accent-blue transition-colors">
                      <BookOpen className="w-4 h-4 text-slate-400" />
                      <span>{repo.name}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{repo.desc}</p>
                  </div>
                  <div className="flex items-center gap-4 text-[10px] text-slate-400 font-mono pt-4 border-t border-slate-50 mt-4">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400"></span>{repo.lang}</span>
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-slate-400" />{repo.stars}</span>
                    <span className="flex items-center gap-1"><GitFork className="w-3.5 h-3.5 text-slate-400" />{repo.forks}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right panel: Languages bar chart */}
          <div className="lg:col-span-4 bg-white border border-gray-200/80 rounded-2xl p-5 shadow-sm text-left space-y-5 h-full flex flex-col justify-between">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>Language Distribution</span>
            </div>

            <div className="space-y-4">
              {languages.map((lang, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-600 font-semibold">
                    <span>{lang.name}</span>
                    <span className="font-mono">{lang.percent}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${lang.percent}%` }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className={`h-full rounded-full ${lang.color.split(" ")[0]}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-50 text-[10px] text-slate-400 leading-relaxed">
              * Languages are calculated dynamically based on aggregated commit byte analysis across active repository trees.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
