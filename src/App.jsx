import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Education from './components/Education';
import Certificates from './components/Certificates';
import GitHubShowcase from './components/GitHubShowcase';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#00061a] text-slate-100 font-sans selection:bg-cyan-500/20 selection:text-cyan-300 relative overflow-hidden">
      
      {/* Global Ambient Lighting Accents matching Hero Theme */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Top-Right Ambient Glow */}
        <div className="absolute top-[15%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-blue-600/15 via-cyan-500/10 to-transparent rounded-full blur-[140px]" />
        
        {/* Mid-Left Ambient Glow */}
        <div className="absolute top-[45%] left-[-10%] w-[700px] h-[700px] bg-gradient-to-tr from-indigo-600/15 via-blue-600/10 to-transparent rounded-full blur-[160px]" />
        
        {/* Bottom-Right Ambient Glow */}
        <div className="absolute top-[75%] right-[-5%] w-[650px] h-[650px] bg-gradient-to-bl from-cyan-600/15 via-blue-700/10 to-transparent rounded-full blur-[150px]" />
      </div>

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections according to recommended flow */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Education />
        <Certificates />
        <GitHubShowcase />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
