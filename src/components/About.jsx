import React from 'react';
import { 
  User, 
  Target, 
  BookOpen, 
  CheckCircle2, 
  Compass, 
  Cpu, 
  Database, 
  Smartphone, 
  Server,
  ArrowRight
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personal } = portfolioData;

  const highlights = [
    {
      icon: Server,
      title: "Enterprise Java & Backend",
      desc: "Multi-tier Jakarta EE, EJB, JMS messaging, Maven modules, and Express.js."
    },
    {
      icon: Smartphone,
      title: "Android & Mobile Apps",
      desc: "Native Android (Java & Kotlin) and React Native apps with SQLite & Firebase."
    },
    {
      icon: Database,
      title: "Database Management",
      desc: "Relational & cloud data handling with PostgreSQL, MySQL, Firebase, and Supabase."
    },
    {
      icon: Cpu,
      title: "Modern Web Frontends",
      desc: "Responsive interfaces with React.js, Vue.js, Tailwind CSS, HTML5, CSS3 & PHP."
    }
  ];

  return (
    <section id="about" className="py-24 relative border-t border-cyan-500/10 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-400">
            <User className="w-3.5 h-3.5" />
            <span>GET TO KNOW ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            About Me
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            My background, current technical focus, and aspirations as a software developer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Narrative (Left 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Bio Card */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2.5">
                <span className="w-2 h-6 rounded bg-cyan-400 inline-block"></span>
                Professional Introduction
              </h3>
              <p className="text-slate-300 leading-relaxed text-base">
                {personal.bio}
              </p>
            </div>

            {/* Current Focus */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4 border-l-4 border-l-indigo-500">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 text-indigo-300">
                <BookOpen className="w-5 h-5 text-indigo-400" />
                Current Learning & Development Focus
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {personal.currentFocus}
              </p>
            </div>

            {/* Career Goals */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4 border-l-4 border-l-cyan-500">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 text-cyan-300">
                <Target className="w-5 h-5 text-cyan-400" />
                Career Goal & Opportunities
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {personal.careerGoal}
              </p>
            </div>

          </div>

          {/* Highlights & Areas of Interest (Right 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Areas of Interest Card */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <Compass className="w-5 h-5 text-cyan-400" />
                Key Areas of Interest
              </h3>
              <div className="space-y-3">
                {personal.interests.map((interest, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Skill Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div 
                    key={idx} 
                    className="glass-card glass-card-hover rounded-xl p-4 space-y-2 border border-slate-800"
                  >
                    <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-700/80 flex items-center justify-center text-cyan-400">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="font-semibold text-slate-100 text-sm">{item.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Quick Action */}
            <div className="pt-2">
              <a
                href="#skills"
                className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors group"
              >
                <span>Explore technical skills & stack</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
