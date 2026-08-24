import React from 'react';
import { 
  ArrowUp, 
  Heart, 
  Github, 
  Linkedin, 
  Mail, 
  Terminal, 
  Database, 
  Server, 
  ShieldCheck 
} from 'lucide-react';
import { Profile, SiteStats } from '../types';

interface FooterProps {
  profile: Profile;
  stats?: SiteStats;
  darkMode: boolean;
  onOpenAdmin: () => void;
  onOpenTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  profile,
  stats,
  darkMode,
  onOpenAdmin,
  onOpenTerminal
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`border-t transition-colors ${
        darkMode ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between pb-8 border-b border-slate-800/40">
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 space-y-2 text-left">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-mono font-bold text-sm">
                &lt;/&gt;
              </span>
              <span className={`font-bold text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {profile.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed max-w-sm">
              Full-Stack Software Engineer specializing in scalable Node.js microservices, PostgreSQL databases, and high-performance React architectures.
            </p>
          </div>

          {/* Quick Links (4 cols) */}
          <div className="md:col-span-4 flex flex-wrap items-center gap-4 text-xs font-semibold">
            <a href="#about" className="hover:text-indigo-400 transition-colors">About</a>
            <a href="#projects" className="hover:text-indigo-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-indigo-400 transition-colors">Skills</a>
            <a href="#experience" className="hover:text-indigo-400 transition-colors">Experience</a>
            <a href="#api-explorer" className="hover:text-indigo-400 transition-colors">REST API</a>
            <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a>
            <button onClick={onOpenAdmin} className="text-cyan-400 hover:underline flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> CMS Admin
            </button>
          </div>

          {/* Socials & Back to Top (3 cols) */}
          <div className="md:col-span-3 flex items-center md:justify-end gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className={`p-2 rounded-lg border transition-colors ${
                darkMode ? 'border-slate-800 hover:text-white hover:bg-slate-900' : 'border-slate-200 hover:text-black hover:bg-slate-100'
              }`}
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className={`p-2 rounded-lg border transition-colors ${
                darkMode ? 'border-slate-800 hover:text-white hover:bg-slate-900' : 'border-slate-200 hover:text-black hover:bg-slate-100'
              }`}
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              className={`p-2 rounded-lg border transition-colors ${
                darkMode ? 'border-slate-800 hover:text-white hover:bg-slate-900' : 'border-slate-200 hover:text-black hover:bg-slate-100'
              }`}
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              title="Back to Top"
              className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-sm"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Full-Stack Applet • Express.js + Vite + React 19 + Persistent DB</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400">
            <span>Designed & Engineered by</span>
            <span className="font-semibold text-indigo-400">{profile.name}</span>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
