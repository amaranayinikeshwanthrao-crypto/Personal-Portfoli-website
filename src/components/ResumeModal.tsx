import React from 'react';
import { 
  X, 
  Download, 
  Printer, 
  FileText, 
  Building2, 
  GraduationCap, 
  CheckCircle2, 
  MapPin, 
  Mail, 
  Phone, 
  Globe, 
  Github 
} from 'lucide-react';
import { Profile, Experience, Education, Skill, Project } from '../types';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  darkMode: boolean;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  profile,
  experiences,
  education,
  skills,
  projects,
  darkMode
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div 
        className={`relative w-full max-w-4xl rounded-2xl border shadow-2xl overflow-hidden z-10 flex flex-col h-[90vh] ${
          darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header Toolbar */}
        <div className={`p-4 border-b flex items-center justify-between ${
          darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-400" />
            <span className="font-bold text-sm">Curriculum Vitae • {profile.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document */}
        <div className="flex-1 p-6 sm:p-10 overflow-y-auto space-y-8 text-left bg-white text-slate-900 print:p-0 print:m-0">
          {/* Header */}
          <div className="border-b border-slate-300 pb-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              {profile.name}
            </h1>
            <p className="text-base font-semibold text-indigo-600 mt-1">
              {profile.headline}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 mt-3 font-mono">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                {profile.location}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-indigo-500" />
                {profile.email}
              </span>
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-indigo-500" />
                {profile.website}
              </span>
              <span className="flex items-center gap-1">
                <Github className="w-3.5 h-3.5 text-indigo-500" />
                GitHub
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs uppercase tracking-widest font-bold text-indigo-600 border-b border-slate-200 pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {profile.bio.join(' ')}
            </p>
          </div>

          {/* Core Technical Proficiencies */}
          <div>
            <h2 className="text-xs uppercase tracking-widest font-bold text-indigo-600 border-b border-slate-200 pb-1 mb-2">
              Technical Stack
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              <div>
                <span className="font-bold">Languages & Frontend: </span>
                TypeScript, JavaScript, React 19, Next.js, HTML5, CSS3, Tailwind CSS.
              </div>
              <div>
                <span className="font-bold">Backend & APIs: </span>
                Node.js, Express.js, REST APIs, GraphQL, Python FastAPI, WebSockets.
              </div>
              <div>
                <span className="font-bold">Databases: </span>
                PostgreSQL, MongoDB, MySQL, Redis, TimescaleDB, ACID Transactions.
              </div>
              <div>
                <span className="font-bold">DevOps & Cloud: </span>
                Docker, Kubernetes, GitHub Actions CI/CD, Cloud Run, AWS S3, Linux.
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-xs uppercase tracking-widest font-bold text-indigo-600 border-b border-slate-200 pb-1 mb-3">
              Work Experience
            </h2>
            <div className="space-y-4">
              {experiences.map(exp => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-sm text-slate-900">{exp.role}</span>
                      <span className="text-slate-600 text-xs"> — {exp.company}</span>
                    </div>
                    <span className="text-xs text-slate-500 font-mono">{exp.period}</span>
                  </div>
                  <div className="space-y-1">
                    {exp.description.map((d, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <span className="text-indigo-600 font-bold">•</span>
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs uppercase tracking-widest font-bold text-indigo-600 border-b border-slate-200 pb-1 mb-3">
              Education & Certifications
            </h2>
            <div className="space-y-3">
              {education.map(edu => (
                <div key={edu.id} className="text-xs">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>{edu.degree}</span>
                    <span className="text-slate-500 font-mono font-normal">{edu.period}</span>
                  </div>
                  <div className="text-slate-600">{edu.institution} {edu.grade ? `• ${edu.grade}` : ''}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
