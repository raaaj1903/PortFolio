import React, { useState, useEffect } from "react";
import { Play, RefreshCw, Cpu, Database, Award, BarChart2, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function MLShowcase() {
  const [activeTab, setActiveTab] = useState("preprocess"); // preprocess | training | evaluation
  
  // Tab 1: Preprocess State
  const [isPreprocessed, setIsPreprocessed] = useState(false);
  const [preprocessorsActive, setPreprocessorsActive] = useState(false);
  
  const rawData = [
    { id: 1, age: 34, income: "54k", status: "Active", churn: "No" },
    { id: 2, age: 48, income: "120k", status: "Pending", churn: "Yes" },
    { id: 3, age: null, income: "85k", status: "Active", churn: "No" },
    { id: 4, age: 22, income: "32k", status: "Inactive", churn: "Yes" }
  ];

  const processedData = [
    { id: 1, age: -0.45, income: -0.52, status_Active: 1, churn: 0 },
    { id: 2, age: 0.95, income: 1.84, status_Active: 0, churn: 1 },
    { id: 3, age: 0.05, income: 0.61, status_Active: 1, churn: 0 },
    { id: 4, age: -1.65, income: -1.25, status_Active: 0, churn: 1 }
  ];

  const handlePreprocess = () => {
    setPreprocessorsActive(true);
    setTimeout(() => {
      setIsPreprocessed(true);
      setPreprocessorsActive(false);
    }, 1500);
  };

  const handleResetPreprocess = () => {
    setIsPreprocessed(false);
  };

  // Tab 2: Training State
  const [selectedAlgo, setSelectedAlgo] = useState("Random Forest");
  const [estimators, setEstimators] = useState(100);
  const [isTraining, setIsTraining] = useState(false);
  const [trainingLogs, setTrainingLogs] = useState([]);
  const [modelTrained, setModelTrained] = useState(false);
  const [finalAccuracy, setFinalAccuracy] = useState(0);

  const handleTrain = () => {
    setIsTraining(true);
    setModelTrained(false);
    setTrainingLogs([]);
    
    let epoch = 1;
    const interval = setInterval(() => {
      const randomLoss = (0.7 - epoch * 0.12 - Math.random() * 0.05).toFixed(4);
      setTrainingLogs((prev) => [
        ...prev,
        `Epoch ${epoch}/5 - loss: ${Math.max(randomLoss, 0.082).toFixed(4)} - val_loss: ${Math.max(randomLoss * 1.15, 0.098).toFixed(4)}`
      ]);
      epoch += 1;
      
      if (epoch > 5) {
        clearInterval(interval);
        setTimeout(() => {
          // Accuracy based slightly on parameters for realism
          const baseAcc = selectedAlgo === "XGBoost" ? 0.92 : 0.88;
          const estimatorBonus = estimators > 150 ? 0.03 : 0.01;
          const score = (baseAcc + estimatorBonus + Math.random() * 0.02) * 100;
          
          setFinalAccuracy(score.toFixed(2));
          setIsTraining(false);
          setModelTrained(true);
        }, 500);
      }
    }, 450);
  };

  // Tab 3: Evaluation State - Hover coordinate details
  const [rocHoverPoint, setRocHoverPoint] = useState(null);

  const featureImportances = [
    { feature: "Annual Income", weight: 0.38 },
    { feature: "Customer Age", weight: 0.29 },
    { feature: "Activity Status", weight: 0.18 },
    { feature: "Credit Score", weight: 0.15 }
  ];

  return (
    <section id="ml-showcase" className="py-20 bg-slate-50/50 border-b border-gray-200/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-left mb-10">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 uppercase tracking-tight">
            Interactive ML Sandbox
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Test real-world machine learning tasks directly inside your browser. Run preprocessing filters, adjust hyper-parameters, and audit predictions.
          </p>
          <div className="w-12 h-1 bg-accent-blue rounded-full mt-2.5"></div>
        </div>

        {/* Outer Box */}
        <div className="bg-white border border-gray-200/80 rounded-2xl shadow-md overflow-hidden">
          
          {/* Tabs header row */}
          <div className="flex border-b border-gray-100 bg-slate-50/50 text-xs sm:text-sm font-semibold text-slate-500">
            <button
              onClick={() => setActiveTab("preprocess")}
              className={`flex-1 py-4 flex items-center justify-center gap-1.5 border-r border-gray-100 transition-colors ${
                activeTab === "preprocess" ? "bg-white text-accent-blue border-b-2 border-b-accent-blue" : "hover:text-slate-800"
              }`}
            >
              <Database className="w-4 h-4" />
              1. Preprocessing Pipeline
            </button>
            <button
              onClick={() => setActiveTab("training")}
              className={`flex-1 py-4 flex items-center justify-center gap-1.5 border-r border-gray-100 transition-colors ${
                activeTab === "training" ? "bg-white text-accent-blue border-b-2 border-b-accent-blue" : "hover:text-slate-800"
              }`}
            >
              <Cpu className="w-4 h-4" />
              2. Model Training Flow
            </button>
            <button
              onClick={() => setActiveTab("evaluation")}
              className={`flex-1 py-4 flex items-center justify-center gap-1.5 transition-colors ${
                activeTab === "evaluation" ? "bg-white text-accent-blue border-b-2 border-b-accent-blue" : "hover:text-slate-800"
              }`}
            >
              <Award className="w-4 h-4" />
              3. Evaluation Metrics
            </button>
          </div>

          {/* Sandbox content body */}
          <div className="p-6 md:p-8 min-h-[360px] text-left">
            <AnimatePresence mode="wait">
              
              {/* Tab 1: Preprocessing Pipeline */}
              {activeTab === "preprocess" && (
                <motion.div
                  key="preprocess-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="font-display font-bold text-slate-800 text-base">Imputation & Standardization</h3>
                      <p className="text-slate-500 text-xs mt-0.5">
                        Clean incomplete cells, impute missing values (mean strategy), and apply StandardScaler normalization.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {isPreprocessed ? (
                        <button
                          onClick={handleResetPreprocess}
                          className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-all border border-slate-200"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          Reset Raw Data
                        </button>
                      ) : (
                        <button
                          onClick={handlePreprocess}
                          disabled={preprocessorsActive}
                          className="flex items-center gap-1.5 px-4.5 py-2.5 bg-accent-blue hover:bg-blue-600 text-white text-xs font-semibold rounded-xl shadow-sm transition-all"
                        >
                          {preprocessorsActive ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                              Fitting Transformers...
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-white" />
                              Clean & Scale Dataset
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Preprocessing data comparison grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Raw data */}
                    <div className="p-4 rounded-xl border border-gray-150 bg-slate-50/50">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                        Input Raw Matrix (DF_RAW)
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-slate-600 font-mono">
                          <thead>
                            <tr className="border-b border-gray-200/80 pb-2 text-left">
                              <th className="pb-2">ID</th>
                              <th className="pb-2">CustomerAge</th>
                              <th className="pb-2">AnnualIncome</th>
                              <th className="pb-2">Status</th>
                              <th className="pb-2">Churn</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rawData.map((row) => (
                              <tr key={row.id} className="border-b border-gray-150 last:border-b-0">
                                <td className="py-2.5">{row.id}</td>
                                <td className={`py-2.5 ${row.age === null ? "text-amber-500 font-bold bg-amber-50 rounded" : ""}`}>
                                  {row.age === null ? "NaN" : row.age}
                                </td>
                                <td className="py-2.5">{row.income}</td>
                                <td className="py-2.5">{row.status}</td>
                                <td className="py-2.5 font-bold">{row.churn}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Transformed data */}
                    <div className={`p-4 rounded-xl border ${isPreprocessed ? "border-emerald-200 bg-emerald-50/20" : "border-dashed border-gray-200 bg-slate-50/20"} transition-all duration-300 relative`}>
                      {!isPreprocessed && !preprocessorsActive && (
                        <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-[1px] z-10">
                          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                            Waiting for Pipeline Run
                          </span>
                        </div>
                      )}
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex justify-between">
                        <span>Transformed Matrix (DF_SCALED)</span>
                        {isPreprocessed && <span className="text-emerald-600 font-bold uppercase">Pipeline Success ✓</span>}
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-slate-600 font-mono">
                          <thead>
                            <tr className="border-b border-gray-200/80 pb-2 text-left">
                              <th className="pb-2">ID</th>
                              <th className="pb-2">CustomerAge_Scaled</th>
                              <th className="pb-2">AnnualIncome_Scaled</th>
                              <th className="pb-2">Status_Active</th>
                              <th className="pb-2">Churn</th>
                            </tr>
                          </thead>
                          <tbody>
                            {processedData.map((row) => (
                              <tr key={row.id} className="border-b border-gray-150 last:border-b-0">
                                <td className="py-2.5">{row.id}</td>
                                <td className="py-2.5 text-accent-blue">{row.age.toFixed(2)}</td>
                                <td className="py-2.5 text-accent-cyan">{row.income.toFixed(2)}</td>
                                <td className="py-2.5 font-bold">{row.status_Active}</td>
                                <td className="py-2.5 font-bold">{row.churn}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Tab 2: Model Training Flow */}
              {activeTab === "training" && (
                <motion.div
                  key="training-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Controls */}
                    <div className="lg:col-span-5 space-y-5">
                      <h3 className="font-display font-bold text-slate-800 text-base">Model Settings</h3>
                      
                      {/* Algorithm selector */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                          Algorithm Choice
                        </label>
                        <div className="flex gap-2">
                          {["Random Forest", "XGBoost"].map((algo) => (
                            <button
                              key={algo}
                              onClick={() => setSelectedAlgo(algo)}
                              className={`flex-1 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                                selectedAlgo === algo
                                  ? "bg-slate-100 border-accent-blue text-accent-blue font-bold"
                                  : "border-gray-200 hover:bg-slate-50 text-slate-500"
                              }`}
                            >
                              {algo}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Estimators slider */}
                      <div>
                        <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                          <span>N_Estimators</span>
                          <span className="font-mono text-slate-700">{estimators}</span>
                        </div>
                        <input
                          type="range"
                          min="50"
                          max="250"
                          step="10"
                          value={estimators}
                          onChange={(e) => setEstimators(Number(e.target.value))}
                          className="w-full accent-accent-blue"
                        />
                      </div>

                      <button
                        onClick={handleTrain}
                        disabled={isTraining}
                        className="w-full flex items-center justify-center gap-1.5 py-3 bg-gradient-to-r from-accent-blue to-accent-cyan text-white text-xs font-bold rounded-xl shadow-md transition-all hover:opacity-95"
                      >
                        <Cpu className="w-4 h-4" />
                        {isTraining ? "Fitting Classifier..." : "Execute Model.fit()"}
                      </button>
                    </div>

                    {/* Console Logger output */}
                    <div className="lg:col-span-7 flex flex-col justify-between p-4.5 rounded-xl border border-slate-800 bg-slate-900 font-mono text-xs text-slate-300 min-h-[220px] shadow-inner relative">
                      <div className="absolute top-2.5 right-2.5 text-slate-600">
                        <Terminal className="w-4.5 h-4.5" />
                      </div>
                      
                      <div className="space-y-1.5 flex-grow">
                        <div className="text-slate-500"># Model Compilation Console Output</div>
                        {trainingLogs.length === 0 && !isTraining && (
                          <div className="text-slate-600 italic mt-6">Console idle. Compile and run training script...</div>
                        )}
                        {trainingLogs.map((log, idx) => (
                          <div key={idx} className="text-sky-400">
                            {log}
                          </div>
                        ))}
                        {isTraining && (
                          <div className="text-emerald-500 animate-pulse mt-2">&gt; Minimizing cross-entropy loss...</div>
                        )}
                      </div>

                      {modelTrained && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="border-t border-slate-800 pt-3 mt-4 flex items-center justify-between text-xs"
                        >
                          <span className="text-emerald-400 font-bold uppercase tracking-wider">✓ Training Complete</span>
                          <span className="text-slate-200">
                            Score (Accuracy): <span className="font-bold text-accent-cyan font-mono">{finalAccuracy}%</span>
                          </span>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Tab 3: Evaluation Metrics */}
              {activeTab === "evaluation" && (
                <motion.div
                  key="evaluation-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8"
                >
                  
                  {/* Left Column: Feature weights chart */}
                  <div className="md:col-span-4 space-y-4">
                    <h3 className="font-display font-bold text-slate-800 text-sm tracking-wide uppercase">
                      Feature Importances
                    </h3>
                    <div className="space-y-4 pt-1">
                      {featureImportances.map((item, idx) => (
                        <div key={idx} className="space-y-1.5">
                          <div className="flex justify-between text-xs text-slate-600">
                            <span>{item.feature}</span>
                            <span className="font-mono font-bold text-slate-800">{item.weight * 100}%</span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${item.weight * 100}%` }}
                              transition={{ duration: 0.8 }}
                              className="h-full bg-accent-blue rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Middle Column: Interactive ROC curve */}
                  <div className="md:col-span-4 space-y-4">
                    <h3 className="font-display font-bold text-slate-800 text-sm tracking-wide uppercase">
                      ROC Curve (AUC = 0.94)
                    </h3>
                    {/* SVG Graphic Curve with hover dot */}
                    <div className="relative w-full h-44 border-l border-b border-gray-200 mt-2 flex items-center justify-center">
                      <svg className="w-full h-full text-gray-200" viewBox="0 0 100 100" preserveAspectRatio="none">
                        {/* Diagonal baseline */}
                        <line x1="0" y1="100" x2="100" y2="0" stroke="currentColor" strokeDasharray="3,3" />
                        {/* ROC Curve */}
                        <path
                          d="M 0 100 Q 15 20 100 0"
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="2.5"
                        />
                      </svg>
                      {/* X and Y labels */}
                      <span className="absolute bottom-[-18px] right-2 text-[9px] font-bold text-slate-400 uppercase tracking-wide">FPR</span>
                      <span className="absolute top-1 left-[-20px] text-[9px] font-bold text-slate-400 uppercase tracking-wide transform -rotate-90">TPR</span>
                      
                      {/* Simple interactive hover trigger nodes */}
                      <div className="absolute inset-0 grid grid-cols-5 grid-rows-5 opacity-0 hover:opacity-100 transition-opacity">
                        {Array.from({ length: 25 }).map((_, idx) => {
                          const x = ((idx % 5) * 20).toFixed(0);
                          const y = (100 - Math.floor(idx / 5) * 20).toFixed(0);
                          return (
                            <div
                              key={idx}
                              onMouseEnter={() => setRocHoverPoint({ x, y })}
                              onMouseLeave={() => setRocHoverPoint(null)}
                              className="w-full h-full cursor-crosshair"
                            />
                          );
                        })}
                      </div>

                      {rocHoverPoint && (
                        <div className="absolute top-2 right-2 bg-slate-900 text-white font-mono text-[9px] px-2 py-1 rounded shadow-md border border-slate-700">
                          FPR: {(rocHoverPoint.x / 100).toFixed(2)} | TPR: {(rocHoverPoint.y / 100).toFixed(2)}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Confusion Matrix */}
                  <div className="md:col-span-4 space-y-4">
                    <h3 className="font-display font-bold text-slate-800 text-sm tracking-wide uppercase">
                      Confusion Matrix
                    </h3>
                    <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono mt-3">
                      {/* TN */}
                      <div className="p-4 rounded-xl border border-emerald-100 bg-emerald-500/20 text-emerald-800">
                        <div className="text-xl font-bold font-display">142</div>
                        <div className="text-[9px] font-semibold text-emerald-600 uppercase tracking-wider mt-1">True Neg (TN)</div>
                      </div>
                      {/* FP */}
                      <div className="p-4 rounded-xl border border-red-50 bg-red-500/5 text-red-700">
                        <div className="text-xl font-bold font-display">12</div>
                        <div className="text-[9px] font-semibold text-red-500 uppercase tracking-wider mt-1">False Pos (FP)</div>
                      </div>
                      {/* FN */}
                      <div className="p-4 rounded-xl border border-red-50 bg-red-500/5 text-red-700">
                        <div className="text-xl font-bold font-display">8</div>
                        <div className="text-[9px] font-semibold text-red-500 uppercase tracking-wider mt-1">False Neg (FN)</div>
                      </div>
                      {/* TP */}
                      <div className="p-4 rounded-xl border border-emerald-100 bg-emerald-500/30 text-emerald-950 font-bold">
                        <div className="text-xl font-bold font-display">94</div>
                        <div className="text-[9px] font-semibold text-emerald-700 uppercase tracking-wider mt-1">True Pos (TP)</div>
                      </div>
                    </div>
                  </div>

                </motion.div>
              )}
              
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
