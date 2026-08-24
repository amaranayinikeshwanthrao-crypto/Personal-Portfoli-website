import { Project, Skill, Experience, Education, Testimonial, ContactMessage, Profile, SiteStats } from '../types';

export const api = {
  // Health
  async getHealth() {
    const res = await fetch('/api/health');
    return res.json();
  },

  // Profile
  async getProfile(): Promise<Profile> {
    const res = await fetch('/api/profile');
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch profile');
    return json.data;
  },

  async updateProfile(updates: Partial<Profile>): Promise<Profile> {
    const res = await fetch('/api/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to update profile');
    return json.data;
  },

  // Projects
  async getProjects(params?: { category?: string; search?: string; tag?: string }): Promise<Project[]> {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'all') query.set('category', params.category);
    if (params?.search) query.set('search', params.search);
    if (params?.tag) query.set('tag', params.tag);

    const res = await fetch(`/api/projects?${query.toString()}`);
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch projects');
    return json.data;
  },

  async getProject(id: string): Promise<Project> {
    const res = await fetch(`/api/projects/${id}`);
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch project');
    return json.data;
  },

  async createProject(projectData: Partial<Project>): Promise<Project> {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData)
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to create project');
    return json.data;
  },

  async updateProject(id: string, updates: Partial<Project>): Promise<Project> {
    const res = await fetch(`/api/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to update project');
    return json.data;
  },

  async deleteProject(id: string): Promise<void> {
    const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to delete project');
  },

  async likeProject(id: string): Promise<number> {
    const res = await fetch(`/api/projects/${id}/like`, { method: 'POST' });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to like project');
    return json.likes;
  },

  // Skills
  async getSkills(): Promise<Skill[]> {
    const res = await fetch('/api/skills');
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch skills');
    return json.data;
  },

  async createSkill(skillData: Partial<Skill>): Promise<Skill> {
    const res = await fetch('/api/skills', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(skillData)
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to create skill');
    return json.data;
  },

  async updateSkill(id: string, updates: Partial<Skill>): Promise<Skill> {
    const res = await fetch(`/api/skills/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to update skill');
    return json.data;
  },

  async deleteSkill(id: string): Promise<void> {
    const res = await fetch(`/api/skills/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to delete skill');
  },

  // Experience, Education, Testimonials
  async getExperience(): Promise<Experience[]> {
    const res = await fetch('/api/experience');
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch experience');
    return json.data;
  },

  async getEducation(): Promise<Education[]> {
    const res = await fetch('/api/education');
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch education');
    return json.data;
  },

  async getTestimonials(): Promise<Testimonial[]> {
    const res = await fetch('/api/testimonials');
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch testimonials');
    return json.data;
  },

  // Messages
  async getMessages(): Promise<ContactMessage[]> {
    const res = await fetch('/api/messages');
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch messages');
    return json.data;
  },

  async sendMessage(msg: { name: string; email: string; subject?: string; message: string }): Promise<ContactMessage> {
    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(msg)
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to send message');
    return json.data;
  },

  async updateMessageStatus(id: string, status: ContactMessage['status'], replyText?: string): Promise<ContactMessage> {
    const res = await fetch(`/api/messages/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, replyText })
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to update message');
    return json.data;
  },

  async deleteMessage(id: string): Promise<void> {
    const res = await fetch(`/api/messages/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to delete message');
  },

  // Stats
  async getStats(): Promise<SiteStats> {
    const res = await fetch('/api/stats');
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch stats');
    return json.data;
  },

  async recordPageView(): Promise<number> {
    const res = await fetch('/api/stats/view', { method: 'POST' });
    const json = await res.json();
    return json.pageViews || 0;
  },

  // Reset
  async resetDemoData(): Promise<void> {
    const res = await fetch('/api/reset-demo', { method: 'POST' });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to reset demo');
  },

  // AI Chat
  async askAiAssistant(message: string): Promise<string> {
    const res = await fetch('/api/ai-chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'AI request failed');
    return json.reply;
  }
};
