export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  detailedDescription?: string;
  category: 'fullstack' | 'ai' | 'cloud' | 'mobile' | 'web' | 'devops';
  tags: string[];
  image: string;
  demoUrl: string;
  githubUrl: string;
  featured: boolean;
  likes: number;
  views: number;
  keyHighlights: string[];
  architecture: {
    frontend: string;
    backend: string;
    database: string;
    deployment: string;
  };
  metrics?: string;
  createdAt: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Databases' | 'Cloud & DevOps' | 'AI & Tools';
  proficiency: number; // 0 to 100
  iconName: string;
  experienceYears: number;
  description: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
  type: 'Full-time' | 'Contract' | 'Open Source' | 'Internship';
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade?: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  projectRelated?: string;
  rating: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read' | 'replied' | 'archived';
  replyText?: string;
}

export interface Profile {
  name: string;
  headline: string;
  subheadline: string;
  bio: string[];
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
  availableForHire: boolean;
  availabilityNote: string;
  yearsOfExperience: number;
  projectsCompleted: number;
  satisfiedClients: number;
  codeCommits: number;
  resumeUrl: string;
  avatarUrl: string;
}

export interface SiteStats {
  totalProjects: number;
  totalMessages: number;
  pageViews: number;
  totalLikes: number;
  skillsCount: number;
  uptime: string;
}
