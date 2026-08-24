import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal as TerminalIcon, 
  X, 
  Maximize2, 
  Minimize2, 
  CornerDownLeft, 
  Sparkles 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Profile, Project, Skill } from '../types';

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
  projects: Project[];
  skills: Skill[];
  darkMode: boolean;
  toggleDarkMode: () => void;
}

interface CommandHistoryItem {
  id: string;
  command: string;
  output: React.ReactNode;
  timestamp: string;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  isOpen,
  onClose,
  profile,
  projects,
  skills,
  darkMode,
  toggleDarkMode
}) => {
  const [inputVal, setInputVal] = useState<string>('');
  const [history, setHistory] = useState<CommandHistoryItem[]>([]);
  const [cmdHistoryIndex, setCmdHistoryIndex] = useState<number>(-1);
  const [pastCommands, setPastCommands] = useState<string[]>([]);
  const [isMaximized, setIsMaximized] = useState<boolean>(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && history.length === 0) {
      // Welcome banner
      setHistory([
        {
          id: 'welcome-msg',
          command: 'init',
          output: (
            <div className="space-y-1 text-slate-300">
              <div className="text-emerald-400 font-bold">
                🚀 Welcome to {profile.name}'s Interactive Portfolio Shell [v2.4.0]
              </div>
              <div className="text-slate-400">
                Connected to Node.js & Express API Gateway. Type <span className="text-amber-300 font-bold">help</span> to view available commands.
              </div>
            </div>
          ),
          timestamp: new Date().toLocaleTimeString()
        }
      ]);
    }
  }, [isOpen, history.length, profile.name]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, history]);

  if (!isOpen) return null;

  const handleCommand = async (cmdString: string) => {
    const rawCmd = cmdString.trim();
    if (!rawCmd) return;

    setPastCommands(prev => [...prev, rawCmd]);
    setCmdHistoryIndex(-1);

    const parts = rawCmd.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ');

    let outputNode: React.ReactNode = null;

    switch (mainCmd) {
      case 'help':
        outputNode = (
          <div className="space-y-1.5 text-slate-300 py-1">
            <div className="text-cyan-400 font-semibold mb-1">Available Terminal Commands:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs font-mono">
              <div><span className="text-emerald-400 font-bold">projects</span> : List all engineering builds</div>
              <div><span className="text-emerald-400 font-bold">skills</span> : Matrix of technical capabilities</div>
              <div><span className="text-emerald-400 font-bold">whoami</span> : Developer bio & background</div>
              <div><span className="text-emerald-400 font-bold">contact</span> : Email, socials & phone info</div>
              <div><span className="text-emerald-400 font-bold">cat resume.md</span> : View technical resume snippet</div>
              <div><span className="text-emerald-400 font-bold">sudo hire</span> : Instant hiring inquiry trigger 🎉</div>
              <div><span className="text-emerald-400 font-bold">curl &lt;endpoint&gt;</span> : Call live API (e.g. curl /api/stats)</div>
              <div><span className="text-emerald-400 font-bold">theme</span> : Switch dark/light visual theme</div>
              <div><span className="text-emerald-400 font-bold">clear</span> : Clear terminal screen history</div>
              <div><span className="text-emerald-400 font-bold">exit</span> : Close terminal window</div>
            </div>
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="space-y-2 py-1">
            <div className="text-cyan-400 font-semibold">Production Projects ({projects.length}):</div>
            <div className="space-y-2">
              {projects.map((p, idx) => (
                <div key={p.id} className="text-xs font-mono pl-2 border-l-2 border-indigo-500/40">
                  <div className="text-indigo-300 font-bold">
                    [{idx + 1}] {p.title} <span className="text-slate-400 font-normal">({p.category})</span>
                  </div>
                  <div className="text-slate-300">{p.tagline}</div>
                  <div className="text-amber-400 text-[11px]">Stack: {p.tags.join(', ')}</div>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="space-y-2 py-1">
            <div className="text-cyan-400 font-semibold">Technical Proficiencies:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              {skills.map(s => (
                <div key={s.id} className="flex items-center justify-between p-1.5 bg-slate-900/60 rounded border border-slate-800">
                  <span className="text-slate-200">{s.name}</span>
                  <span className="text-emerald-400 font-bold">{s.proficiency}%</span>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case 'whoami':
        outputNode = (
          <div className="space-y-1.5 py-1 text-xs font-mono text-slate-300">
            <div className="text-indigo-400 font-bold text-sm">{profile.name}</div>
            <div className="text-cyan-300">{profile.headline}</div>
            <div className="text-slate-400">{profile.location}</div>
            <div className="text-slate-300 pt-1 leading-relaxed">{profile.bio[0]}</div>
            <div className="text-emerald-400 pt-1 font-semibold">
              Status: {profile.availableForHire ? 'OPEN FOR HIRE' : 'ENGAGED'} ({profile.availabilityNote})
            </div>
          </div>
        );
        break;

      case 'contact':
        outputNode = (
          <div className="space-y-1 text-xs font-mono text-slate-300 py-1">
            <div className="text-cyan-400 font-semibold">Direct Communication Channels:</div>
            <div>📧 Email: <a href={`mailto:${profile.email}`} className="text-indigo-400 hover:underline">{profile.email}</a></div>
            <div>📱 Phone: <span className="text-slate-300">{profile.phone}</span></div>
            <div>🐙 GitHub: <a href={profile.github} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">{profile.github}</a></div>
            <div>💼 LinkedIn: <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">{profile.linkedin}</a></div>
          </div>
        );
        break;

      case 'cat':
        if (args.includes('resume')) {
          outputNode = (
            <div className="space-y-2 py-1 text-xs font-mono text-slate-300 bg-slate-950/80 p-3 rounded border border-slate-800">
              <div className="text-amber-300 font-bold"># {profile.name} - RESUME.md</div>
              <div className="text-indigo-400 font-semibold">## SUMMARY</div>
              <p className="text-slate-400">{profile.headline} with {profile.yearsOfExperience}+ years designing high-throughput Node.js microservices, PostgreSQL databases, and modern React interfaces.</p>
              <div className="text-indigo-400 font-semibold pt-1">## CORE STACK</div>
              <p className="text-slate-400">Node.js, Express, React, TypeScript, PostgreSQL, MongoDB, Redis, Docker, Cloud Run, AWS.</p>
              <div className="text-emerald-400 font-semibold pt-1">## AVAILABILITY</div>
              <p className="text-slate-400">Open to full-time engineering and architectural consulting roles. Contact: {profile.email}</p>
            </div>
          );
        } else {
          outputNode = <div className="text-rose-400">cat: file '{args}' not found. Try 'cat resume.md'</div>;
        }
        break;

      case 'sudo':
        if (args.includes('hire')) {
          try {
            confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
          } catch (e) {}
          outputNode = (
            <div className="space-y-2 py-1 text-xs font-mono">
              <div className="text-emerald-400 font-bold text-sm">
                🎉 [SUCCESS] You just unlocked Nikeshwanth's top-priority recruitment channel!
              </div>
              <div className="text-slate-300">
                Direct email: <span className="text-cyan-300 font-bold">{profile.email}</span>
              </div>
              <div className="text-indigo-400">
                Let's build something phenomenal together. Sending greeting packet...
              </div>
            </div>
          );
        } else {
          outputNode = <div className="text-rose-400">sudo: permission denied for command '{args}'</div>;
        }
        break;

      case 'curl':
        const targetUrl = args.trim() || '/api/stats';
        try {
          const res = await fetch(targetUrl);
          const json = await res.json();
          outputNode = (
            <div className="text-xs font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800">
              <pre>{JSON.stringify(json, null, 2)}</pre>
            </div>
          );
        } catch (err: any) {
          outputNode = <div className="text-rose-400">curl: failed to fetch {targetUrl} ({err.message})</div>;
        }
        break;

      case 'theme':
        toggleDarkMode();
        outputNode = <div className="text-cyan-400">Visual theme toggled!</div>;
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'exit':
        onClose();
        return;

      default:
        outputNode = (
          <div className="text-rose-400 text-xs font-mono">
            zsh: command not found: {mainCmd}. Type <span className="text-amber-300 font-bold">help</span> to view valid commands.
          </div>
        );
        break;
    }

    setHistory(prev => [
      ...prev,
      {
        id: `cmd-${Date.now()}`,
        command: rawCmd,
        output: outputNode,
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (pastCommands.length > 0) {
        const nextIdx = cmdHistoryIndex + 1;
        if (nextIdx < pastCommands.length) {
          setCmdHistoryIndex(nextIdx);
          setInputVal(pastCommands[pastCommands.length - 1 - nextIdx]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdHistoryIndex > 0) {
        const nextIdx = cmdHistoryIndex - 1;
        setCmdHistoryIndex(nextIdx);
        setInputVal(pastCommands[pastCommands.length - 1 - nextIdx]);
      } else if (cmdHistoryIndex === 0) {
        setCmdHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Terminal Window */}
      <div 
        className={`relative w-full rounded-2xl border shadow-2xl overflow-hidden z-10 flex flex-col transition-all duration-200 bg-slate-950 border-slate-800 text-slate-100 ${
          isMaximized ? 'max-w-6xl h-[90vh]' : 'max-w-3xl h-[600px]'
        }`}
      >
        {/* Title Bar */}
        <div className="p-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between select-none">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <button 
                onClick={onClose} 
                className="w-3 h-3 rounded-full bg-red-500 hover:opacity-80 transition-opacity" 
                aria-label="Close" 
              />
              <button 
                onClick={() => setIsMaximized(!isMaximized)} 
                className="w-3 h-3 rounded-full bg-amber-500 hover:opacity-80 transition-opacity" 
                aria-label="Maximize" 
              />
              <button 
                onClick={() => setHistory([])} 
                className="w-3 h-3 rounded-full bg-emerald-500 hover:opacity-80 transition-opacity" 
                aria-label="Clear" 
              />
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300">
              <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>guest@{profile.name.toLowerCase().replace(/\s+/g, '')}: ~/portfolio-cli</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="p-1 rounded text-slate-400 hover:text-white"
            >
              {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-slate-900/50 border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto text-[11px] font-mono text-slate-400">
          <span className="text-slate-500 shrink-0">Try:</span>
          {['help', 'projects', 'skills', 'cat resume.md', 'sudo hire', 'curl /api/stats', 'clear'].map(cmd => (
            <button
              key={cmd}
              onClick={() => handleCommand(cmd)}
              className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 shrink-0 border border-slate-700 transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output Canvas */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 font-mono text-xs text-left leading-relaxed">
          {history.map(item => (
            <div key={item.id} className="space-y-1.5">
              <div className="flex items-center gap-2 text-indigo-400">
                <span className="text-emerald-400">➜</span>
                <span className="text-cyan-400">portfolio</span>
                <span className="text-slate-500">git:(main)</span>
                <span className="text-slate-100 font-bold">$ {item.command}</span>
              </div>
              <div className="pl-4">
                {item.output}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Command Input Row */}
        <div className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2">
          <span className="text-emerald-400 font-mono text-sm font-bold pl-2">➜</span>
          <span className="text-cyan-400 font-mono text-xs">portfolio $</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g. 'help', 'projects', 'sudo hire')..."
            className="flex-1 bg-transparent border-none text-emerald-400 font-mono text-xs focus:outline-none placeholder-slate-600"
          />
          <button
            onClick={() => handleCommand(inputVal)}
            className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
