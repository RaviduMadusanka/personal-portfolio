import React from 'react';
import { Award, Calendar, ExternalLink, CheckCircle, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Certificates() {
  const { certificates } = portfolioData;

  return (
    <section id="certificates" className="py-24 relative border-t border-cyan-500/10 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-400">
            <Award className="w-3.5 h-3.5" />
            <span>CREDENTIALS & VERIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Certificates & Licenses
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Verified course completions and technical specialization certifications.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800/90 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header Icon & Year */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center text-cyan-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
                    <Calendar className="w-3 h-3 text-cyan-400" />
                    {cert.year}
                  </span>
                </div>

                {/* Title & Issuer */}
                <div>
                  <h3 className="font-bold text-slate-100 text-lg leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-cyan-400 mt-1">
                    {cert.issuer}
                  </p>
                </div>

                {/* Skills gained */}
                {cert.skillsGained && (
                  <p className="text-xs text-slate-400 leading-relaxed">
                    <span className="text-slate-300 font-medium">Focus:</span> {cert.skillsGained}
                  </p>
                )}
              </div>

              {/* Credential ID / Verification Link */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-slate-400 truncate max-w-[210px]">
                  ID: {cert.credentialId}
                </span>

                {cert.verifyUrl && cert.verifyUrl !== '#' ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-slate-500 font-mono text-[11px]">
                    Verified
                  </span>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
