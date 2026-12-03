import React from 'react';
import { Github, Star, GitFork, ExternalLink, Code2, Sparkles, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function GitHubShowcase() {
  const { githubShowcase, personal } = portfolioData;

  const getLanguageColor = (lang) => {
    switch (lang.toLowerCase()) {
      case 'java': return 'bg-amber-500';
      case 'kotlin': return 'bg-purple-500';
      case 'javascript': return 'bg-yellow-400';
      case 'react': return 'bg-cyan-400';
      default: return 'bg-blue-400';
    }
  };

  return (
    <section id="github" className="py-24 relative border-t border-cyan-500/10 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-400">
            <Github className="w-3.5 h-3.5" />
            <span>OPEN SOURCE & REPOSITORIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            GitHub & Code Showcase
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Explore open-source repositories, modular codebases, and development activity.
          </p>
        </div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {githubShowcase.pinnedRepos.map((repo, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800/90 flex flex-col justify-between"
            >
              <div>
                {/* Top repo icon & link */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Code2 className="w-5 h-5 text-cyan-400" />
                    <span className="text-xs font-mono text-slate-500">Repository</span>
                  </div>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* Repo Name */}
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-slate-100 text-base hover:text-cyan-400 transition-colors font-mono block"
                >
                  {repo.name}
                </a>

                {/* Description */}
                <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                  {repo.description}
                </p>
              </div>

              {/* Repo Footer (Lang & Tag) */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${getLanguageColor(repo.language)}`} />
                  <span>{repo.language}</span>
                </div>

                {repo.tag ? (
                  <span className="px-2 py-0.5 rounded bg-cyan-950/50 text-cyan-300 border border-cyan-500/20 text-[11px]">
                    {repo.tag}
                  </span>
                ) : (
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400" />
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3.5 h-3.5 text-slate-400" />
                      {repo.forks}
                    </span>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

        {/* GitHub Call to action */}
        <div className="mt-12 text-center">
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white font-medium text-sm transition-all shadow-lg hover:-translate-y-0.5"
          >
            <Github className="w-4 h-4" />
            <span>Visit Full GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400 ml-1" />
          </a>
        </div>

      </div>
    </section>
  );
}
