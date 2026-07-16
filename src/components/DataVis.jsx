import React, { useState } from "react";
import { BarChart2, TrendingUp, ScatterChart, Grid, DollarSign, Users, Award, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export function DataVis() {
  const [activeVisTab, setActiveVisTab] = useState("overview"); // overview | scatter | correlation
  const [minAgeFilter, setMinAgeFilter] = useState(20);

  // Scatter plot mock dataset (Age vs Purchase Score)
  const scatterPoints = [
    { x: 22, y: 30, class: "Low" },
    { x: 25, y: 45, class: "Low" },
    { x: 30, y: 55, class: "Mid" },
    { x: 32, y: 70, class: "High" },
    { x: 38, y: 62, class: "Mid" },
    { x: 42, y: 85, class: "High" },
    { x: 45, y: 78, class: "High" },
    { x: 50, y: 92, class: "High" },
    { x: 28, y: 40, class: "Low" },
    { x: 35, y: 50, class: "Mid" },
    { x: 40, y: 65, class: "Mid" },
    { x: 48, y: 88, class: "High" }
  ];

  // Correlation heatmap grid data (4x4 Pearson coefficients)
  const correlationData = [
    [1.00, 0.42, 0.68, -0.15],
    [0.42, 1.00, 0.35, -0.08],
    [0.68, 0.35, 1.00, -0.22],
    [-0.15, -0.08, -0.22, 1.00]
  ];
  
  const correlationLabels = ["Income", "Age", "Spent_Score", "Churn_Prob"];

  const [hoveredCell, setHoveredCell] = useState(null);
  const [hoveredScatterPoint, setHoveredScatterPoint] = useState(null);

  // Filtered scatter points
  const filteredScatter = scatterPoints.filter((pt) => pt.x >= minAgeFilter);

  return (
    <section id="data-vis" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="text-left">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 uppercase tracking-tight">
              Data Insights Hub
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Explore interactive business dashboards and statistical metrics charts built with responsive SVG layouts.
            </p>
            <div className="w-12 h-1 bg-accent-blue rounded-full mt-2.5"></div>
          </div>

          {/* Tab buttons */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none self-start md:self-auto">
            <button
              onClick={() => setActiveVisTab("overview")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                activeVisTab === "overview"
                  ? "bg-slate-100 text-accent-blue"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5 mr-1 inline" />
              Overview KPI
            </button>
            <button
              onClick={() => setActiveVisTab("scatter")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                activeVisTab === "scatter"
                  ? "bg-slate-100 text-accent-blue"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5 mr-1 inline" />
              Scatter Correlation
            </button>
            <button
              onClick={() => setActiveVisTab("correlation")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                activeVisTab === "correlation"
                  ? "bg-slate-100 text-accent-blue"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <Grid className="w-3.5 h-3.5 mr-1 inline" />
              Feature Heatmap
            </button>
          </div>
        </div>

        {/* Dashboard Box */}
        <div className="bg-slate-50 border border-gray-200/60 rounded-2xl p-6 md:p-8 shadow-inner min-h-[400px]">
          
          {/* VIEW 1: Overview KPIs */}
          {activeVisTab === "overview" && (
            <div className="space-y-8">
              
              {/* KPIs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                {/* KPI 1 */}
                <div className="bg-white border border-gray-150 p-5 rounded-xl shadow-sm flex items-center justify-between">
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Revenue Forecast</span>
                    <div className="text-xl font-bold text-slate-800 font-display">$128,450</div>
                    <div className="text-[9px] text-emerald-500 font-semibold font-mono">📈 +12% target fit</div>
                  </div>
                  <div className="p-3 bg-blue-50 text-accent-blue rounded-xl">
                    <DollarSign className="w-5.5 h-5.5" />
                  </div>
                </div>

                {/* KPI 2 */}
                <div className="bg-white border border-gray-150 p-5 rounded-xl shadow-sm flex items-center justify-between">
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cohort Users</span>
                    <div className="text-xl font-bold text-slate-800 font-display">8,102</div>
                    <div className="text-[9px] text-emerald-500 font-semibold font-mono">📈 +5.8% weekly</div>
                  </div>
                  <div className="p-3 bg-cyan-50 text-accent-cyan rounded-xl">
                    <Users className="w-5.5 h-5.5" />
                  </div>
                </div>

                {/* KPI 3 */}
                <div className="bg-white border border-gray-150 p-5 rounded-xl shadow-sm flex items-center justify-between">
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Model Precision</span>
                    <div className="text-xl font-bold text-slate-800 font-display">94.8%</div>
                    <div className="text-[9px] text-slate-400 font-semibold font-mono">Stable in Production</div>
                  </div>
                  <div className="p-3 bg-indigo-50 text-accent-indigo rounded-xl">
                    <Award className="w-5.5 h-5.5" />
                  </div>
                </div>
              </div>

              {/* Line Trend & Bar Visual Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* SVG Line Chart */}
                <div className="bg-white border border-gray-150 rounded-xl p-5 shadow-sm text-left">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Revenue Growth Trend</span>
                  <div className="h-44 w-full mt-4 flex items-end">
                    <svg className="w-full h-full text-slate-100" viewBox="0 0 100 40" preserveAspectRatio="none">
                      {/* Trend area */}
                      <path d="M 0 35 L 20 28 L 40 22 L 60 14 L 80 18 L 100 5 L 100 40 L 0 40 Z" fill="rgba(59, 130, 246, 0.05)" />
                      {/* Trend line */}
                      <path d="M 0 35 L 20 28 L 40 22 L 60 14 L 80 18 L 100 5" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>

                {/* SVG Bar Chart */}
                <div className="bg-white border border-gray-150 rounded-xl p-5 shadow-sm text-left">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Channel Lead Distributions</span>
                  <div className="h-44 w-full mt-4 flex items-end justify-between px-4">
                    <div className="flex flex-col items-center gap-1.5 w-8">
                      <div className="w-full bg-accent-blue rounded-t h-16"></div>
                      <span className="text-[9px] font-mono text-slate-400">Organic</span>
                    </div>
                    <div className="flex flex-col items-center gap-1.5 w-8">
                      <div className="w-full bg-accent-cyan rounded-t h-32"></div>
                      <span className="text-[9px] font-mono text-slate-400">Referral</span>
                    </div>
                    <div className="flex flex-col items-center gap-1.5 w-8">
                      <div className="w-full bg-accent-indigo rounded-t h-24"></div>
                      <span className="text-[9px] font-mono text-slate-400">Direct</span>
                    </div>
                    <div className="flex flex-col items-center gap-1.5 w-8">
                      <div className="w-full bg-slate-300 rounded-t h-12"></div>
                      <span className="text-[9px] font-mono text-slate-400">Other</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* VIEW 2: Scatter Plot Correlation */}
          {activeVisTab === "scatter" && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="text-left">
                  <h3 className="font-display font-bold text-slate-800 text-sm tracking-wide uppercase">Scatter Correlation</h3>
                  <p className="text-slate-500 text-xs mt-0.5">X-axis: Age | Y-axis: Purchase Score</p>
                </div>
                
                {/* Age Slider filter */}
                <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-gray-150 text-xs shadow-sm">
                  <span className="text-slate-400 font-semibold uppercase">Filter Min Age:</span>
                  <input
                    type="range"
                    min="20"
                    max="45"
                    step="2"
                    value={minAgeFilter}
                    onChange={(e) => setMinAgeFilter(Number(e.target.value))}
                    className="w-28 accent-accent-blue"
                  />
                  <span className="font-mono font-bold text-slate-700">{minAgeFilter}</span>
                </div>
              </div>

              {/* Main SVG Scatter Plot grid */}
              <div className="relative bg-white border border-gray-150 rounded-xl p-6 shadow-sm h-64 flex items-center justify-center">
                <div className="absolute inset-0 opacity-[0.02] grid-dots"></div>
                
                <div className="relative w-full h-full border-l border-b border-slate-200">
                  
                  {/* Axis labels */}
                  <span className="absolute bottom-[-20px] right-2 text-[9px] font-bold text-slate-400 uppercase tracking-wide">Age</span>
                  <span className="absolute top-2 left-[-24px] text-[9px] font-bold text-slate-400 uppercase tracking-wide transform -rotate-90">Purchase Score</span>
                  
                  {/* Dots mapping */}
                  {filteredScatter.map((pt, idx) => {
                    // Map x (20 to 55) and y (0 to 100) to percentage layouts
                    const left = `${((pt.x - 20) / (55 - 20)) * 100}%`;
                    const bottom = `${pt.y}%`;
                    
                    const dotColor = pt.class === "High" ? "bg-accent-blue" : pt.class === "Mid" ? "bg-accent-cyan" : "bg-slate-400";

                    return (
                      <div
                        key={idx}
                        style={{ left, bottom }}
                        onMouseEnter={() => setHoveredScatterPoint(pt)}
                        onMouseLeave={() => setHoveredScatterPoint(null)}
                        className={`absolute w-3.5 h-3.5 rounded-full ${dotColor} border-2 border-white cursor-crosshair transform -translate-x-1/2 translate-y-1/2 hover:scale-130 transition-transform shadow`}
                      />
                    );
                  })}

                </div>

                {/* Hover Details Card */}
                {hoveredScatterPoint && (
                  <div className="absolute bottom-6 right-6 bg-slate-900 text-white font-mono text-[10px] p-2.5 rounded-xl shadow-lg border border-slate-800 text-left space-y-0.5">
                    <div>Age: <span className="font-bold text-accent-cyan">{hoveredScatterPoint.x}</span></div>
                    <div>Purchase Score: <span className="font-bold text-accent-blue">{hoveredScatterPoint.y}</span></div>
                    <div>Segment: <span className="font-bold text-slate-300">{hoveredScatterPoint.class}</span></div>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* VIEW 3: Correlation Matrix Heatmap */}
          {activeVisTab === "correlation" && (
            <div className="space-y-6">
              
              <div className="text-left">
                <h3 className="font-display font-bold text-slate-800 text-sm tracking-wide uppercase">Pearson Correlation Matrix</h3>
                <p className="text-slate-500 text-xs mt-0.5">Features correlation variables ranging from -1.0 (inverse) to 1.0 (positive).</p>
              </div>

              {/* Heat Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2">
                
                {/* 4x4 Grid representation */}
                <div className="bg-white border border-gray-150 p-6 rounded-xl shadow-sm flex flex-col items-center">
                  <div className="grid grid-cols-4 gap-1.5 w-full max-w-sm">
                    {correlationData.map((row, rIdx) =>
                      row.map((cell, cIdx) => {
                        // Intensity calculations: map cell (-1 to 1) to opacity
                        const isPositive = cell >= 0;
                        const opacity = Math.abs(cell);
                        const bgStyle = isPositive
                          ? `rgba(59, 130, 246, ${opacity * 0.95})` // blue
                          : `rgba(239, 68, 68, ${opacity * 0.95})`; // red
                        const textColor = opacity > 0.45 ? "text-white" : "text-slate-700";

                        return (
                          <div
                            key={`${rIdx}-${cIdx}`}
                            style={{ backgroundColor: bgStyle }}
                            onMouseEnter={() => setHoveredCell({ val: cell.toFixed(2), r: correlationLabels[rIdx], c: correlationLabels[cIdx] })}
                            onMouseLeave={() => setHoveredCell(null)}
                            className={`aspect-square rounded-lg flex items-center justify-center text-xs font-bold font-mono transition-all hover:scale-105 cursor-crosshair border border-white shadow-sm ${textColor}`}
                          >
                            {cell >= 0 && cell !== 1 ? "+" : ""}{cell.toFixed(1)}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Interactive Legend Descriptions */}
                <div className="p-5 bg-white border border-gray-150 rounded-xl shadow-sm text-left h-full flex flex-col justify-center min-h-[160px]">
                  {hoveredCell ? (
                    <div className="space-y-2">
                      <div className="text-[10px] font-bold text-accent-blue uppercase tracking-wider">Correlation Details</div>
                      <div className="text-xl font-bold text-slate-800 font-mono">{hoveredCell.val}</div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Pearson coefficient between <span className="font-bold text-slate-700">{hoveredCell.r}</span> and <span className="font-bold text-slate-700">{hoveredCell.c}</span>.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1.5 text-slate-400 text-xs italic">
                      <p>Hover over the correlation cells inside the matrix to analyze feature relationships.</p>
                      <div className="flex gap-4 mt-4 font-mono not-italic text-[10px] font-semibold text-slate-500">
                        <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded bg-blue-500"></span>Positive</span>
                        <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded bg-red-500"></span>Inverse</span>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
