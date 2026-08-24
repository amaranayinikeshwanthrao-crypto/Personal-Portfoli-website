/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ApiPlayground } from './components/ApiPlayground';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { ResumeModal } from './components/ResumeModal';

import { api } from './services/api';
import { 
  Profile, 
  Project, 
  Skill, 
  Experience, 
  Education, 
  Testimonial, 
  ContactMessage, 
  SiteStats 
} from './types';
import { Terminal, Bot, ShieldCheck, RefreshCw } from 'lucide-react';

const FALLBACK_PROFILE: Profile = {
  name: 'Nikeshwanth Rao',
  headline: 'Full-Stack Software Engineer & Systems Architect',
  subheadline: 'Crafting robust, scalable web applications with Node.js, React, TypeScript, and modern Cloud Databases.',
  bio: [
    'I am a passionate Full-Stack Engineer with deep expertise in designing and scaling end-to-end web applications, microservices, and modern database architectures.',
    'With a strong foundation in both frontend craft (React, Tailwind CSS, Motion) and backend engineering (Node.js, Express, PostgreSQL, MongoDB, Docker, REST/GraphQL APIs), I bridge the gap between user-centric aesthetics and high-performance server systems.'
  ],
  location: 'San Francisco, CA (Open to Remote)',
  email: 'amaranayinikeshwanthrao@gmail.com',
  phone: '+1 (555) 349-2810',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  website: 'https://portfolio-live.dev',
  availableForHire: true,
  availabilityNote: 'Available for Full-time Roles & High-Impact Contracts',
  yearsOfExperience: 4,
  projectsCompleted: 28,
  satisfiedClients: 18,
  codeCommits: 3420,
  resumeUrl: '#resume',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
};

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('portfolio_theme');
    return saved !== null ? saved === 'dark' : true;
  });

  const [profile, setProfile] = useState<Profile>(FALLBACK_PROFILE);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [stats, setStats] = useState<SiteStats | undefined>(undefined);
  const [backendHealthy, setBackendHealthy] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Modals
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isTerminalOpen, setIsTerminalOpen] = useState<boolean>(false);
  const [isAiOpen, setIsAiOpen] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('portfolio_theme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const loadAllData = useCallback(async () => {
    try {
      const [
        profileRes,
        projectsRes,
        skillsRes,
        expRes,
        eduRes,
        testRes,
        msgRes,
        statsRes
      ] = await Promise.allSettled([
        api.getProfile(),
        api.getProjects(),
        api.getSkills(),
        api.getExperience(),
        api.getEducation(),
        api.getTestimonials(),
        api.getMessages(),
        api.getStats()
      ]);

      if (profileRes.status === 'fulfilled') setProfile(profileRes.value);
      if (projectsRes.status === 'fulfilled') setProjects(projectsRes.value);
      if (skillsRes.status === 'fulfilled') setSkills(skillsRes.value);
      if (expRes.status === 'fulfilled') setExperiences(expRes.value);
      if (eduRes.status === 'fulfilled') setEducation(eduRes.value);
      if (testRes.status === 'fulfilled') setTestimonials(testRes.value);
      if (msgRes.status === 'fulfilled') setMessages(msgRes.value);
      if (statsRes.status === 'fulfilled') setStats(statsRes.value);

      setBackendHealthy(true);
    } catch (err) {
      console.error('Failed to load portfolio data:', err);
      setBackendHealthy(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
    api.recordPageView().catch(() => {});
  }, [loadAllData]);

  const handleLikeProject = async (id: string) => {
    // Optimistic UI update
    setProjects(prev =>
      prev.map(p => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
    if (selectedProject && selectedProject.id === id) {
      setSelectedProject(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
    }

    try {
      const newLikes = await api.likeProject(id);
      setProjects(prev =>
        prev.map(p => (p.id === id ? { ...p, likes: newLikes } : p))
      );
    } catch (err) {
      console.error('Failed to like project on backend:', err);
    }
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Navigation */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenAi={() => setIsAiOpen(true)}
        backendHealthy={backendHealthy}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          profile={profile}
          stats={stats}
          darkMode={darkMode}
          onOpenTerminal={() => setIsTerminalOpen(true)}
          onOpenAi={() => setIsAiOpen(true)}
        />

        <AboutSection
          profile={profile}
          darkMode={darkMode}
          onOpenResumeModal={() => setIsResumeOpen(true)}
        />

        <ProjectsSection
          projects={projects}
          onSelectProject={setSelectedProject}
          onLikeProject={handleLikeProject}
          darkMode={darkMode}
        />

        <SkillsSection
          skills={skills}
          darkMode={darkMode}
        />

        <ExperienceTimeline
          experiences={experiences}
          education={education}
          testimonials={testimonials}
          darkMode={darkMode}
        />

        <ApiPlayground
          darkMode={darkMode}
        />

        <ContactSection
          profile={profile}
          darkMode={darkMode}
          onMessageSentSuccess={loadAllData}
        />
      </main>

      {/* Footer */}
      <Footer
        profile={profile}
        stats={stats}
        darkMode={darkMode}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Floating Action Buttons (Bottom-Right for Fast Interaction) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2.5 items-end">
        {/* Terminal Button */}
        <button
          onClick={() => setIsTerminalOpen(true)}
          id="fab-terminal"
          title="Open Developer Terminal CLI"
          className="p-3 rounded-full bg-slate-900 text-emerald-400 border border-emerald-500/40 hover:bg-slate-800 shadow-lg shadow-emerald-500/10 hover:scale-105 transition-all flex items-center gap-2 text-xs font-mono"
        >
          <Terminal className="w-4 h-4" />
          <span className="hidden sm:inline font-bold">CLI</span>
        </button>

        {/* AI Twin Chat Button */}
        <button
          onClick={() => setIsAiOpen(true)}
          id="fab-ai-assistant"
          title="Chat with AI Twin"
          className="p-3 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/25 hover:scale-105 transition-all flex items-center gap-2 text-xs font-semibold"
        >
          <Bot className="w-4 h-4" />
          <span className="hidden sm:inline">Ask AI Twin</span>
        </button>
      </div>

      {/* Interactive Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onLike={handleLikeProject}
        darkMode={darkMode}
      />

      <InteractiveTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        profile={profile}
        projects={projects}
        skills={skills}
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(prev => !prev)}
      />

      <AiAssistantModal
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        profile={profile}
        darkMode={darkMode}
      />

      <AdminDashboardModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        projects={projects}
        skills={skills}
        messages={messages}
        profile={profile}
        onRefreshData={loadAllData}
        darkMode={darkMode}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        profile={profile}
        experiences={experiences}
        education={education}
        skills={skills}
        projects={projects}
        darkMode={darkMode}
      />
    </div>
  );
}
