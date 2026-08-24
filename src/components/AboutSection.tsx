import React from 'react';
import { 
  Server, 
  Database, 
  Layers, 
  Cpu, 
  FileText, 
  CheckCircle2, 
  GitCommit, 
  Award, 
  Sparkles, 
  ExternalLink 
} from 'lucide-react';
import { Profile } from '../types';

interface AboutProps {
  profile: Profile;
  darkMode: boolean;
  onOpenResumeModal: () => void;
}

export const AboutSection: React.FC<AboutProps> = ({
  profile,
  darkMode,
  onOpenResumeModal
}) => {
  const pillars = [
    {
      title: 'Full-Stack Systems & API Design',
      desc: 'Architecting resilient Node.js / Express backends, RESTful & GraphQL endpoints, rate limiters, and microservices.',
      icon: Server,
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
    },
    {
      title: 'Database Engineering & Scaling',
      desc: 'Relational (PostgreSQL, MySQL) and document (MongoDB, Redis) schema optimization, caching tiers, and query tuning.',
      icon: Database,
      color: 'text-blue-400 bg-blue-500/10 border-blue-500/20'
    },
    {
      title: 'Modern Frontend & UX Polish',
      desc: 'Crafting responsive, high-performance React 19 single-page apps with TypeScript, Tailwind CSS, and fluid Motion physics.',
      icon: Layers,
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
    },
    {
      title: 'Cloud-Native & Containerization',
      desc: 'Dockerized multi-stage containers, automated GitHub Actions CI/CD pipelines, and zero-downtime Cloud Run deployments.',
      icon: Cpu,
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/20'
    }
  ];

  return (
    <section
      id="about"
      className={`py-20 border-t ${
        darkMode ? 'bg-slate-950/60 border-slate-850' : 'bg-slate-50/70 border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BACKGROUND & ARCHITECTURE</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Bridging High-Performance Backends with Intuitive Interfaces
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            A look into my engineering philosophy, technical journey, and core competencies.
          </p>
        </div>

        {/* Narrative & Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative Story (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className={`p-6 sm:p-8 rounded-2xl border ${
              darkMode ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200 shadow-lg shadow-slate-200/50'
            }`}>
              <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                <span>The Engineering Journey</span>
              </h3>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed">
                {profile.bio.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={darkMode ? 'text-slate-300' : 'text-slate-600'}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Quick Checklist */}
              <div className="mt-6 pt-6 border-t border-slate-800/60 space-y-2.5">
                {[
                  'Clean Code & Pragmatic Software Architecture',
                  'Database indexing & sub-50ms API response targets',
                  'Accessibility & Responsive Web Design',
                  'Automated testing & containerized CI/CD releases'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{item}</span>
                  </div>
                ))}
              </div>

              {/* Resume Button */}
              <div className="mt-8">
                <button
                  onClick={onOpenResumeModal}
                  id="btn-view-resume"
                  className="w-full py-3 px-4 rounded-xl font-medium text-sm text-white bg-indigo-600 hover:bg-indigo-500 transition-colors flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Full Interactive Resume</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </button>
              </div>
            </div>
          </div>

          {/* Pillars & Metrics Grid (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* 4 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border transition-all hover:translate-y-[-2px] ${
                    darkMode
                      ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                      : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border mb-3.5 ${pillar.color}`}>
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <h4 className={`font-bold text-base mb-1.5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {pillar.title}
                  </h4>
                  <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Metrics Counter Bar */}
            <div className={`p-6 rounded-2xl border ${
              darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
            }`}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/40 text-center">
                <div className="pt-2 sm:pt-0 sm:px-2">
                  <div className="text-3xl font-extrabold text-indigo-400 font-mono">
                    {profile.yearsOfExperience}+
                  </div>
                  <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">
                    Years Active
                  </div>
                </div>

                <div className="pt-2 sm:pt-0 sm:px-2">
                  <div className="text-3xl font-extrabold text-cyan-400 font-mono">
                    {profile.projectsCompleted}+
                  </div>
                  <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">
                    Projects Shipped
                  </div>
                </div>

                <div className="pt-2 sm:pt-0 sm:px-2">
                  <div className="text-3xl font-extrabold text-emerald-400 font-mono flex items-center justify-center gap-1">
                    <GitCommit className="w-5 h-5 text-emerald-400" />
                    <span>3.4k+</span>
                  </div>
                  <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">
                    Git Commits
                  </div>
                </div>

                <div className="pt-2 sm:pt-0 sm:px-2">
                  <div className="text-3xl font-extrabold text-purple-400 font-mono flex items-center justify-center gap-1">
                    <Award className="w-5 h-5 text-purple-400" />
                    <span>100%</span>
                  </div>
                  <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">
                    Client Rating
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
