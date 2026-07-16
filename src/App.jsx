import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { MLShowcase } from "./components/MLShowcase";
import { DataVis } from "./components/DataVis";
import { Experience } from "./components/Experience";
import { Certifications } from "./components/Certifications";
import { GitHubSection } from "./components/GitHubSection";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { portfolioData } from "./data/portfolioData";

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll for top progress bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-bg-base text-text-main flex flex-col font-sans select-none antialiased relative">
      
      {/* Handcrafted top scroll progress bar */}
      <div 
        style={{ width: `${scrollProgress}%` }} 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-accent-blue to-accent-cyan z-[9999] transition-all duration-75"
      />

      {/* Sticky header navigation */}
      <Header personalInfo={portfolioData.personalInfo} />

      {/* Hero Header Presentation */}
      <Hero personalInfo={portfolioData.personalInfo} />

      {/* Numerical Stats Dashboard Row */}
      <Stats stats={portfolioData.stats} />

      {/* About & Education Segment */}
      <About aboutData={portfolioData.about} />

      {/* Tech Skill Categories segment */}
      <Skills skills={portfolioData.skills} />

      {/* Project showcase portfolio */}
      <Projects projects={portfolioData.projects} />

      {/* Custom ML workflow sandbox */}
      <MLShowcase />

      {/* Visual KPI and Scatter dashboard section */}
      <DataVis />

      {/* Internship timelines */}
      <Experience experiences={portfolioData.experience} />

      {/* Certification badges & Hackathon achievements */}
      <Certifications 
        certifications={portfolioData.certifications} 
        achievements={portfolioData.achievements} 
      />

      {/* Live GitHub heatmap overview */}
      <GitHubSection />

      {/* Recommendation quotes */}
      <Testimonials testimonials={portfolioData.testimonials} />

      {/* Valided Contact form submission */}
      <Contact personalInfo={portfolioData.personalInfo} />

      {/* Footer segment */}
      <Footer />
    </div>
  );
}

export default App;
