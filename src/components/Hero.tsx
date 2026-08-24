import React from 'react';
import { 
  ArrowRight, 
  Download, 
  Terminal, 
  Github, 
  Linkedin, 
  Mail, 
  Sparkles, 
  Database, 
  Server, 
  Code2, 
  Cpu,
  Layers,
  CheckCircle
} from 'lucide-react';
import { Profile, SiteStats } from '../types';

interface HeroProps {
  profile: Profile;
  stats?: SiteStats;
  darkMode: boolean;
  onOpenTerminal: () => void;
  onOpenAi: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  profile,
  stats,
  darkMode,
  onOpenTerminal,
  onOpenAi
}) => {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden"
    >
      {/* Background Decorative Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-500/15 via-purple-500/10 to-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Bio & CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border shadow-xs bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{profile.availableForHire ? 'Available for New Projects & Full-Time Roles' : 'Currently Engaged'}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400">
                  {profile.name}
                </span>
              </h1>
              <p className={`text-xl sm:text-2xl font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                {profile.headline}
              </p>
            </div>

            {/* Subheadline description */}
            <p className={`text-base sm:text-lg leading-relaxed max-w-2xl ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {profile.subheadline}
            </p>

            {/* Tech Badges Row */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                { name: 'React 19', icon: Code2, color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
                { name: 'Node.js & Express', icon: Server, color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
                { name: 'PostgreSQL & SQL', icon: Database, color: 'text-blue-400 border-blue-500/30 bg-blue-500/10' },
                { name: 'Docker & Cloud', icon: Layers, color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10' },
                { name: 'Gemini AI', icon: Cpu, color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' }
              ].map((b, idx) => (
                <span
                  key={idx}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-medium border ${b.color}`}
                >
                  <b.icon className="w-3.5 h-3.5" />
                  {b.name}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="#projects"
                id="btn-hero-projects"
                className="px-6 py-3 rounded-xl font-medium text-sm text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/40 flex items-center gap-2 transition-all group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                id="btn-hero-contact"
                className={`px-5 py-3 rounded-xl font-medium text-sm border transition-all flex items-center gap-2 ${
                  darkMode
                    ? 'border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:border-slate-600'
                    : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800 hover:border-slate-400'
                }`}
              >
                <Mail className="w-4 h-4 text-indigo-500" />
                <span>Contact Me</span>
              </a>

              <button
                onClick={onOpenTerminal}
                id="btn-hero-terminal"
                className={`px-4 py-3 rounded-xl font-mono text-xs border font-medium flex items-center gap-2 transition-all ${
                  darkMode
                    ? 'border-emerald-500/30 bg-emerald-950/30 text-emerald-400 hover:bg-emerald-950/60'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                }`}
                title="Launch Interactive Terminal CLI"
              >
                <Terminal className="w-4 h-4 text-emerald-500" />
                <span>$ terminal.sh</span>
              </button>

              <button
                onClick={onOpenAi}
                id="btn-hero-ai"
                className={`px-4 py-3 rounded-xl text-xs font-medium border flex items-center gap-2 transition-all ${
                  darkMode
                    ? 'border-purple-500/30 bg-purple-950/30 text-purple-300 hover:bg-purple-950/60'
                    : 'border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100'
                }`}
                title="Chat with AI Recruiter Assistant"
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Ask AI Twin</span>
              </button>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center gap-4 pt-2">
              <span className={`text-xs uppercase tracking-wider font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Connect:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  id="hero-social-github"
                  aria-label="GitHub Profile"
                  className={`p-2 rounded-lg border transition-colors ${
                    darkMode ? 'border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800' : 'border-slate-200 text-slate-700 hover:text-black hover:bg-slate-100'
                  }`}
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  id="hero-social-linkedin"
                  aria-label="LinkedIn Profile"
                  className={`p-2 rounded-lg border transition-colors ${
                    darkMode ? 'border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800' : 'border-slate-200 text-slate-700 hover:text-black hover:bg-slate-100'
                  }`}
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  id="hero-social-email"
                  aria-label="Send Email"
                  className={`p-2 rounded-lg border transition-colors ${
                    darkMode ? 'border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800' : 'border-slate-200 text-slate-700 hover:text-black hover:bg-slate-100'
                  }`}
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href="#about"
                  id="hero-download-cv"
                  className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${
                    darkMode ? 'border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800' : 'border-slate-200 text-slate-700 hover:text-black hover:bg-slate-100'
                  }`}
                >
                  <Download className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Resume / CV</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Visual Card & Stats (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Developer Card with Floating Badges */}
            <div className="relative w-full max-w-md">
              {/* Outer Glow Ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-3xl blur-md opacity-40 group-hover:opacity-60 transition duration-500" />

              <div className={`relative rounded-2xl border p-6 overflow-hidden ${
                darkMode ? 'bg-slate-900/90 border-slate-800 backdrop-blur-xl' : 'bg-white/90 border-slate-200 shadow-xl'
              }`}>
                {/* Header inside Card */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800/40">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">~/fullstack/architect.ts</span>
                </div>

                {/* Profile Photo & Code Snippet */}
                <div className="pt-4 flex flex-col items-center text-center space-y-4">
                  <div className="relative">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.name}
                      referrerPolicy="no-referrer"
                      className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-2 border-indigo-500/40 shadow-lg"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-slate-950 border border-emerald-500/40 rounded-lg px-2 py-0.5 flex items-center gap-1 shadow-md">
                      <CheckCircle className="w-3 h-3 text-emerald-400" />
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">VERIFIED</span>
                    </div>
                  </div>

                  <div>
                    <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {profile.name}
                    </h3>
                    <p className="text-xs text-indigo-500 font-mono mt-0.5">
                      {profile.location}
                    </p>
                  </div>

                  {/* Code snippet block inside card */}
                  <div className={`w-full text-left p-3 rounded-xl font-mono text-[11px] leading-relaxed border ${
                    darkMode ? 'bg-slate-950/80 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}>
                    <div className="text-purple-400">const <span className="text-cyan-400">developer</span> = &#123;</div>
                    <div className="pl-4">name: <span className="text-emerald-400">"{profile.name}"</span>,</div>
                    <div className="pl-4">stack: [<span className="text-amber-400">"Node"</span>, <span className="text-amber-400">"React"</span>, <span className="text-amber-400">"PostgreSQL"</span>],</div>
                    <div className="pl-4">focus: <span className="text-emerald-400">"Scale & Robust DX"</span>,</div>
                    <div className="pl-4">status: <span className="text-cyan-400">"{profile.availableForHire ? 'Ready for Hire' : 'Engaged'}"</span></div>
                    <div className="text-purple-400">&#125;;</div>
                  </div>
                </div>

                {/* Micro Stats Grid */}
                <div className="grid grid-cols-3 gap-2 pt-4 mt-4 border-t border-slate-800/40 text-center">
                  <div className={`p-2 rounded-lg ${darkMode ? 'bg-slate-800/40' : 'bg-slate-100'}`}>
                    <div className="text-lg font-bold text-indigo-500">{profile.yearsOfExperience}+</div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-wider">Years Exp</div>
                  </div>
                  <div className={`p-2 rounded-lg ${darkMode ? 'bg-slate-800/40' : 'bg-slate-100'}`}>
                    <div className="text-lg font-bold text-cyan-400">{profile.projectsCompleted}+</div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-wider">Projects</div>
                  </div>
                  <div className={`p-2 rounded-lg ${darkMode ? 'bg-slate-800/40' : 'bg-slate-100'}`}>
                    <div className="text-lg font-bold text-emerald-400">
                      {stats ? stats.totalLikes : 450}+
                    </div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-wider">Likes / Stars</div>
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
