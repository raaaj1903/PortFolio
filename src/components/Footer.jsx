import React from "react";
import { Sparkles } from "lucide-react";

export function Footer() {
  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 85,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="border-t border-gray-200/50 bg-white py-12 relative z-10 text-xs">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand logo & tagline */}
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center text-white font-display font-bold text-sm shadow-sm shadow-accent-blue/10">
            RJ
          </div>
          <span className="font-display font-bold text-slate-800">
            Raj<span className="text-accent-blue">Jaiswal</span>
          </span>
        </div>

        {/* Links row */}
        <div className="flex space-x-6 font-semibold text-slate-500">
          <a href="#home" onClick={(e) => handleScrollTo(e, "#home")} className="hover:text-slate-800 transition-colors">Home</a>
          <a href="#about" onClick={(e) => handleScrollTo(e, "#about")} className="hover:text-slate-800 transition-colors">About</a>
          <a href="#skills" onClick={(e) => handleScrollTo(e, "#skills")} className="hover:text-slate-800 transition-colors">Skills</a>
          <a href="#projects" onClick={(e) => handleScrollTo(e, "#projects")} className="hover:text-slate-800 transition-colors">Projects</a>
          <a href="#contact" onClick={(e) => handleScrollTo(e, "#contact")} className="hover:text-slate-800 transition-colors">Contact</a>
        </div>

        {/* Copyright notice */}
        <div className="text-slate-400 font-mono">
          © {new Date().getFullYear()} Raj Jaiswal. Handcrafted in India.
        </div>
      </div>
    </footer>
  );
}
