import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Database, 
  Mail, 
  CheckCircle, 
  ShieldCheck, 
  RefreshCw, 
  Code2, 
  Layers, 
  User, 
  AlertTriangle,
  Send,
  Eye
} from 'lucide-react';
import { Project, Skill, ContactMessage, Profile } from '../types';
import { api } from '../services/api';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  skills: Skill[];
  messages: ContactMessage[];
  profile: Profile;
  onRefreshData: () => Promise<void>;
  darkMode: boolean;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  projects,
  skills,
  messages,
  profile,
  onRefreshData,
  darkMode
}) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'skills' | 'messages' | 'profile' | 'system'>('projects');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [statusFeedback, setStatusFeedback] = useState<{ text: string; error?: boolean } | null>(null);

  // New Project Form state
  const [newProject, setNewProject] = useState({
    title: '',
    tagline: '',
    description: '',
    category: 'fullstack' as Project['category'],
    tags: 'React, Node.js, PostgreSQL, Tailwind CSS',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    demoUrl: '',
    githubUrl: '',
    featured: true,
    highlights: 'High throughput API architecture, Optimized SQL queries'
  });

  // Profile Edit state
  const [profileForm, setProfileForm] = useState<Profile>({ ...profile });

  if (!isOpen) return null;

  const showFeedback = (text: string, error = false) => {
    setStatusFeedback({ text, error });
    setTimeout(() => setStatusFeedback(null), 3000);
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title || !newProject.description) {
      showFeedback('Title and description are required', true);
      return;
    }
    setIsLoading(true);
    try {
      await api.createProject({
        title: newProject.title,
        tagline: newProject.tagline,
        description: newProject.description,
        detailedDescription: newProject.description,
        category: newProject.category,
        tags: newProject.tags.split(',').map(t => t.trim()),
        image: newProject.image,
        demoUrl: newProject.demoUrl,
        githubUrl: newProject.githubUrl,
        featured: newProject.featured,
        keyHighlights: newProject.highlights.split(',').map(h => h.trim()),
        architecture: {
          frontend: 'React & Tailwind CSS',
          backend: 'Node.js & Express API',
          database: 'PostgreSQL Database',
          deployment: 'Cloud Run'
        }
      });
      showFeedback('Project created and stored in database successfully!');
      setNewProject({
        title: '',
        tagline: '',
        description: '',
        category: 'fullstack',
        tags: 'React, Node.js, PostgreSQL, Tailwind CSS',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
        demoUrl: '',
        githubUrl: '',
        featured: false,
        highlights: ''
      });
      await onRefreshData();
    } catch (err: any) {
      showFeedback(err.message || 'Failed to create project', true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project from the database?')) return;
    setIsLoading(true);
    try {
      await api.deleteProject(id);
      showFeedback('Project removed from database');
      await onRefreshData();
    } catch (err: any) {
      showFeedback(err.message, true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateMessageStatus = async (id: string, status: ContactMessage['status']) => {
    setIsLoading(true);
    try {
      await api.updateMessageStatus(id, status);
      showFeedback(`Message marked as ${status}`);
      await onRefreshData();
    } catch (err: any) {
      showFeedback(err.message, true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    setIsLoading(true);
    try {
      await api.deleteMessage(id);
      showFeedback('Inquiry deleted from database');
      await onRefreshData();
    } catch (err: any) {
      showFeedback(err.message, true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await api.updateProfile(profileForm);
      showFeedback('Developer profile updated in database!');
      await onRefreshData();
    } catch (err: any) {
      showFeedback(err.message, true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetDemoData = async () => {
    if (!confirm('Are you sure you want to reset all projects, skills, and messages to initial sample database state?')) return;
    setIsLoading(true);
    try {
      await api.resetDemoData();
      showFeedback('Database reset to fresh seed state');
      await onRefreshData();
    } catch (err: any) {
      showFeedback(err.message, true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div 
        className={`relative w-full max-w-5xl rounded-2xl border shadow-2xl overflow-hidden z-10 flex flex-col h-[85vh] max-h-[850px] ${
          darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header */}
        <div className={`p-4 sm:p-5 border-b flex items-center justify-between ${
          darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base sm:text-lg">
                  Portfolio CMS & Database Manager
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                  Full-Stack Admin
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Direct CRUD management over persistent projects, skills, contact submissions, and site profile.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feedback Alert */}
        {statusFeedback && (
          <div className={`px-4 py-2 text-xs font-semibold flex items-center gap-2 ${
            statusFeedback.error 
              ? 'bg-rose-500/20 text-rose-300 border-b border-rose-500/30' 
              : 'bg-emerald-500/20 text-emerald-300 border-b border-emerald-500/30'
          }`}>
            <CheckCircle className="w-4 h-4" />
            <span>{statusFeedback.text}</span>
          </div>
        )}

        {/* Tab Strip */}
        <div className={`px-4 sm:px-6 py-2.5 border-b flex items-center gap-2 overflow-x-auto text-xs ${
          darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          {[
            { id: 'projects', label: 'Projects CRUD', count: projects.length, icon: Code2 },
            { id: 'messages', label: 'Inbound Inquiries', count: messages.length, icon: Mail },
            { id: 'profile', label: 'Profile Bio & Socials', icon: User },
            { id: 'system', label: 'Database Reset & Seed', icon: Database }
          ].map(tab => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                id={`admin-tab-${tab.id}`}
                className={`px-3.5 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 transition-all shrink-0 ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : darkMode
                    ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                    : 'text-slate-600 hover:text-black hover:bg-slate-200'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className={`px-1.5 py-0.2 rounded text-[10px] ${
                    isSelected ? 'bg-indigo-700 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content Canvas */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 text-left">
          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="space-y-8">
              {/* Add Project Form */}
              <div className={`p-5 rounded-2xl border ${
                darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <h4 className="font-bold text-sm mb-4 flex items-center gap-2 text-indigo-400">
                  <Plus className="w-4 h-4" />
                  <span>Add New Project to Database</span>
                </h4>

                <form onSubmit={handleCreateProject} className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">Project Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Distributed Task Queue"
                        value={newProject.title}
                        onChange={e => setNewProject({ ...newProject, title: e.target.value })}
                        className={`w-full p-2.5 rounded-lg border font-medium ${darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                      />
                    </div>

                    <div>
                      <label className="font-semibold block mb-1">Tagline / Short Hook</label>
                      <input
                        type="text"
                        placeholder="e.g. Low-latency background worker engine"
                        value={newProject.tagline}
                        onChange={e => setNewProject({ ...newProject, tagline: e.target.value })}
                        className={`w-full p-2.5 rounded-lg border font-medium ${darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">Category</label>
                      <select
                        value={newProject.category}
                        onChange={e => setNewProject({ ...newProject, category: e.target.value as any })}
                        className={`w-full p-2.5 rounded-lg border font-medium ${darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                      >
                        <option value="fullstack">Full-Stack</option>
                        <option value="ai">AI & ML</option>
                        <option value="cloud">Cloud & Systems</option>
                        <option value="web">Web App</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="font-semibold block mb-1">Tags (Comma-separated)</label>
                      <input
                        type="text"
                        value={newProject.tags}
                        onChange={e => setNewProject({ ...newProject, tags: e.target.value })}
                        className={`w-full p-2.5 rounded-lg border font-medium ${darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold block mb-1">Description *</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="Brief overview of problem and solution..."
                      value={newProject.description}
                      onChange={e => setNewProject({ ...newProject, description: e.target.value })}
                      className={`w-full p-2.5 rounded-lg border font-medium ${darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">Live Demo URL</label>
                      <input
                        type="text"
                        placeholder="https://..."
                        value={newProject.demoUrl}
                        onChange={e => setNewProject({ ...newProject, demoUrl: e.target.value })}
                        className={`w-full p-2.5 rounded-lg border font-medium ${darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                      />
                    </div>

                    <div>
                      <label className="font-semibold block mb-1">GitHub Repo URL</label>
                      <input
                        type="text"
                        placeholder="https://github.com/..."
                        value={newProject.githubUrl}
                        onChange={e => setNewProject({ ...newProject, githubUrl: e.target.value })}
                        className={`w-full p-2.5 rounded-lg border font-medium ${darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    id="btn-add-project-submit"
                    className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Save Project to Database</span>
                  </button>
                </form>
              </div>

              {/* Projects List with Delete Actions */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-slate-300">
                  Existing Database Projects ({projects.length})
                </h4>

                <div className="space-y-2">
                  {projects.map(p => (
                    <div
                      key={p.id}
                      className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 ${
                        darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.title}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-lg object-cover border border-slate-700"
                        />
                        <div>
                          <div className="font-bold text-sm">{p.title}</div>
                          <div className="text-xs text-slate-400">{p.tagline}</div>
                          <div className="text-[11px] font-mono text-indigo-400 mt-0.5">
                            Category: {p.category} • Likes: {p.likes}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteProject(p.id)}
                        disabled={isLoading}
                        title="Delete project"
                        className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/20 transition-colors border border-rose-500/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Inbound Messages Tab */}
          {activeTab === 'messages' && (
            <div className="space-y-4">
              <h4 className="font-bold text-sm text-slate-300">
                Contact Inquiries Stored in Database ({messages.length})
              </h4>

              {messages.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs">
                  No contact messages received yet. Submit one using the Contact form on the site!
                </div>
              ) : (
                <div className="space-y-3">
                  {messages.map(msg => (
                    <div
                      key={msg.id}
                      className={`p-4 rounded-xl border space-y-3 ${
                        darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/40 pb-2">
                        <div>
                          <span className="font-bold text-sm">{msg.name}</span>
                          <span className="text-slate-400 text-xs ml-2">({msg.email})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold ${
                            msg.status === 'unread' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300'
                          }`}>
                            {msg.status}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {new Date(msg.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="text-xs font-semibold text-indigo-400">
                        Subject: {msg.subject}
                      </div>

                      <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {msg.message}
                      </p>

                      {msg.replyText && (
                        <div className="p-2.5 rounded-lg bg-indigo-950/30 border border-indigo-500/30 text-xs text-indigo-200">
                          <span className="font-bold">Sent Reply:</span> {msg.replyText}
                        </div>
                      )}

                      {/* Action buttons */}
                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800/40">
                        {msg.status === 'unread' && (
                          <button
                            onClick={() => handleUpdateMessageStatus(msg.id, 'read')}
                            className="px-3 py-1 rounded text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200"
                          >
                            Mark Read
                          </button>
                        )}
                        <button
                          onClick={() => {
                            const reply = prompt('Enter quick reply to simulated sender:');
                            if (reply) handleUpdateMessageStatus(msg.id, 'replied');
                          }}
                          className="px-3 py-1 rounded text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1"
                        >
                          <Send className="w-3 h-3" />
                          <span>Reply</span>
                        </button>
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="p-1 text-rose-400 hover:bg-rose-500/20 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Profile Settings Tab */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <h4 className="font-bold text-sm text-slate-300 mb-2">
                Developer Identity & Availability
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold block mb-1">Display Name</label>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                    className={`w-full p-2.5 rounded-lg border ${darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1">Headline</label>
                  <input
                    type="text"
                    value={profileForm.headline}
                    onChange={e => setProfileForm({ ...profileForm, headline: e.target.value })}
                    className={`w-full p-2.5 rounded-lg border ${darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold block mb-1">Email</label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={e => setProfileForm({ ...profileForm, email: e.target.value })}
                    className={`w-full p-2.5 rounded-lg border ${darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1">Location</label>
                  <input
                    type="text"
                    value={profileForm.location}
                    onChange={e => setProfileForm({ ...profileForm, location: e.target.value })}
                    className={`w-full p-2.5 rounded-lg border ${darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                  />
                </div>
              </div>

              {/* Availability Toggle */}
              <div className="p-3 rounded-xl border flex items-center justify-between bg-slate-950/40 border-slate-800">
                <div>
                  <div className="font-bold text-slate-200">Open to Hire Status</div>
                  <div className="text-slate-400">Controls the availability badge in the hero and nav</div>
                </div>
                <input
                  type="checkbox"
                  checked={profileForm.availableForHire}
                  onChange={e => setProfileForm({ ...profileForm, availableForHire: e.target.checked })}
                  className="w-5 h-5 rounded accent-indigo-600"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                id="btn-save-profile-cms"
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Changes to Database</span>
              </button>
            </form>
          )}

          {/* System Operations Tab */}
          {activeTab === 'system' && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border ${
                darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <h4 className="font-bold text-sm text-amber-400 flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Seed & Database Reset</span>
                </h4>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                  Reset the entire portfolio database (projects, tech skills, work experience, education, and testimonials) back to the rich seed state. Useful after testing create and delete operations.
                </p>

                <button
                  onClick={handleResetDemoData}
                  disabled={isLoading}
                  id="btn-reset-db"
                  className="px-4 py-2.5 rounded-xl bg-rose-600/80 hover:bg-rose-600 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset Database to Seed State</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
