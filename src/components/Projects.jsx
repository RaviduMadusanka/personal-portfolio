import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  Clock, 
  CheckCircle2, 
  Layers, 
  Smartphone, 
  Sparkles,
  ChevronRight,
  Info
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const filterOptions = ['All', 'Mobile / Android', 'Enterprise / Java EE', 'Java / Academic'];

  const filteredProjects = selectedFilter === 'All'
    ? projects
    : projects.filter(p => p.category === selectedFilter);

  return (
    <section id="projects" className="py-24 relative border-t border-cyan-500/10 backdrop-blur-[1px]">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-400">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>FEATURED WORK & CASE STUDIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Projects Portfolio
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Real-world software engineering projects showcasing backend architecture, mobile apps, and full-stack solutions.
          </p>

          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {filterOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelectedFilter(opt)}
                type="button"
                className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                  selectedFilter === opt
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/25'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden border border-slate-800/90 flex flex-col justify-between group"
            >
              <div>
                {/* Project Header Banner / Badge */}
                <div className="p-6 sm:p-7 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    {project.status === 'Completed' ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{project.status}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/30">
                        <Clock className="w-3.5 h-3.5 animate-spin text-amber-400" />
                        <span>{project.status}</span>
                      </span>
                    )}

                    <span className="text-xs font-mono text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-md border border-cyan-500/20">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Problem Solved Highlight */}
                <div className="mx-6 sm:mx-7 my-2 p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1">
                  <div className="font-semibold text-cyan-300 flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5" />
                    <span>Purpose & Problem Solved:</span>
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    {project.problemSolved}
                  </p>
                </div>

                {/* Key Features List */}
                <div className="px-6 sm:px-7 py-4 space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                    Key Features:
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {project.features.slice(0, 4).map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies Badges */}
                <div className="px-6 sm:px-7 py-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono mb-2">
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-900 border border-slate-800 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 sm:p-7 pt-4 border-t border-slate-800/80 bg-slate-900/40 flex items-center justify-between">
                <button
                  onClick={() => setActiveModalProject(project)}
                  type="button"
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 group/btn transition-colors"
                >
                  <span>Full Project Details</span>
                  <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>

                <div className="flex items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 text-xs font-mono text-slate-200 hover:text-white hover:bg-slate-700 transition-colors"
                      title="View GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-slate-500 px-2.5 py-1 rounded-md bg-slate-900/70 border border-slate-800">
                      GitHub: Not yet published
                    </span>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition-colors"
                      title="View Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400">{activeModalProject.category}</span>
                <h3 className="text-2xl font-bold text-white mt-1">{activeModalProject.title}</h3>
                <span className={`inline-block mt-2 px-2.5 py-0.5 rounded text-xs font-medium border ${
                  activeModalProject.status === 'Completed'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                }`}>
                  Status: {activeModalProject.status}
                </span>
              </div>
              <button
                onClick={() => setActiveModalProject(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm text-slate-300">
              <h4 className="font-semibold text-white">Description</h4>
              <p className="leading-relaxed">{activeModalProject.description}</p>
            </div>

            <div className="space-y-3 text-sm text-slate-300">
              <h4 className="font-semibold text-white">Problem Solved & Target Audience</h4>
              <p className="leading-relaxed">{activeModalProject.problemSolved}</p>
            </div>

            <div className="space-y-2 text-sm text-slate-300">
              <h4 className="font-semibold text-white">All Key Features</h4>
              <div className="space-y-1.5">
                {activeModalProject.features.map((f, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-white text-sm">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {activeModalProject.technologies.map((t, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded bg-slate-800 text-xs font-mono text-slate-300 border border-slate-700">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setActiveModalProject(null)}
                className="px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
