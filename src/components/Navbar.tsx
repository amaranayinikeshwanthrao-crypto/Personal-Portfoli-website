import React, { useState, useEffect } from 'react';
import { 
  Code2, 
  Terminal as TerminalIcon, 
  Database, 
  Send, 
  Briefcase, 
  Wrench, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  ShieldCheck, 
  Bot,
  Activity
} from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  onOpenAdmin: () => void;
  onOpenTerminal: () => void;
  onOpenAi: () => void;
  backendHealthy: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenAdmin,
  onOpenTerminal,
  onOpenAi,
  backendHealthy
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['about', 'projects', 'skills', 'experience', 'api-explorer', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
      if (window.scrollY < 200) {
        setActiveSection('hero');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', href: '#about', id: 'about', icon: Briefcase },
    { label: 'Projects', href: '#projects', id: 'projects', icon: Code2 },
    { label: 'Skills', href: '#skills', id: 'skills', icon: Wrench },
    { label: 'Experience', href: '#experience', id: 'experience', icon: Activity },
    { label: 'REST API', href: '#api-explorer', id: 'api-explorer', icon: Database },
    { label: 'Contact', href: '#contact', id: 'contact', icon: Send }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? darkMode
            ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800 shadow-lg shadow-black/20'
            : 'bg-white/85 backdrop-blur-md border-b border-slate-200 shadow-md shadow-slate-200/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
            id="nav-logo"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-blue-600 to-cyan-400 p-0.5 shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-300 font-bold text-lg font-mono">
                  &lt;NR/&gt;
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className={`font-bold tracking-tight text-base sm:text-lg ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                Nikeshwanth Rao
              </span>
              <div className="flex items-center gap-1.5 text-xs text-indigo-500 font-medium">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Full-Stack Engineer</span>
              </div>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map(item => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  id={`nav-link-${item.id}`}
                  className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
                    isActive
                      ? darkMode
                        ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/30'
                        : 'bg-indigo-50 text-indigo-600 border border-indigo-200'
                      : darkMode
                      ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <item.icon className="w-3.5 h-3.5 opacity-70" />
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons: Terminal, AI, Admin, Theme Toggle */}
          <div className="hidden sm:flex items-center gap-2">
            {/* Terminal Trigger */}
            <button
              onClick={onOpenTerminal}
              id="btn-open-terminal-nav"
              title="Open Developer Terminal (CLI)"
              className={`p-2 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
                darkMode
                  ? 'bg-slate-900 border border-slate-700 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/50'
                  : 'bg-slate-100 border border-slate-300 text-slate-700 hover:text-emerald-600 hover:border-emerald-400'
              }`}
            >
              <TerminalIcon className="w-4 h-4 text-emerald-500" />
              <span className="hidden lg:inline">Terminal</span>
            </button>

            {/* AI Assistant Trigger */}
            <button
              onClick={onOpenAi}
              id="btn-open-ai-nav"
              title="Chat with AI Recruiter Assistant"
              className="p-2 rounded-lg text-xs font-medium flex items-center gap-1.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-sm shadow-indigo-500/25 hover:opacity-95 hover:shadow-indigo-500/40 transition-all"
            >
              <Bot className="w-4 h-4 animate-spin-slow" />
              <span className="hidden lg:inline">AI Assistant</span>
            </button>

            {/* Admin CMS Trigger */}
            <button
              onClick={onOpenAdmin}
              id="btn-open-admin-nav"
              title="Open CMS / Admin Dashboard"
              className={`p-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                darkMode
                  ? 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-cyan-500" />
              <span className="hidden xl:inline">CMS</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setDarkMode(prev => !prev)}
              id="btn-theme-toggle"
              aria-label="Toggle Theme"
              className={`p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'bg-slate-900 text-amber-400 hover:bg-slate-800 border border-slate-800'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              onClick={() => setDarkMode(prev => !prev)}
              className={`p-2 rounded-lg ${darkMode ? 'text-amber-400 bg-slate-900' : 'text-slate-700 bg-slate-100'}`}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="btn-mobile-menu"
              className={`p-2 rounded-lg ${
                darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-menu"
          className={`sm:hidden px-4 pt-2 pb-6 border-b transition-all ${
            darkMode ? 'bg-slate-950/98 border-slate-800' : 'bg-white/98 border-slate-200'
          }`}
        >
          <div className="space-y-1 pb-3">
            {navItems.map(item => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeSection === item.id
                    ? darkMode
                      ? 'bg-indigo-500/20 text-indigo-400'
                      : 'bg-indigo-50 text-indigo-600'
                    : darkMode
                    ? 'text-slate-300 hover:bg-slate-900'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <item.icon className="w-4 h-4 opacity-70" />
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800/50 grid grid-cols-3 gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className={`p-2.5 rounded-lg text-xs font-mono flex flex-col items-center gap-1 justify-center ${
                darkMode ? 'bg-slate-900 text-emerald-400 border border-slate-800' : 'bg-slate-100 text-emerald-700 border border-slate-200'
              }`}
            >
              <TerminalIcon className="w-4 h-4" />
              <span>Terminal</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAi();
              }}
              className="p-2.5 rounded-lg text-xs font-medium flex flex-col items-center gap-1 justify-center bg-indigo-600 text-white"
            >
              <Bot className="w-4 h-4" />
              <span>AI Chat</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className={`p-2.5 rounded-lg text-xs font-medium flex flex-col items-center gap-1 justify-center ${
                darkMode ? 'bg-slate-900 text-cyan-400 border border-slate-800' : 'bg-slate-100 text-cyan-700 border border-slate-200'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>CMS Admin</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
