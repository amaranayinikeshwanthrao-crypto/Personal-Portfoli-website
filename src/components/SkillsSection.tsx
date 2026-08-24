import React, { useState } from 'react';
import { 
  Wrench, 
  Code2, 
  Server, 
  Database, 
  Cloud, 
  Bot, 
  Sparkles, 
  FileCode2, 
  Palette, 
  Globe, 
  Network, 
  Terminal, 
  Cpu, 
  Boxes, 
  Layers, 
  Zap, 
  Box, 
  GitBranch, 
  ShieldCheck, 
  GitCommit, 
  CheckCircle2 
} from 'lucide-react';
import { Skill } from '../types';

interface SkillsSectionProps {
  skills: Skill[];
  darkMode: boolean;
}

// Icon mapping helper
const getSkillIcon = (iconName: string) => {
  const map: Record<string, React.ElementType> = {
    Code2,
    FileCode2,
    Palette,
    Globe,
    Sparkles,
    Server,
    Network,
    Terminal,
    Cpu,
    Database,
    Boxes,
    Layers,
    Zap,
    Box,
    Cloud,
    GitBranch,
    ShieldCheck,
    Bot,
    GitCommit,
    CheckCircle2
  };
  const Component = map[iconName] || Code2;
  return <Component className="w-5 h-5" />;
};

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills, darkMode }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    { id: 'All', label: 'All Capabilities' },
    { id: 'Frontend', label: 'Frontend', icon: Code2 },
    { id: 'Backend', label: 'Backend & APIs', icon: Server },
    { id: 'Databases', label: 'Databases & Storage', icon: Database },
    { id: 'Cloud & DevOps', label: 'Cloud & DevOps', icon: Cloud },
    { id: 'AI & Tools', label: 'AI & Engineering Tools', icon: Bot }
  ];

  const filteredSkills = activeCategory === 'All'
    ? skills
    : skills.filter(s => s.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section
      id="skills"
      className={`py-24 border-t ${
        darkMode ? 'bg-slate-950/70 border-slate-850' : 'bg-slate-50/70 border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
            <Wrench className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCIES</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Skills & Architectural Stack
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Comprehensive proficiency across frontend engineering, distributed backends, database engines, and cloud deployments.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map(cat => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                id={`btn-skill-cat-${cat.id.toLowerCase().replace(/\s+/g, '-')}`}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : darkMode
                    ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 shadow-xs'
                }`}
              >
                {cat.icon && <cat.icon className="w-4 h-4 opacity-80" />}
                <span>{cat.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                  isSelected ? 'bg-indigo-700 text-white' : darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
                }`}>
                  {cat.id === 'All' ? skills.length : skills.filter(s => s.category.toLowerCase() === cat.id.toLowerCase()).length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map(skill => (
            <div
              key={skill.id}
              id={`skill-card-${skill.id}`}
              className={`p-5 rounded-2xl border transition-all duration-200 hover:-translate-y-1 ${
                darkMode
                  ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:shadow-lg hover:shadow-indigo-500/5'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border flex items-center justify-center ${
                    darkMode
                      ? 'bg-slate-950 border-slate-800 text-indigo-400'
                      : 'bg-indigo-50 border-indigo-100 text-indigo-600'
                  }`}>
                    {getSkillIcon(skill.iconName)}
                  </div>
                  <div>
                    <h3 className={`font-bold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {skill.name}
                    </h3>
                    <span className="text-[11px] font-mono text-slate-400">
                      {skill.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <span className="text-xs font-mono font-bold text-indigo-400">
                    {skill.proficiency}%
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {skill.experienceYears}y exp
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-slate-800/40 overflow-hidden mb-3">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 transition-all duration-500"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>

              {/* Description */}
              <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
