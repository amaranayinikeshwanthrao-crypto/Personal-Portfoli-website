import React, { useState } from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Building2, 
  MapPin, 
  CheckCircle2, 
  Calendar, 
  Award, 
  Quote, 
  Star,
  Sparkles
} from 'lucide-react';
import { Experience, Education, Testimonial } from '../types';

interface ExperienceTimelineProps {
  experiences: Experience[];
  education: Education[];
  testimonials: Testimonial[];
  darkMode: boolean;
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({
  experiences,
  education,
  testimonials,
  darkMode
}) => {
  const [activeTab, setActiveTab] = useState<'work' | 'education' | 'testimonials'>('work');

  return (
    <section
      id="experience"
      className="py-24 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border border-purple-500/30 bg-purple-500/10 text-purple-400">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER & CREDENTIALS</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Experience, Education & Recommendations
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Track record of shipping impactful software, leading engineering teams, and solving challenging architectural problems.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {[
            { id: 'work', label: 'Work Experience', icon: Briefcase, count: experiences.length },
            { id: 'education', label: 'Education & Certs', icon: GraduationCap, count: education.length },
            { id: 'testimonials', label: 'Recommendations', icon: Quote, count: testimonials.length }
          ].map(tab => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                id={`btn-tab-${tab.id}`}
                className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : darkMode
                    ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 shadow-xs'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                  isSelected ? 'bg-indigo-700 text-white' : darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Content: Work Experience */}
        {activeTab === 'work' && (
          <div className="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-8 before:w-0.5 before:bg-indigo-500/30">
            {experiences.map(exp => (
              <div
                key={exp.id}
                className="relative pl-10 sm:pl-16 group"
              >
                {/* Timeline node icon */}
                <div className="absolute left-2 sm:left-6 -translate-x-1/2 top-1.5 w-6 h-6 rounded-full bg-indigo-600 text-white border-4 border-slate-950 flex items-center justify-center shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>

                {/* Card */}
                <div className={`p-6 sm:p-7 rounded-2xl border transition-all ${
                  darkMode
                    ? 'bg-slate-900/80 border-slate-800 group-hover:border-indigo-500/40 group-hover:shadow-lg group-hover:shadow-indigo-500/5'
                    : 'bg-white border-slate-200 shadow-md group-hover:border-indigo-300'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-sm font-semibold text-indigo-400 mt-0.5">
                        <Building2 className="w-4 h-4" />
                        <span>{exp.company}</span>
                        <span className="text-slate-500">•</span>
                        <span className="flex items-center gap-1 text-xs text-slate-400 font-normal">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-mono font-medium border flex items-center gap-1.5 ${
                        darkMode ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                      }`}>
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        {exp.period}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-wider">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <div className="space-y-2 mt-4">
                    {exp.description.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 pt-5 mt-5 border-t border-slate-800/60">
                    {exp.technologies.map((t, idx) => (
                      <span
                        key={idx}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border ${
                          darkMode ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab Content: Education & Certs */}
        {activeTab === 'education' && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map(edu => (
              <div
                key={edu.id}
                className={`p-6 sm:p-7 rounded-2xl border flex flex-col justify-between ${
                  darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
                }`}
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className={`text-lg font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {edu.degree}
                  </h3>
                  <div className="text-sm text-indigo-400 font-medium mb-1">
                    {edu.institution}
                  </div>
                  <div className="text-xs text-slate-400 font-mono mb-4 flex items-center gap-2">
                    <span>{edu.period}</span>
                    {edu.grade && <span>• {edu.grade}</span>}
                  </div>

                  <div className="space-y-2 text-xs sm:text-sm">
                    {edu.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab Content: Testimonials */}
        {activeTab === 'testimonials' && (
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(test => (
              <div
                key={test.id}
                className={`p-6 rounded-2xl border flex flex-col justify-between relative ${
                  darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-indigo-500/30" />
                  </div>

                  <p className={`text-sm italic leading-relaxed mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    "{test.content}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/60 flex items-center gap-3">
                  <img
                    src={test.avatar}
                    alt={test.author}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-indigo-500/40"
                  />
                  <div>
                    <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {test.author}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {test.role} • <span className="text-indigo-400">{test.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
