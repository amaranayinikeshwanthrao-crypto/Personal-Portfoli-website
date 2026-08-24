import React from 'react';
import { 
  X, 
  ExternalLink, 
  Github, 
  Heart, 
  Layers, 
  Server, 
  Database, 
  Cloud, 
  CheckCircle, 
  BarChart3, 
  Code2 
} from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onLike: (id: string) => void;
  darkMode: boolean;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onLike,
  darkMode
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div 
        className={`relative w-full max-w-4xl rounded-2xl border shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col ${
          darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header */}
        <div className="relative h-48 sm:h-64 w-full overflow-hidden bg-slate-950">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 border border-slate-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title overlay */}
          <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500 text-white uppercase tracking-wider">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Featured Project
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {project.title}
              </h2>
              <p className="text-sm text-slate-300 font-medium">
                {project.tagline}
              </p>
            </div>

            {/* Quick Action Links */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => onLike(project.id)}
                className="px-3 py-2 rounded-xl bg-slate-900/90 text-rose-400 border border-rose-500/30 hover:bg-rose-950/40 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                <span>{project.likes} Likes</span>
              </button>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-left">
          {/* Detailed Overview */}
          <div>
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <Code2 className="w-5 h-5 text-indigo-400" />
              <span>Project Overview & Problem Solved</span>
            </h3>
            <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              {project.detailedDescription || project.description}
            </p>
          </div>

          {/* Architecture Blueprint Grid */}
          <div>
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan-400" />
              <span>Full-Stack System Architecture</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center gap-2 text-indigo-400 font-semibold text-xs uppercase tracking-wider mb-1">
                  <Layers className="w-4 h-4" />
                  <span>Frontend Client</span>
                </div>
                <div className="text-sm font-mono text-slate-200">{project.architecture.frontend}</div>
              </div>

              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-wider mb-1">
                  <Server className="w-4 h-4" />
                  <span>Backend & API Gateway</span>
                </div>
                <div className="text-sm font-mono text-slate-200">{project.architecture.backend}</div>
              </div>

              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center gap-2 text-blue-400 font-semibold text-xs uppercase tracking-wider mb-1">
                  <Database className="w-4 h-4" />
                  <span>Database & Storage</span>
                </div>
                <div className="text-sm font-mono text-slate-200">{project.architecture.database}</div>
              </div>

              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center gap-2 text-purple-400 font-semibold text-xs uppercase tracking-wider mb-1">
                  <Cloud className="w-4 h-4" />
                  <span>Hosting & CI/CD Deployment</span>
                </div>
                <div className="text-sm font-mono text-slate-200">{project.architecture.deployment}</div>
              </div>
            </div>
          </div>

          {/* Key Architectural Highlights */}
          {project.keyHighlights && project.keyHighlights.length > 0 && (
            <div>
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span>Key Engineering Highlights</span>
              </h3>
              <div className="space-y-2">
                {project.keyHighlights.map((hl, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Performance & Metrics */}
          {project.metrics && (
            <div className={`p-4 rounded-xl border flex items-center gap-3 ${
              darkMode ? 'bg-indigo-950/20 border-indigo-500/30 text-indigo-200' : 'bg-indigo-50 border-indigo-200 text-indigo-900'
            }`}>
              <BarChart3 className="w-6 h-6 text-indigo-400 shrink-0" />
              <div>
                <div className="text-xs uppercase tracking-wider font-semibold opacity-80">
                  Performance & Production Impact
                </div>
                <div className="text-sm font-semibold">{project.metrics}</div>
              </div>
            </div>
          )}

          {/* Tech Stack Pills */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
              Technologies & Libraries Used:
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-medium border ${
                    darkMode ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`p-4 border-t flex items-center justify-between ${
          darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <span className="text-xs text-slate-400 font-mono">
            ID: {project.id} • Created: {project.createdAt}
          </span>
          <button
            onClick={onClose}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border ${
              darkMode ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800' : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
            }`}
          >
            Close Deep-Dive
          </button>
        </div>
      </div>
    </div>
  );
};
