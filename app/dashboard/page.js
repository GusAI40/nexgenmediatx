'use client';

import { useState, useEffect } from 'react';
import {
  DollarSign,
  Briefcase,
  Users,
  Send,
  TrendingUp,
  Star,
  Plus,
  FileText,
  UserPlus,
  ChevronRight,
  Lock,
  Eye,
  EyeOff,
} from 'lucide-react';

// ─── Auth Gate ───────────────────────────────────────────────────────────────
function AuthGate({ onAuth }) {
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Client-side password check against env or hardcoded fallback
    const dashPw = process.env.NEXT_PUBLIC_DASHBOARD_PASSWORD || 'nexgen2026';
    if (password === dashPw) {
      sessionStorage.setItem('nx_dash_auth', '1');
      onAuth();
    } else {
      setError('Incorrect password. Try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center">
            <Lock size={24} className="text-[#F5A623]" />
          </div>
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#F5F5F0] text-center mb-2">
          Command Center
        </h1>
        <p className="text-sm text-[#8A8A8A] text-center mb-8">NexGen Media TX — Internal Dashboard</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter dashboard password"
              className="w-full px-4 py-3 pr-12 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-sm text-[#F5F5F0] placeholder-[#4A4A4A] focus:outline-none focus:border-[#F5A623] transition-colors"
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A8A8A] hover:text-[#F5F5F0]"
            >
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 bg-[#F5A623] text-black font-bold rounded-xl hover:bg-[#E09420] transition-colors"
          >
            Enter Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── KPI Card ────────────────────────────────────────────────────────────────
function KPICard({ icon: Icon, label, value, sub, color = '#F5A623' }) {
  return (
    <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-5 hover:border-[#F5A623]/30 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: `${color}20` }}
        >
          <Icon size={18} style={{ color }} />
        </div>
      </div>
      <div className="text-2xl font-bold text-[#F5F5F0] mb-1">{value}</div>
      <div className="text-xs font-medium text-[#8A8A8A] mb-0.5">{label}</div>
      {sub && <div className="text-xs text-[#4A4A4A]">{sub}</div>}
    </div>
  );
}

// ─── Kanban Board ────────────────────────────────────────────────────────────
const PIPELINE_STAGES = ['Lead', 'Discovery', 'Proposal', 'In Production', 'Delivered'];
const STAGE_COLORS = {
  Lead: '#8A8A8A',
  Discovery: '#F5A623',
  Proposal: '#3B82F6',
  'In Production': '#10B981',
  Delivered: '#6366F1',
};

function PipelineBoard({ leads, onMove, onDelete }) {
  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-4 min-w-max">
        {PIPELINE_STAGES.map((stage) => {
          const stageLeads = leads.filter((l) => l.stage === stage);
          return (
            <div key={stage} className="w-56 flex-shrink-0">
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: STAGE_COLORS[stage] }}
                />
                <span className="text-xs font-semibold text-[#F5F5F0]">{stage}</span>
                <span className="ml-auto text-xs text-[#8A8A8A] bg-[#2A2A2A] px-1.5 py-0.5 rounded-full">
                  {stageLeads.length}
                </span>
              </div>
              <div className="space-y-2 min-h-[80px]">
                {stageLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-3 hover:border-[#F5A623]/30 transition-colors"
                  >
                    <p className="text-sm font-medium text-[#F5F5F0] mb-1">{lead.name}</p>
                    {lead.service && (
                      <p className="text-xs text-[#8A8A8A] mb-2">{lead.service}</p>
                    )}
                    {lead.value && (
                      <p className="text-xs text-[#F5A623] font-medium mb-2">{lead.value}</p>
                    )}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {PIPELINE_STAGES.filter((s) => s !== stage).map((s) => (
                        <button
                          key={s}
                          onClick={() => onMove(lead.id, s)}
                          className="text-[10px] text-[#8A8A8A] hover:text-[#F5A623] transition-colors"
                        >
                          → {s}
                        </button>
                      ))}
                      <button
                        onClick={() => onDelete(lead.id)}
                        className="text-[10px] text-red-400 hover:text-red-300 ml-auto"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main Dashboard ──────────────────────────────────────────────────────────
function Dashboard() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const [leads, setLeads] = useState(() => {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(localStorage.getItem('nx_leads') || '[]');
    } catch {
      return [];
    }
  });

  const [notes, setNotes] = useState(() => {
    if (typeof window === 'undefined') return '';
    return localStorage.getItem('nx_notes') || '';
  });

  const [activity, setActivity] = useState(() => {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(localStorage.getItem('nx_activity') || '[]');
    } catch {
      return [];
    }
  });

  const [showNewLead, setShowNewLead] = useState(false);
  const [newLead, setNewLead] = useState({ name: '', service: '', value: '', stage: 'Lead' });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('nx_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('nx_notes', notes);
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('nx_activity', JSON.stringify(activity));
  }, [activity]);

  const addActivity = (msg) => {
    const entry = {
      id: Date.now(),
      msg,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };
    setActivity((prev) => [entry, ...prev].slice(0, 20));
  };

  const addLead = () => {
    if (!newLead.name.trim()) return;
    const lead = { ...newLead, id: Date.now() };
    setLeads((prev) => [...prev, lead]);
    addActivity(`New lead added: ${lead.name}`);
    setNewLead({ name: '', service: '', value: '', stage: 'Lead' });
    setShowNewLead(false);
  };

  const moveLead = (id, stage) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, stage } : l))
    );
    const lead = leads.find((l) => l.id === id);
    addActivity(`Moved ${lead?.name || 'lead'} to ${stage}`);
  };

  const deleteLead = (id) => {
    const lead = leads.find((l) => l.id === id);
    setLeads((prev) => prev.filter((l) => l.id !== id));
    addActivity(`Removed lead: ${lead?.name || 'Unknown'}`);
  };

  // KPI calculations
  const activeProjects = leads.filter((l) => l.stage === 'In Production').length;
  const leadsThisWeek = leads.filter((l) => {
    const created = l.id; // using id as timestamp
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return created > weekAgo;
  }).length;
  const proposalsSent = leads.filter((l) => ['Proposal', 'In Production', 'Delivered'].includes(l.stage)).length;

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F0]">
      {/* Header */}
      <div className="border-b border-[#2A2A2A] bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-xl font-bold text-[#F5F5F0]">
              NexGen Media — Command Center
            </h1>
            <p className="text-xs text-[#8A8A8A] mt-0.5">{today}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowNewLead(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#F5A623] text-black text-sm font-bold rounded-full hover:bg-[#E09420] transition-colors"
            >
              <Plus size={14} /> New Lead
            </button>
            <a
              href="/"
              className="text-xs text-[#8A8A8A] hover:text-[#F5A623] transition-colors flex items-center gap-1"
            >
              ← Back to Site
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <KPICard
            icon={DollarSign}
            label="Revenue This Month"
            value="$0"
            sub="Track manually below"
          />
          <KPICard
            icon={Briefcase}
            label="Active Projects"
            value={String(activeProjects)}
            sub="In Production stage"
          />
          <KPICard
            icon={UserPlus}
            label="Leads This Week"
            value={String(leadsThisWeek)}
            sub="7-day window"
          />
          <KPICard
            icon={Send}
            label="Proposals Sent"
            value={String(proposalsSent)}
            sub="Proposal + beyond"
          />
          <KPICard
            icon={TrendingUp}
            label="Avg Project Value"
            value="$0"
            sub="Add values to leads"
          />
          <KPICard
            icon={Star}
            label="Client Satisfaction"
            value="5.0 ★"
            sub="Google rating"
            color="#F5A623"
          />
        </div>

        {/* New Lead Modal */}
        {showNewLead && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6">
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 w-full max-w-sm">
              <h3 className="font-serif text-xl font-bold text-[#F5F5F0] mb-4">Add New Lead</h3>
              <div className="space-y-3">
                <input
                  placeholder="Client / Company Name *"
                  value={newLead.name}
                  onChange={(e) => setNewLead((p) => ({ ...p, name: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-[#2A2A2A] border border-[#3A3A3A] rounded-xl text-sm text-[#F5F5F0] placeholder-[#4A4A4A] focus:outline-none focus:border-[#F5A623] transition-colors"
                />
                <input
                  placeholder="Service (e.g. Brand Video)"
                  value={newLead.service}
                  onChange={(e) => setNewLead((p) => ({ ...p, service: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-[#2A2A2A] border border-[#3A3A3A] rounded-xl text-sm text-[#F5F5F0] placeholder-[#4A4A4A] focus:outline-none focus:border-[#F5A623] transition-colors"
                />
                <input
                  placeholder="Value (e.g. $2,500)"
                  value={newLead.value}
                  onChange={(e) => setNewLead((p) => ({ ...p, value: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-[#2A2A2A] border border-[#3A3A3A] rounded-xl text-sm text-[#F5F5F0] placeholder-[#4A4A4A] focus:outline-none focus:border-[#F5A623] transition-colors"
                />
                <select
                  value={newLead.stage}
                  onChange={(e) => setNewLead((p) => ({ ...p, stage: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-[#2A2A2A] border border-[#3A3A3A] rounded-xl text-sm text-[#F5F5F0] focus:outline-none focus:border-[#F5A623] transition-colors"
                >
                  {PIPELINE_STAGES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={addLead}
                  className="flex-1 py-2.5 bg-[#F5A623] text-black text-sm font-bold rounded-xl hover:bg-[#E09420] transition-colors"
                >
                  Add Lead
                </button>
                <button
                  onClick={() => setShowNewLead(false)}
                  className="flex-1 py-2.5 border border-[#2A2A2A] text-[#8A8A8A] text-sm rounded-xl hover:border-[#F5A623]/30 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Pipeline Tracker */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#F5F5F0]">Pipeline Tracker</h2>
            <span className="text-xs text-[#8A8A8A]">{leads.length} total leads</span>
          </div>
          <div className="bg-[#111111] border border-[#2A2A2A] rounded-2xl p-5">
            {leads.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-[#8A8A8A] text-sm mb-4">No leads yet. Add your first one.</p>
                <button
                  onClick={() => setShowNewLead(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F5A623] text-black text-sm font-bold rounded-full hover:bg-[#E09420] transition-colors"
                >
                  <Plus size={14} /> Add First Lead
                </button>
              </div>
            ) : (
              <PipelineBoard leads={leads} onMove={moveLead} onDelete={deleteLead} />
            )}
          </div>
        </div>

        {/* Activity + Notes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div>
            <h2 className="text-base font-bold text-[#F5F5F0] mb-4">Recent Activity</h2>
            <div className="bg-[#111111] border border-[#2A2A2A] rounded-2xl p-5 space-y-2 max-h-64 overflow-y-auto">
              {activity.length === 0 ? (
                <p className="text-sm text-[#8A8A8A]">No activity yet — start by adding a lead.</p>
              ) : (
                activity.map((a) => (
                  <div key={a.id} className="flex items-start gap-3 text-sm">
                    <span className="text-[#F5A623] mt-0.5 flex-shrink-0">
                      <ChevronRight size={12} />
                    </span>
                    <span className="text-[#F5F5F0] flex-1">{a.msg}</span>
                    <span className="text-[#4A4A4A] text-xs flex-shrink-0">{a.time}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Notes */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-base font-bold text-[#F5F5F0]">Team Notes</h2>
              <span className="text-xs text-[#8A8A8A]">Auto-saved</span>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Drop notes here — project updates, reminders, client context..."
              className="w-full h-48 px-4 py-3 bg-[#111111] border border-[#2A2A2A] rounded-2xl text-sm text-[#F5F5F0] placeholder-[#4A4A4A] focus:outline-none focus:border-[#F5A623] transition-colors resize-none"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-base font-bold text-[#F5F5F0] mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowNewLead(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-full text-sm text-[#F5F5F0] hover:border-[#F5A623]/40 hover:text-[#F5A623] transition-all"
            >
              <UserPlus size={14} /> New Lead
            </button>
            <a
              href="/contact"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-full text-sm text-[#F5F5F0] hover:border-[#F5A623]/40 hover:text-[#F5A623] transition-all"
            >
              <FileText size={14} /> View Contact Form
            </a>
            <a
              href="mailto:gussanchez@nexgenmediatx.com"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-full text-sm text-[#F5F5F0] hover:border-[#F5A623]/40 hover:text-[#F5A623] transition-all"
            >
              <Send size={14} /> Compose Email
            </a>
            <a
              href="https://www.instagram.com/nexgenmediatx/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-full text-sm text-[#F5F5F0] hover:border-[#F5A623]/40 hover:text-[#F5A623] transition-all"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page with Auth ───────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem('nx_dash_auth');
    if (stored === '1') setAuthed(true);
    setChecking(false);
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-[#F5A623] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!authed) {
    return <AuthGate onAuth={() => setAuthed(true)} />;
  }

  return <Dashboard />;
}
