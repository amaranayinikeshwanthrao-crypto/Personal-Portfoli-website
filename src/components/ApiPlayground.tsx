import React, { useState } from 'react';
import { 
  Database, 
  Play, 
  CheckCircle, 
  Copy, 
  Clock, 
  Server, 
  Terminal, 
  Code2, 
  RefreshCw,
  Layers
} from 'lucide-react';

interface ApiPlaygroundProps {
  darkMode: boolean;
}

interface EndpointDef {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  sampleBody?: string;
  category: string;
}

export const ApiPlayground: React.FC<ApiPlaygroundProps> = ({ darkMode }) => {
  const endpoints: EndpointDef[] = [
    {
      id: 'get-projects',
      method: 'GET',
      path: '/api/projects?category=fullstack',
      description: 'Fetch projects filtered by category from database',
      category: 'Projects'
    },
    {
      id: 'get-skills',
      method: 'GET',
      path: '/api/skills',
      description: 'Retrieve technical skills and proficiencies',
      category: 'Skills'
    },
    {
      id: 'get-profile',
      method: 'GET',
      path: '/api/profile',
      description: 'Get developer profile and contact details',
      category: 'Profile'
    },
    {
      id: 'get-stats',
      method: 'GET',
      path: '/api/stats',
      description: 'Fetch real-time site stats, likes, and page views',
      category: 'Analytics'
    },
    {
      id: 'post-message',
      method: 'POST',
      path: '/api/messages',
      description: 'Submit a new contact inquiry to database',
      sampleBody: JSON.stringify({
        name: 'Technical Recruiter',
        email: 'recruiter@techventures.io',
        subject: 'Full-Stack Engineering Opportunity',
        message: 'Hello Nikeshwanth! Loved testing your API. Are you open for a quick chat?'
      }, null, 2),
      category: 'Contact'
    },
    {
      id: 'get-health',
      method: 'GET',
      path: '/api/health',
      description: 'Check backend server health and uptime',
      category: 'System'
    }
  ];

  const [selectedEndpoint, setSelectedEndpoint] = useState<EndpointDef>(endpoints[0]);
  const [requestBody, setRequestBody] = useState<string>(endpoints[0].sampleBody || '');
  const [responseOutput, setResponseOutput] = useState<string>('Click "Execute Request" to test live Express backend.');
  const [statusCode, setStatusCode] = useState<number | null>(null);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleSelectEndpoint = (ep: EndpointDef) => {
    setSelectedEndpoint(ep);
    setRequestBody(ep.sampleBody || '');
    setStatusCode(null);
    setLatencyMs(null);
    setResponseOutput('Ready to send request to ' + ep.path);
  };

  const handleExecute = async () => {
    setIsLoading(true);
    const startTime = performance.now();
    try {
      const options: RequestInit = {
        method: selectedEndpoint.method,
        headers: { 'Content-Type': 'application/json' }
      };

      if (selectedEndpoint.method === 'POST' || selectedEndpoint.method === 'PUT') {
        options.body = requestBody;
      }

      const res = await fetch(selectedEndpoint.path, options);
      const endTime = performance.now();
      setLatencyMs(Math.round(endTime - startTime));
      setStatusCode(res.status);

      const json = await res.json();
      setResponseOutput(JSON.stringify(json, null, 2));
    } catch (err: any) {
      const endTime = performance.now();
      setLatencyMs(Math.round(endTime - startTime));
      setStatusCode(500);
      setResponseOutput(JSON.stringify({ error: err.message || 'Request failed' }, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(responseOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="api-explorer"
      className={`py-24 border-t ${
        darkMode ? 'bg-slate-950/70 border-slate-850' : 'bg-slate-50/70 border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border border-blue-500/30 bg-blue-500/10 text-blue-400">
            <Database className="w-3.5 h-3.5" />
            <span>LIVE FULL-STACK BACKEND</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Interactive REST API Explorer
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Test the live Node.js Express backend and persistent database directly from your browser. Inspect response payloads, JSON schemas, and execution latency.
          </p>
        </div>

        {/* API Playground Card */}
        <div className={`rounded-2xl border overflow-hidden shadow-2xl ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          {/* Top Toolbar */}
          <div className={`p-4 border-b flex flex-wrap items-center justify-between gap-4 ${
            darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex items-center gap-2 font-mono text-xs">
                <Server className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-slate-300">Express REST Gateway</span>
                <span className="text-slate-500">•</span>
                <span className="text-indigo-400 font-semibold">Port 3000</span>
              </div>
            </div>

            {/* Quick Status Badges */}
            <div className="flex items-center gap-3 text-xs font-mono">
              {statusCode !== null && (
                <span className={`px-2.5 py-0.5 rounded-md font-bold flex items-center gap-1 ${
                  statusCode >= 200 && statusCode < 300
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}>
                  <CheckCircle className="w-3 h-3" />
                  Status: {statusCode}
                </span>
              )}
              {latencyMs !== null && (
                <span className="px-2.5 py-0.5 rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {latencyMs} ms
                </span>
              )}
            </div>
          </div>

          {/* Playground Body Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-800/60">
            {/* Endpoints Selector (4 cols) */}
            <div className={`lg:col-span-4 p-4 sm:p-6 space-y-2 ${darkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>Available API Endpoints</span>
              </h3>

              <div className="space-y-1.5">
                {endpoints.map(ep => {
                  const isSelected = selectedEndpoint.id === ep.id;
                  const methodColor = ep.method === 'GET' 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                    : ep.method === 'POST' 
                    ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30' 
                    : 'bg-amber-500/10 text-amber-400 border-amber-500/30';

                  return (
                    <button
                      key={ep.id}
                      onClick={() => handleSelectEndpoint(ep)}
                      id={`btn-api-endpoint-${ep.id}`}
                      className={`w-full p-3 rounded-xl border text-left transition-all flex flex-col gap-1 ${
                        isSelected
                          ? darkMode
                            ? 'bg-slate-800 border-indigo-500 shadow-md'
                            : 'bg-white border-indigo-500 shadow-sm'
                          : darkMode
                          ? 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${methodColor}`}>
                            {ep.method}
                          </span>
                          <span className="font-mono text-xs font-semibold truncate text-slate-200">
                            {ep.path}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        {ep.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Request & Response Panel (8 cols) */}
            <div className="lg:col-span-8 p-4 sm:p-6 flex flex-col justify-between space-y-4">
              {/* Request URL bar */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border ${
                    selectedEndpoint.method === 'GET' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30'
                  }`}>
                    {selectedEndpoint.method}
                  </span>
                  <div className={`flex-1 px-3 py-1.5 rounded-lg font-mono text-xs border ${
                    darkMode ? 'bg-slate-950 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-900'
                  }`}>
                    {selectedEndpoint.path}
                  </div>
                  <button
                    onClick={handleExecute}
                    disabled={isLoading}
                    id="btn-execute-api"
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-md disabled:opacity-50"
                  >
                    {isLoading ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-white" />
                    )}
                    <span>{isLoading ? 'Executing...' : 'Execute Request'}</span>
                  </button>
                </div>

                {/* Request payload editor (for POST/PUT) */}
                {selectedEndpoint.sampleBody && (
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">
                      Request Body (JSON payload):
                    </label>
                    <textarea
                      rows={4}
                      value={requestBody}
                      onChange={e => setRequestBody(e.target.value)}
                      className={`w-full p-3 rounded-xl font-mono text-xs border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                        darkMode ? 'bg-slate-950 border-slate-800 text-cyan-300' : 'bg-slate-50 border-slate-300 text-indigo-950'
                      }`}
                    />
                  </div>
                )}
              </div>

              {/* Response Viewer */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                    <Code2 className="w-4 h-4 text-cyan-400" />
                    <span>Response Payload (JSON)</span>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copied ? 'Copied to clipboard!' : 'Copy JSON'}</span>
                  </button>
                </div>

                <div className={`p-4 rounded-xl border font-mono text-xs overflow-x-auto max-h-72 leading-relaxed ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-emerald-300' : 'bg-slate-900 border-slate-800 text-emerald-400'
                }`}>
                  <pre>{responseOutput}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
