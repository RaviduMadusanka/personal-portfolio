import React from 'react';
import { 
  Briefcase, 
  Globe, 
  Server, 
  Smartphone, 
  Database, 
  Network, 
  Wrench,
  ArrowRight
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Services() {
  const { services } = portfolioData;

  const getServiceIcon = (iconName) => {
    switch (iconName) {
      case 'Globe': return Globe;
      case 'Server': return Server;
      case 'Smartphone': return Smartphone;
      case 'Database': return Database;
      case 'Network': return Network;
      case 'Wrench': return Wrench;
      default: return Briefcase;
    }
  };

  return (
    <section id="services" className="py-24 relative border-t border-cyan-500/10 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-400">
            <Briefcase className="w-3.5 h-3.5" />
            <span>OFFERINGS & CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Services / What I Can Do
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Professional technical services focused on reliable delivery, clean code, and scalable architecture.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const IconComponent = getServiceIcon(service.icon);

            return (
              <div
                key={idx}
                className="glass-card glass-card-hover rounded-2xl p-7 border border-slate-800/90 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center text-cyan-400 group-hover:scale-105 group-hover:border-cyan-500/40 transition-all">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Tags & Action */}
                <div className="mt-6 pt-5 border-t border-slate-800/70 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 pt-1 transition-colors"
                  >
                    <span>Discuss a project</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
