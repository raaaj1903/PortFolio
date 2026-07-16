import React, { useState, useEffect } from "react";
import { ArrowRight, FileText, Sparkles, Terminal, Activity, TrendingUp, BarChart2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Hero({ personalInfo }) {
  const [codeStep, setCodeStep] = useState(0);

  const codeSnippets = [
    "import pandas as pd\nfrom sklearn.model_selection import train_test_split",
    "df = pd.read_csv('market_insights.csv')\nprint(df.describe())",
    "X_train, X_test, y_train, y_test = train_test_split(\n    df.drop('target', axis=1), df['target'], test_size=0.2\n)",
    "from sklearn.ensemble import RandomForestClassifier\nmodel = RandomForestClassifier(n_estimators=100)",
    "model.fit(X_train, y_train)\nprint(f'Accuracy: {model.score(X_test, y_test):.4f}')"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCodeStep((prev) => (prev + 1) % codeSnippets.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const target = document.querySelector("#projects");
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 85,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden grid-dots"
    >
      {/* Soft decorative background radial grids */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-accent-blue/5 to-accent-cyan/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue-100 bg-blue-50/50 text-xs font-semibold text-accent-blue"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
              <span>Seeking Data Analyst & ML Engineer Roles</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-extrabold text-4xl sm:text-6xl text-slate-900 leading-[1.1] tracking-tight"
            >
              Turning Data into <br />
              <span className="text-gradient-indigo">Intelligent Decisions.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl"
            >
              {personalInfo.bio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-2"
            >
              <a
                href="#projects"
                onClick={handleScrollToProjects}
                className="w-full sm:w-auto px-7 py-3.5 bg-accent-blue hover:bg-blue-600 text-white font-semibold rounded-xl shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 text-center text-sm transition-all flex items-center justify-center gap-2 group"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                className="w-full sm:w-auto px-7 py-3.5 border border-gray-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 font-semibold rounded-xl text-center text-sm transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <FileText className="w-4 h-4 text-slate-400" />
                Download Resume
              </a>
            </motion.div>
          </div>

          {/* Hero Right: Premium Tech Dashboard Visual (Vercel Style) */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative w-full max-w-lg mx-auto"
            >
              {/* Soft background shadow glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-accent-blue/10 to-accent-cyan/10 rounded-3xl blur-2xl opacity-40"></div>

              {/* Main Board Container */}
              <div className="relative bg-white border border-gray-200/80 rounded-2xl shadow-xl overflow-hidden">
                
                {/* Header Window Bar */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-slate-50/50">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                    <span className="ml-2.5 text-[10px] font-mono text-slate-400">raj_pipeline.py</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    <span>Live Metrics</span>
                  </div>
                </div>

                {/* Dashboard Elements */}
                <div className="p-5 md:p-6 space-y-5 text-left">
                  
                  {/* Dynamic Code Window */}
                  <div className="bg-slate-900 text-slate-200 p-4.5 rounded-xl border border-slate-800 font-mono text-xs h-32 overflow-hidden flex flex-col justify-between relative shadow-inner">
                    <div className="absolute top-2 right-2 text-slate-600">
                      <Terminal className="w-4 h-4" />
                    </div>
                    <div className="flex-1 select-all select-none">
                      <div className="text-slate-500 mb-1"># Running predictive workflow</div>
                      <AnimatePresence mode="wait">
                        <motion.pre
                          key={codeStep}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.3 }}
                          className="whitespace-pre text-sky-400 font-light"
                        >
                          {codeSnippets[codeStep]}
                        </motion.pre>
                      </AnimatePresence>
                    </div>
                    <div className="text-[10px] text-slate-500 border-t border-slate-800/80 pt-2 mt-2 flex justify-between">
                      <span>Status: Training model</span>
                      <span className="text-accent-cyan">Epoch {codeStep + 1}/5</span>
                    </div>
                  </div>

                  {/* Micro dashboard layout */}
                  <div className="grid grid-cols-2 gap-4">
                    
                    {/* Widget 1 */}
                    <div className="p-4 rounded-xl border border-gray-100 bg-slate-50/50">
                      <div className="flex items-center justify-between text-slate-400">
                        <span className="text-[10px] font-semibold uppercase tracking-wider">Model Accuracy</span>
                        <Activity className="w-3.5 h-3.5 text-accent-blue" />
                      </div>
                      <div className="text-xl font-bold text-slate-800 font-display mt-1">98.42%</div>
                      <div className="text-[9px] text-emerald-500 font-semibold mt-1">✓ Validation passed</div>
                    </div>

                    {/* Widget 2 */}
                    <div className="p-4 rounded-xl border border-gray-100 bg-slate-50/50">
                      <div className="flex items-center justify-between text-slate-400">
                        <span className="text-[10px] font-semibold uppercase tracking-wider">Growth Factor</span>
                        <TrendingUp className="w-3.5 h-3.5 text-accent-cyan" />
                      </div>
                      <div className="text-xl font-bold text-slate-800 font-display mt-1">+14.2%</div>
                      <div className="text-[9px] text-slate-400 mt-1">Quarterly forecast</div>
                    </div>
                  </div>

                  {/* Horizontal mini data chart representation */}
                  <div className="p-4 rounded-xl border border-gray-100 bg-slate-50/50 flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Feature Weights</span>
                      <BarChart2 className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-12 text-[10px] font-mono text-slate-500">Feature_A</span>
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "85%" }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            className="h-full bg-accent-blue rounded-full"
                          />
                        </div>
                        <span className="text-[10px] font-mono text-slate-600">0.85</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="w-12 text-[10px] font-mono text-slate-500">Feature_B</span>
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "62%" }}
                            transition={{ duration: 1.5, delay: 0.7 }}
                            className="h-full bg-accent-cyan rounded-full"
                          />
                        </div>
                        <span className="text-[10px] font-mono text-slate-600">0.62</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
