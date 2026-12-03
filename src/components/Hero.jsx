import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Download, 
  Github, 
  Linkedin, 
  Mail, 
  Code2, 
  Sparkles, 
  Terminal, 
  Layers, 
  Smartphone 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
// import HexCircuitBackground from './HexCircuitBackground'; // Previous Hexagon Circuit
import BlueCircuitBoardBackground from './BlueCircuitBoardBackground';

export default function Hero() {
  const { personal } = portfolioData;
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect for rotating titles
  useEffect(() => {
    const fullText = personal.titles[titleIndex];
    let timer;

    if (!isDeleting) {
      if (currentText.length < fullText.length) {
        timer = setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length + 1));
        }, 80);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (currentText.length > 0) {
        timer = setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length - 1));
        }, 40);
      } else {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % personal.titles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex, personal.titles]);

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#00061a]">
      
      {/* Previous Hexagon Circuit (Commented out as requested): */}
      {/* <HexCircuitBackground /> */}

      {/* Refined Electric Blue PCB Circuit & Subtle Tech Grid Canvas */}
      <BlueCircuitBoardBackground />

      {/* Seamless Bottom Transition Fade into About Section */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#00061a] pointer-events-none z-[1]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content - Clean High-Contrast Typography */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#020e2c]/80 border border-cyan-500/35 text-xs font-medium text-cyan-300 shadow-lg shadow-black/40 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 -ml-4" />
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-semibold">Available for new projects & opportunities</span>
            </div>

            {/* Name & Title */}
            <div className="space-y-2">
              <div className="inline-block">
                <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#020e2c]/80 border border-cyan-500/30 text-xs font-mono font-semibold uppercase tracking-widest text-cyan-300 backdrop-blur-sm">
                  Hello, I am
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
                {personal.name}
              </h1>

              <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
                <span className="text-xl sm:text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-cyan-300 via-sky-200 to-blue-400 bg-clip-text text-transparent tracking-wide drop-shadow-[0_2px_14px_rgba(0,240,255,0.35)]">
                  {currentText}
                </span>
                <span className="inline-block w-0.5 h-6 sm:h-8 bg-cyan-400 ml-1.5 animate-pulse shadow-[0_0_10px_#00f0ff]" />
              </div>
            </div>

            {/* Value Statement */}
            <p className="text-base sm:text-lg text-slate-300 font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {personal.tagline}
            </p>

            {/* Quick Tech Highlights */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#020e2c]/80 border border-cyan-500/20 text-slate-200 font-medium backdrop-blur-sm">
                <Terminal className="w-3.5 h-3.5 text-amber-400" /> Java / Jakarta EE
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#020e2c]/80 border border-cyan-500/20 text-slate-200 font-medium backdrop-blur-sm">
                <Smartphone className="w-3.5 h-3.5 text-emerald-400" /> Android / Kotlin
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#020e2c]/80 border border-cyan-500/20 text-slate-200 font-medium backdrop-blur-sm">
                <Layers className="w-3.5 h-3.5 text-cyan-400" /> React & Databases
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-[#020e2c]/80 hover:bg-[#051847]/90 border border-cyan-500/25 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-md shadow-lg shadow-black/40"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me / Hire Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4">
              <span className="text-xs text-slate-400 uppercase font-mono tracking-wider font-semibold">Connect:</span>
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-[#020e2c]/80 border border-cyan-500/20 text-slate-200 hover:text-white hover:border-cyan-400/60 hover:bg-[#051847]/90 transition-all backdrop-blur-sm"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-[#020e2c]/80 border border-cyan-500/20 text-slate-200 hover:text-white hover:border-cyan-400/60 hover:bg-[#051847]/90 transition-all backdrop-blur-sm"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="p-2.5 rounded-lg bg-[#020e2c]/80 border border-cyan-500/20 text-slate-200 hover:text-white hover:border-cyan-400/60 hover:bg-[#051847]/90 transition-all backdrop-blur-sm"
                aria-label="Send Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

          </div>

          {/* Right Profile - Large, Ultra-Sleek Modern Tech Portrait Showcase */}
          <div className="lg:col-span-5 flex justify-center items-center py-4">
            <div className="relative group w-full max-w-[360px] sm:max-w-[420px] flex items-center justify-center">
              
              {/* Outer Radiant Ambient Glow Aura */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-cyan-500 via-indigo-500 to-sky-400 rounded-[2.5rem] blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-700 animate-pulse-slow pointer-events-none" />

              {/* Multi-layered Neon Border Frame */}
              <div className="relative w-full rounded-[2.2rem] p-[3px] bg-gradient-to-b from-cyan-300 via-indigo-500 to-cyan-500 shadow-2xl shadow-cyan-950/80 transition-all duration-500 group-hover:-translate-y-1.5">
                
                {/* Inner Image Container */}
                <div className="relative w-full h-[440px] sm:h-[500px] rounded-[2rem] overflow-hidden bg-slate-950">
                  
                  {/* Portrait Image */}
                  <img
                    src={personal.avatarUrl}
                    alt={personal.name}
                    className="w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Soft bottom vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

                  {/* Bottom Floating Glass Badge */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-cyan-500/40 shadow-xl flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-1.5">
                        <span>{personal.name}</span>
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      </h3>
                      <p className="text-xs text-cyan-300 font-mono">Software Engineer</p>
                    </div>
                    
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                      Java & Android
                    </span>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
