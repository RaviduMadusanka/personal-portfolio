import React, { useState } from 'react';
import { 
  Code2, 
  Server, 
  Layout, 
  Smartphone, 
  Database, 
  Wrench, 
  Sparkles,
  Check
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...skills.map(s => s.category)];

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Programming': return Code2;
      case 'Backend': return Server;
      case 'Frontend / Web': return Layout;
      case 'Mobile': return Smartphone;
      case 'Database': return Database;
      case 'Tools & DevOps':
      case 'Core Concepts & Tools':
        return Wrench;
      default: return Code2;
    }
  };

  const filteredSkills = selectedCategory === 'All'
    ? skills
    : skills.filter(s => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 relative border-t border-cyan-500/10 backdrop-blur-[1px]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TECH STACK & EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Skills & Technologies
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Categorized technical capabilities across backend, mobile, web, and databases.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                type="button"
                className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/25'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((categoryGroup, idx) => {
            const CategoryIcon = getCategoryIcon(categoryGroup.category);

            return (
              <div
                key={idx}
                className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800/90 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center text-cyan-400 shadow-inner">
                      <CategoryIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 text-lg">
                        {categoryGroup.category}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {categoryGroup.description}
                      </p>
                    </div>
                  </div>

                  {/* Technology Pills */}
                  <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-2.5">
                    {categoryGroup.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <Check className="w-4 h-4 text-cyan-400" />
                          <span className="text-sm font-medium text-slate-200">
                            {item.name}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700/50">
                          {item.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 text-[11px] font-mono text-slate-500 flex justify-between items-center">
                  <span>{categoryGroup.items.length} Technologies</span>
                  <span className="text-cyan-500/80">Active</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
