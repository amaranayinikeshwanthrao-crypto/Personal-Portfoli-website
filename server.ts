import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './server/db.js';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Health check
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'Full-Stack Portfolio API',
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
      database: 'Connected (Persistent JSON/File DB)'
    });
  });

  // Profile endpoints
  app.get('/api/profile', (req: Request, res: Response) => {
    try {
      const profile = db.getProfile();
      res.json({ success: true, data: profile });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.put('/api/profile', (req: Request, res: Response) => {
    try {
      const updated = db.updateProfile(req.body);
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Projects endpoints
  app.get('/api/projects', (req: Request, res: Response) => {
    try {
      let projects = db.getProjects();
      const { category, search, tag } = req.query;

      if (category && typeof category === 'string' && category !== 'all') {
        projects = projects.filter(p => p.category.toLowerCase() === category.toLowerCase());
      }

      if (tag && typeof tag === 'string') {
        projects = projects.filter(p => p.tags.some(t => t.toLowerCase() === tag.toLowerCase()));
      }

      if (search && typeof search === 'string') {
        const q = search.toLowerCase();
        projects = projects.filter(p =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some(t => t.toLowerCase().includes(q))
        );
      }

      res.json({ success: true, count: projects.length, data: projects });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.get('/api/projects/:id', (req: Request, res: Response) => {
    try {
      const project = db.getProjectById(req.params.id);
      if (!project) {
        return res.status(404).json({ success: false, error: 'Project not found' });
      }
      db.incrementProjectView(req.params.id);
      res.json({ success: true, data: project });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/projects', (req: Request, res: Response) => {
    try {
      const { title, tagline, description, detailedDescription, category, tags, image, demoUrl, githubUrl, featured, keyHighlights, architecture, metrics } = req.body;
      if (!title || !description) {
        return res.status(400).json({ success: false, error: 'Title and description are required' });
      }

      const newProject = db.createProject({
        title,
        tagline: tagline || '',
        description,
        detailedDescription: detailedDescription || description,
        category: category || 'fullstack',
        tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map((t: string) => t.trim()) : ['Full-Stack']),
        image: image || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
        demoUrl: demoUrl || '#',
        githubUrl: githubUrl || '#',
        featured: !!featured,
        keyHighlights: Array.isArray(keyHighlights) ? keyHighlights : (keyHighlights ? [keyHighlights] : []),
        architecture: architecture || {
          frontend: 'React & Tailwind CSS',
          backend: 'Node.js & Express API',
          database: 'PostgreSQL Database',
          deployment: 'Cloud Run / Vercel'
        },
        metrics: metrics || 'High throughput'
      });

      res.status(201).json({ success: true, data: newProject });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.put('/api/projects/:id', (req: Request, res: Response) => {
    try {
      const updated = db.updateProject(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ success: false, error: 'Project not found' });
      }
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.delete('/api/projects/:id', (req: Request, res: Response) => {
    try {
      const deleted = db.deleteProject(req.params.id);
      if (!deleted) {
        return res.status(404).json({ success: false, error: 'Project not found' });
      }
      res.json({ success: true, message: 'Project deleted successfully' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/projects/:id/like', (req: Request, res: Response) => {
    try {
      const result = db.likeProject(req.params.id);
      if (!result.success) {
        return res.status(404).json({ success: false, error: 'Project not found' });
      }
      res.json({ success: true, likes: result.likes });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Skills endpoints
  app.get('/api/skills', (req: Request, res: Response) => {
    try {
      const skills = db.getSkills();
      res.json({ success: true, count: skills.length, data: skills });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/skills', (req: Request, res: Response) => {
    try {
      const { name, category, proficiency, iconName, experienceYears, description, featured } = req.body;
      if (!name || !category) {
        return res.status(400).json({ success: false, error: 'Name and category are required' });
      }
      const newSkill = db.createSkill({
        name,
        category,
        proficiency: Number(proficiency) || 80,
        iconName: iconName || 'Code2',
        experienceYears: Number(experienceYears) || 2,
        description: description || '',
        featured: !!featured
      });
      res.status(201).json({ success: true, data: newSkill });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.put('/api/skills/:id', (req: Request, res: Response) => {
    try {
      const updated = db.updateSkill(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ success: false, error: 'Skill not found' });
      }
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.delete('/api/skills/:id', (req: Request, res: Response) => {
    try {
      const deleted = db.deleteSkill(req.params.id);
      if (!deleted) {
        return res.status(404).json({ success: false, error: 'Skill not found' });
      }
      res.json({ success: true, message: 'Skill deleted successfully' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Experience, Education, Testimonials
  app.get('/api/experience', (req: Request, res: Response) => {
    try {
      res.json({ success: true, data: db.getExperience() });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.get('/api/education', (req: Request, res: Response) => {
    try {
      res.json({ success: true, data: db.getEducation() });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.get('/api/testimonials', (req: Request, res: Response) => {
    try {
      res.json({ success: true, data: db.getTestimonials() });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Messages / Contact Form
  app.get('/api/messages', (req: Request, res: Response) => {
    try {
      res.json({ success: true, data: db.getMessages() });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/messages', (req: Request, res: Response) => {
    try {
      const { name, email, subject, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ success: false, error: 'Name, email, and message are required' });
      }

      // Basic email format check
      if (!email.includes('@') || !email.includes('.')) {
        return res.status(400).json({ success: false, error: 'Please enter a valid email address' });
      }

      const savedMessage = db.createMessage({ name, email, subject, message });
      res.status(201).json({
        success: true,
        message: 'Your message has been stored in the portfolio database and sent to Nikeshwanth!',
        data: savedMessage
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.patch('/api/messages/:id/status', (req: Request, res: Response) => {
    try {
      const { status, replyText } = req.body;
      const updated = db.updateMessageStatus(req.params.id, status, replyText);
      if (!updated) {
        return res.status(404).json({ success: false, error: 'Message not found' });
      }
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.delete('/api/messages/:id', (req: Request, res: Response) => {
    try {
      const deleted = db.deleteMessage(req.params.id);
      if (!deleted) {
        return res.status(404).json({ success: false, error: 'Message not found' });
      }
      res.json({ success: true, message: 'Message deleted successfully' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Site Stats & Analytics
  app.get('/api/stats', (req: Request, res: Response) => {
    try {
      res.json({ success: true, data: db.getStats() });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/stats/view', (req: Request, res: Response) => {
    try {
      const newCount = db.recordPageView();
      res.json({ success: true, pageViews: newCount });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Reset database endpoint
  app.post('/api/reset-demo', (req: Request, res: Response) => {
    try {
      const resetData = db.resetToDefaults();
      res.json({ success: true, message: 'Database reset to default seed state', data: resetData });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // AI Assistant Chatbot (Recruiter / Visitor Q&A)
  app.post('/api/ai-chat', async (req: Request, res: Response) => {
    try {
      const { message, history } = req.body;
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ success: false, error: 'Message prompt is required' });
      }

      const profile = db.getProfile();
      const projects = db.getProjects();
      const skills = db.getSkills();
      const experience = db.getExperience();

      const contextPrompt = `You are the AI Portfolio Assistant representing ${profile.name}, a ${profile.headline}.
Your role is to answer questions from recruiters, engineering managers, potential clients, and fellow developers professionally, concisely, and warmly.

Key Facts about ${profile.name}:
- Location: ${profile.location}
- Bio: ${profile.bio.join(' ')}
- Availability: ${profile.availableForHire ? 'Currently AVAILABLE for full-time roles, contracts, and consulting.' : 'Currently engaged.'} (${profile.availabilityNote})
- Email: ${profile.email}
- Key Skills: ${skills.map(s => `${s.name} (${s.category}, ${s.proficiency}% proficiency)`).join(', ')}
- Featured Projects:
${projects.map(p => `• ${p.title} (${p.category}): ${p.tagline}. Tech: ${p.tags.join(', ')}. Highlights: ${p.keyHighlights.join(' | ')}`).join('\n')}
- Work History:
${experience.map(e => `• ${e.role} at ${e.company} (${e.period}, ${e.type}): ${e.description.join(' ')}`).join('\n')}

Guidelines:
- Speak in first-person ("I" / "my experience") or as an AI delegate ("Nikeshwanth has...").
- Keep answers punchy, articulate, and technical where appropriate (mention specific libraries, databases, patterns).
- If asked about hiring or contacting, provide the email (${profile.email}) and invite them to leave a message in the Contact form.
- Be honest about competencies without making up false facts.`;

      let aiReply = '';

      if (process.env.GEMINI_API_KEY) {
        try {
          const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
              {
                role: 'user',
                parts: [
                  { text: `${contextPrompt}\n\nUser Question: ${message}` }
                ]
              }
            ],
            config: {
              temperature: 0.7,
              maxOutputTokens: 500
            }
          });
          aiReply = response.text || '';
        } catch (geminiErr: any) {
          console.warn('Gemini API call failed, falling back to smart responder:', geminiErr.message);
        }
      }

      if (!aiReply) {
        // Smart context-aware fallback response generator
        const q = message.toLowerCase();
        if (q.includes('skill') || q.includes('stack') || q.includes('technology') || q.includes('tech')) {
          const topSkills = skills.filter(s => s.featured).map(s => s.name).join(', ');
          aiReply = `My core tech stack spans both modern frontend and robust backend infrastructure. In the frontend, I specialize in ${topSkills}. On the backend and database layer, I frequently build with Node.js, Express, PostgreSQL, MongoDB, Redis, and Docker. I also have hands-on experience integrating AI models and deploying to cloud environments like Cloud Run and AWS.`;
        } else if (q.includes('project') || q.includes('work') || q.includes('portfolio') || q.includes('built')) {
          const topProject = projects[0];
          aiReply = `I've built several end-to-end full-stack systems! A key highlight is **${topProject.title}**, which is ${topProject.tagline.toLowerCase()}. It utilizes ${topProject.tags.join(', ')}. Another flagship project is **${projects[1]?.title}**, a visual multimodal workflow pipeline. You can explore full architectural breakdowns and live links in the Projects section above!`;
        } else if (q.includes('hire') || q.includes('available') || q.includes('contact') || q.includes('job') || q.includes('opportunity') || q.includes('email') || q.includes('rate')) {
          aiReply = `Yes! I am currently **open to full-time software engineering roles and high-impact contract opportunities**. You can reach me directly at **${profile.email}** or submit a message using the Contact form below. I typically respond within 24 hours!`;
        } else if (q.includes('experience') || q.includes('background') || q.includes('company') || q.includes('nexus')) {
          const latestExp = experience[0];
          aiReply = `I have ${profile.yearsOfExperience}+ years of production software engineering experience. Most recently, I've been working as a ${latestExp.role} at ${latestExp.company}, where I lead architectural initiatives for high-traffic microservices, optimize database queries, and integrate AI-assisted automation.`;
        } else if (q.includes('database') || q.includes('sql') || q.includes('postgres') || q.includes('mongo')) {
          aiReply = `I have extensive database design experience across both SQL (PostgreSQL, MySQL) and NoSQL (MongoDB, Redis). I specialize in schema design, composite index optimization, zero-downtime migrations, and caching layers to guarantee high query throughput and low latency.`;
        } else {
          aiReply = `Thanks for asking! I'm a Full-Stack Engineer focused on building scalable, resilient web applications with React, Node.js, Express, PostgreSQL, and modern Cloud infrastructure. Feel free to ask about my projects, skills, past experience, or hiring availability!`;
        }
      }

      res.json({ success: true, reply: aiReply });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Vite middleware for development vs Static file serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Full-Stack Portfolio Server running on http://localhost:${PORT}`);
  });
}

startServer();
