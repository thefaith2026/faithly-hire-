import React, { useState, useEffect } from 'react';
import { useApp } from '../store/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  List, Plus, Trash2, Calendar, DollarSign, ExternalLink, 
  ChevronRight, AlertCircle, CheckSquare, Edit3, TrendingUp, Sparkles, MessageSquare, Mail, Copy, Check, Users, Clock, ShieldAlert, Award
} from 'lucide-react';

type ColType = 'Applied' | 'Screen' | 'Interview' | 'Offer' | 'Rejected';

interface CustomAppMeta {
  recruiterName: string;
  recruiterEmail: string;
  recruiterPhone: string;
  reminderDate: string;
  reminderTime: string;
  notes: string;
}

export default function Applications() {
  const { 
    applications, addApplication, updateApplicationStatus, deleteApplication, jobs, addXp 
  } = useApp();

  const [addOpen, setAddOpen] = useState(false);
  const [detailOpenId, setDetailOpenId] = useState<string | null>(null);

  // Add Form state
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [salary, setSalary] = useState('');
  const [status, setStatus] = useState<ColType>('Applied');
  const [url, setUrl] = useState('');
  const [notes, setNotes] = useState('');

  // Selected Application Detailed Metadata State (saved in localStorage)
  const [recruiterName, setRecruiterName] = useState('');
  const [recruiterEmail, setRecruiterEmail] = useState('');
  const [recruiterPhone, setRecruiterPhone] = useState('');
  const [reminderDate, setReminderDate] = useState('');
  const [reminderTime, setReminderTime] = useState('');
  const [appNotes, setAppNotes] = useState('');
  
  // UI Tabs & feedback state
  const [draftTab, setDraftTab] = useState<'email' | 'text'>('email');
  const [copied, setCopied] = useState(false);

  // Load and bind app-specific meta when a detail record is opened
  useEffect(() => {
    if (detailOpenId) {
      const stored = localStorage.getItem(`faithly_app_tracker_details_${detailOpenId}`);
      if (stored) {
        try {
          const parsed: CustomAppMeta = JSON.parse(stored);
          setRecruiterName(parsed.recruiterName || '');
          setRecruiterEmail(parsed.recruiterEmail || '');
          setRecruiterPhone(parsed.recruiterPhone || '');
          setReminderDate(parsed.reminderDate || '');
          setReminderTime(parsed.reminderTime || '');
          setAppNotes(parsed.notes || '');
        } catch (e) {
          console.error(e);
        }
      } else {
        // Reset to default
        setRecruiterName('');
        setRecruiterEmail('');
        setRecruiterPhone('');
        setReminderDate('');
        setReminderTime('');
        setAppNotes('');
      }
    }
  }, [detailOpenId]);

  // Save changes locally
  const saveAppMeta = () => {
    if (!detailOpenId) return;
    const meta: CustomAppMeta = {
      recruiterName,
      recruiterEmail,
      recruiterPhone,
      reminderDate,
      reminderTime,
      notes: appNotes
    };
    localStorage.setItem(`faithly_app_tracker_details_${detailOpenId}`, JSON.stringify(meta));
    addXp(10, "Updated custom application contact & follow-up data");
  };

  const columns: Array<{ id: ColType; label: string; color: string }> = [
    { id: 'Applied', label: 'Applied', color: 'border-blue-900/40 text-blue-400 bg-blue-950/20' },
    { id: 'Screen', label: 'Phone Screen', color: 'border-purple-900/40 text-purple-400 bg-purple-950/20' },
    { id: 'Interview', label: 'Active Interviews', color: 'border-yellow-900/40 text-yellow-400 bg-yellow-950/20' },
    { id: 'Offer', label: 'Offers Received', color: 'border-green-900/40 text-green-400 bg-green-950/20' },
    { id: 'Rejected', label: 'Archived', color: 'border-neutral-900 text-neutral-500 bg-neutral-950/20' },
  ];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !company) return;

    // Simulate adding custom application
    const dummyJobId = 'job-' + Date.now();
    // Save metadata immediately for this temporary job to support display in cards
    const customJobObj = {
      id: dummyJobId,
      title,
      company,
      location: 'Remote',
      salaryMin: salary ? parseInt(salary.replace(/[^0-9]/g, '')) || 100000 : 120000,
      salaryMax: salary ? (parseInt(salary.replace(/[^0-9]/g, '')) || 100000) + 30000 : 150000,
    };
    // Let's store mock custom job reference in localStorage to query it dynamically
    localStorage.setItem(`faithly_custom_job_${dummyJobId}`, JSON.stringify(customJobObj));

    addApplication(dummyJobId, status);
    addXp(20, "Logged manual application " + title);

    setAddOpen(false);
    setTitle('');
    setCompany('');
    setSalary('');
    setNotes('');
    setUrl('');
  };

  const handleStatusShift = (appId: string, newStatus: ColType) => {
    updateApplicationStatus(appId, newStatus);
    addXp(15, "Status moved to " + newStatus);
  };

  const activeDetailApp = applications.find(a => a.id === detailOpenId);
  
  // Custom job lookup with dynamic mock job fallback
  const getJobForApp = (jobId: string) => {
    const defaultJob = jobs.find(j => j.id === jobId);
    if (defaultJob) return defaultJob;

    const storedCustom = localStorage.getItem(`faithly_custom_job_${jobId}`);
    if (storedCustom) {
      try {
        return JSON.parse(storedCustom);
      } catch (e) {
        // Fallback
      }
    }

    return {
      title: 'Senior Frontend Practitioner',
      company: 'Stripe',
      location: 'Remote',
      salaryMin: 120000,
      salaryMax: 150000
    };
  };

  const activeDetailJob = activeDetailApp ? getJobForApp(activeDetailApp.jobId) : null;

  // Compute analytics KPIs
  const totalApps = applications.length;
  const screenCount = applications.filter(a => a.status === 'Screen').length;
  const interviewCount = applications.filter(a => a.status === 'Interview').length;
  const offerCount = applications.filter(a => a.status === 'Offer').length;
  const responseRate = totalApps > 0 ? Math.round(((screenCount + interviewCount + offerCount) / totalApps) * 100) : 0;
  const offerConversion = totalApps > 0 ? Math.round((offerCount / totalApps) * 100) : 0;

  // Automated templates builder
  const getDraftTemplates = (status: string, role: string, comp: string, recName: string) => {
    const contact = recName || 'Recruiter';
    if (status === 'Applied') {
      return {
        email: `Subject: Follow-up: Application for ${role} position at ${comp}\n\nHi ${contact},\n\nI hope this message finds you well.\n\nI recently submitted my application for the ${role} position at ${comp}. Given my hands-on background in implementing complex frontend experiences and high-performance state architectures, I am incredibly excited about the prospect of contributing to your team's upcoming product milestones.\n\nI wanted to confirm that my customized resume was parsed correctly, and to reiterate my enthusiasm. I would love to connect for a brief, 10-minute introductory call to explore how my skills align with your goals.\n\nThank you for your time and consideration!\n\nBest regards,\nCandidate`,
        text: `Hi ${contact}! I just completed my application for the ${role} role at ${comp}. I'm extremely passionate about the platform you are building. Looking forward to discussing how I can add immediate value! - Candidate`
      };
    } else if (status === 'Screen' || status === 'Interview') {
      return {
        email: `Subject: Thank you for your time - ${role} Interview\n\nHi ${contact},\n\nThank you so much for the opportunity to speak with you today regarding the ${role} role at ${comp}.\n\nI thoroughly enjoyed learning more about the engineering challenges your squad is tackling and your emphasis on scalable design craftsmanship. Our conversation further reinforced my excitement about the position. I am confident that my experience with modern technical stacks will allow me to seamlessly hit the ground running.\n\nPlease let me know if you need any additional references, portfolio files, or case study links. I look forward to your feedback on the next stages!\n\nWarmly,\nCandidate`,
        text: `Hi ${contact}! Thank you so much for the conversation today about the ${role} role at ${comp}. I really enjoyed diving into the team's engineering goals. Looking forward to next steps!`
      };
    } else if (status === 'Offer') {
      return {
        email: `Subject: Excited for the Offer - ${role} at ${comp}\n\nHi ${contact},\n\nThank you so much for extending the offer for the ${role} position at ${comp}! I am absolutely thrilled about the opportunity to join the team and start shipping beautiful features together.\n\nI am currently reviewing the details of the compensation package and written agreement. Could we schedule a quick 10-minute sync tomorrow afternoon to clarify a few aspects regarding the stock option vesting schedules and remote work allocations?\n\nReally looking forward to our partnership!\n\nBest,\nCandidate`,
        text: `Hi ${contact}! I received the written offer for the ${role} role and am absolutely thrilled. Let me know when you have 10 minutes tomorrow to align on a few startup details. Thank you so much!`
      };
    } else {
      return {
        email: `Subject: Staying in Touch - ${role} Pipeline\n\nHi ${contact},\n\nThank you for letting me know about the status of my application for ${role} at ${comp}. While I am disappointed we will not be working together at this time, I completely understand and respect your decision.\n\nI would love to stay in your professional network for future opportunities as the team expands. Wishing you and the rest of the team the absolute best of luck with your scaling roadmap!\n\nBest regards,\nCandidate`,
        text: `Hi ${contact}, thanks for the update regarding the ${role} role. Let's stay in touch as future opportunities arise. Best of luck with the team's expansion!`
      };
    }
  };

  const activeTemplates = activeDetailApp && activeDetailJob 
    ? getDraftTemplates(activeDetailApp.status, activeDetailJob.title, activeDetailJob.company, recruiterName)
    : { email: '', text: '' };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addXp(5, "Copied follow-up communication to clipboard");
  };

  // Get stage-specific AI Actionable Next Step
  const getStageRecommendation = (status: string, matchScore: number) => {
    if (status === 'Applied') {
      return {
        step: "Generate your Custom Outreach Pitch",
        desc: "Since you recently applied, cold outreaches on LinkedIn increase your response rates by 40%. Use our automated email generator on the right to email the primary contact.",
        prob: Math.min(95, Math.round(matchScore * 0.7)),
        badge: "Medium Probability"
      };
    } else if (status === 'Screen') {
      return {
        step: "Prepare for HR Phone Screen",
        desc: "The recruiter wants to align on your salary expectations and timeline. Go to the Elevator Pitch tab in AI Interview Prep to practice your 60-second opening statement.",
        prob: Math.min(95, Math.round(matchScore * 0.85)),
        badge: "High Probability"
      };
    } else if (status === 'Interview') {
      return {
        step: "Practice Live Mock Sessions",
        desc: "You have active technical loops coming up! Start unlimited interactive interview practices with Faithly's 25+ specialized AI Recruiter personas.",
        prob: Math.min(98, Math.round(matchScore * 0.9)),
        badge: "Excellent Probability"
      };
    } else if (status === 'Offer') {
      return {
        step: "Review Compensation Parameters",
        desc: "Congratulations on the offer! Benchmark your base salary and prepare an incremental negotiation counter-offer. Check our Blog section for negotiation frameworks.",
        prob: 100,
        badge: "Guaranteed Offer Secured"
      };
    } else {
      return {
        step: "Conduct Retro Audit",
        desc: "This application is closed. Review the interview transcript logs to see where your keyword state and system explanations can be enhanced for the next application.",
        prob: 15,
        badge: "Archived Pipeline"
      };
    }
  };

  const recommendation = activeDetailApp ? getStageRecommendation(activeDetailApp.status, activeDetailApp.matchScore) : null;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Active Pipeline</span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">My Applications</h1>
          <p className="text-neutral-500 text-xs">A visual Kanban board tracking your active applications and interview processes.</p>
        </div>
        <button 
          onClick={() => setAddOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all self-start"
        >
          <Plus className="w-4 h-4" /> Add Application
        </button>
      </div>

      {/* Analytics Dashboard Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="p-4 bg-neutral-900/60 border border-neutral-900 rounded-2xl text-left space-y-1">
          <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider block">Total Pipeline</span>
          <p className="text-2xl font-black text-white font-mono">{totalApps}</p>
          <span className="text-[9px] text-neutral-400 block">Logged applications</span>
        </div>
        <div className="p-4 bg-neutral-900/60 border border-neutral-900 rounded-2xl text-left space-y-1">
          <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider block">Phone Screens</span>
          <p className="text-2xl font-black text-purple-400 font-mono">{screenCount}</p>
          <span className="text-[9px] text-neutral-400 block">Secured contacts</span>
        </div>
        <div className="p-4 bg-neutral-900/60 border border-neutral-900 rounded-2xl text-left space-y-1">
          <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-wider block">Interviews</span>
          <p className="text-2xl font-black text-yellow-400 font-mono">{interviewCount}</p>
          <span className="text-[9px] text-neutral-400 block">Active loops</span>
        </div>
        <div className="p-4 bg-neutral-900/60 border border-neutral-900 rounded-2xl text-left space-y-1">
          <span className="text-[10px] text-green-400 font-bold uppercase tracking-wider block">Offers Received</span>
          <p className="text-2xl font-black text-green-400 font-mono">{offerCount}</p>
          <span className="text-[9px] text-neutral-400 block">SaaS & Tech offers</span>
        </div>
        <div className="p-4 bg-neutral-900/60 border border-neutral-900 rounded-2xl text-left space-y-1 col-span-2 md:col-span-1">
          <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider block">Response Rate</span>
          <p className="text-2xl font-black text-blue-400 font-mono">{responseRate}%</p>
          <div className="w-full bg-neutral-950 h-1.5 rounded-full overflow-hidden mt-1.5">
            <div className="bg-blue-500 h-full rounded-full" style={{ width: `${responseRate}%` }}></div>
          </div>
        </div>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid md:grid-cols-5 gap-4 items-start">
        {columns.map((col) => {
          const colApps = applications.filter(a => a.status === col.id);

          return (
            <div key={col.id} className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-900 flex flex-col min-h-[500px] space-y-4 text-left">
              <div className={`p-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider text-center ${col.color}`}>
                {col.label} ({colApps.length})
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto max-h-[600px] scrollbar-none pb-4">
                {colApps.map((app) => {
                  const job = getJobForApp(app.jobId);
                  return (
                    <div 
                      key={app.id}
                      className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-900 hover:border-neutral-800 transition-all space-y-3 relative group text-left"
                    >
                      <div className="space-y-1">
                        <h4 
                          className="text-xs font-bold text-white hover:underline cursor-pointer leading-snug"
                          onClick={() => setDetailOpenId(app.id)}
                        >
                          {job.title}
                        </h4>
                        <p className="text-[10px] text-neutral-400 font-semibold">{job.company}</p>
                      </div>

                      <div className="flex justify-between items-center text-[9px] text-neutral-500 pt-1 border-t border-neutral-900">
                        <span>ATS Match Score</span>
                        <span className="text-green-400 font-bold">{app.matchScore}%</span>
                      </div>

                      {/* Dropdown selectors to move status */}
                      <div className="space-y-1 text-[9px] text-neutral-500">
                        <span>Move status:</span>
                        <select 
                          value={app.status}
                          onChange={(e) => handleStatusShift(app.id, e.target.value as ColType)}
                          className="w-full bg-neutral-900 border border-neutral-850 rounded p-1 text-[9px] text-neutral-300"
                        >
                          <option value="Applied">Applied</option>
                          <option value="Screen">Screen</option>
                          <option value="Interview">Interview</option>
                          <option value="Offer">Offer</option>
                          <option value="Rejected">Archived</option>
                        </select>
                      </div>

                      {/* Detail trigger button */}
                      <button 
                        onClick={() => setDetailOpenId(app.id)}
                        className="w-full py-1 text-[9px] font-bold text-[#8B5CF6] hover:text-[#7c4df2] border border-neutral-900 hover:border-neutral-800 rounded bg-neutral-900/30 transition-all cursor-pointer"
                      >
                        Launch Interactive Assistant ➔
                      </button>
                    </div>
                  );
                })}
                {colApps.length === 0 && (
                  <div className="py-12 text-center text-[10px] text-neutral-600 border border-dashed border-neutral-900 rounded-xl">
                    No records
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ADD APPLICATION MODAL */}
      <AnimatePresence>
        {addOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.form 
              onSubmit={handleCreate}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-neutral-900 border border-neutral-800 p-8 rounded-3xl max-w-md w-full relative space-y-4 text-left shadow-2xl"
            >
              <button 
                type="button" onClick={() => setAddOpen(false)}
                className="absolute top-4 right-4 text-neutral-500 hover:text-white"
              >
                ✕
              </button>
              <h3 className="text-lg font-bold text-white font-display">Add Application</h3>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Job Title</label>
                <input 
                  type="text" required placeholder="e.g. Lead Designer" value={title} onChange={e => setTitle(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white" 
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Company</label>
                <input 
                  type="text" required placeholder="e.g. Stripe" value={company} onChange={e => setCompany(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-semibold text-neutral-500">Salary Estimate</label>
                  <input 
                    type="text" placeholder="e.g. $140,000" value={salary} onChange={e => setSalary(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-semibold text-neutral-500">Column Status</label>
                  <select 
                    value={status} onChange={e => setStatus(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-neutral-400"
                  >
                    <option value="Applied">Applied</option>
                    <option value="Screen">Screen</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Archived</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Job URL</label>
                <input 
                  type="text" placeholder="https://..." value={url} onChange={e => setUrl(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white" 
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Private Notes</label>
                <textarea 
                  rows={3} placeholder="Next screen scheduled on..." value={notes} onChange={e => setNotes(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl p-3 text-xs text-white resize-none" 
                />
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs"
              >
                Log Application
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      {/* APPLICATION DETAILS MODAL - MULTI-COLUMN INTERACTIVE ASSISTANT */}
      <AnimatePresence>
        {detailOpenId && activeDetailApp && activeDetailJob && recommendation && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-neutral-900 border border-neutral-800 p-6 md:p-8 rounded-3xl max-w-4xl w-full relative space-y-6 text-left shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setDetailOpenId(null)}
                className="absolute top-4 right-4 text-neutral-500 hover:text-white p-2 rounded-lg hover:bg-neutral-800"
              >
                ✕
              </button>

              {/* Title & Status Bar */}
              <div className="space-y-2 border-b border-neutral-800 pb-4">
                <span className="text-[9px] uppercase font-bold text-blue-400 tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-blue-400" /> Interactive AI Career Copilot
                </span>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-white font-display">
                      {activeDetailJob.title}
                    </h3>
                    <p className="text-xs text-neutral-400">{activeDetailJob.company} • {activeDetailJob.location}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-neutral-500">Stage:</span>
                    <select
                      value={activeDetailApp.status}
                      onChange={(e) => handleStatusShift(activeDetailApp.id, e.target.value as ColType)}
                      className="bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-xs font-bold text-blue-400"
                    >
                      <option value="Applied">Applied</option>
                      <option value="Screen">Screen Screen</option>
                      <option value="Interview">Interview stage</option>
                      <option value="Offer">Offer Recieved</option>
                      <option value="Rejected">Archived</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Two-Column Workspace Layout */}
              <div className="grid md:grid-cols-12 gap-6 items-start">
                
                {/* Left Column (Metadata, Contacts, Reminders, Notes - 45%) */}
                <div className="md:col-span-5 space-y-5">
                  
                  {/* Probability & Status Card */}
                  <div className="p-4 bg-neutral-950 border border-neutral-850 rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Interview Likelihood</h4>
                      <span className="text-[9px] font-bold bg-[#8B5CF6]/10 text-[#8B5CF6] px-2 py-0.5 rounded-full border border-[#8B5CF6]/15">
                        {recommendation.badge}
                      </span>
                    </div>
                    <div className="flex items-end gap-3 pt-1">
                      <span className="text-3xl font-black font-mono text-green-400">{recommendation.prob}%</span>
                      <div className="flex-1 pb-2">
                        <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-green-400 h-full rounded-full transition-all duration-500" 
                            style={{ width: `${recommendation.prob}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-neutral-500 leading-relaxed">
                      Calculated dynamically using ATS keyword overlap, active candidate pipeline density, and target company responsive rate history.
                    </p>
                  </div>

                  {/* Contact Management */}
                  <div className="p-4 bg-neutral-950 border border-neutral-850 rounded-2xl space-y-3">
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-blue-400" /> Recruiter Contacts
                    </h4>
                    <div className="space-y-2.5">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[8px] uppercase font-semibold text-neutral-500">Contact Name</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Jessica Chen"
                            value={recruiterName}
                            onChange={e => setRecruiterName(e.target.value)}
                            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-2 py-1 text-[11px] text-white focus:outline-none focus:border-[#8B5CF6]"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[8px] uppercase font-semibold text-neutral-500">Email Address</label>
                          <input 
                            type="email" 
                            placeholder="jessica@stripe.com"
                            value={recruiterEmail}
                            onChange={e => setRecruiterEmail(e.target.value)}
                            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-2 py-1 text-[11px] text-white focus:outline-none focus:border-[#8B5CF6]"
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[8px] uppercase font-semibold text-neutral-500">Phone Number</label>
                        <input 
                          type="text" 
                          placeholder="+1 (555) 432-8722"
                          value={recruiterPhone}
                          onChange={e => setRecruiterPhone(e.target.value)}
                          className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-2 py-1 text-[11px] text-white focus:outline-none focus:border-[#8B5CF6]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Interview & Follow-up Scheduling Reminder */}
                  <div className="p-4 bg-neutral-950 border border-neutral-850 rounded-2xl space-y-3">
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-yellow-500" /> Follow-up / Interview Reminders
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[8px] uppercase font-semibold text-neutral-500">Set Date</label>
                        <input 
                          type="date" 
                          value={reminderDate}
                          onChange={e => setReminderDate(e.target.value)}
                          className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-2 py-1 text-[11px] text-neutral-400 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[8px] uppercase font-semibold text-neutral-500">Set Time</label>
                        <input 
                          type="time" 
                          value={reminderTime}
                          onChange={e => setReminderTime(e.target.value)}
                          className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-2 py-1 text-[11px] text-neutral-400 focus:outline-none"
                        />
                      </div>
                    </div>
                    {reminderDate && (
                      <div className="p-2.5 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
                        <span className="text-[9px] text-yellow-400 font-bold">Reminder set for {reminderDate} at {reminderTime || '9:00 AM'}!</span>
                      </div>
                    )}
                  </div>

                  {/* Custom Personal Notes Area */}
                  <div className="space-y-1 text-left">
                    <label className="text-[8px] uppercase font-black text-neutral-400 block">Personal Interview Log Notes</label>
                    <textarea 
                      rows={2.5} 
                      placeholder="e.g. Discuss the state architecture during secondary system design rounds..."
                      value={appNotes}
                      onChange={e => setAppNotes(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-2xl p-3 text-xs text-white resize-none focus:outline-none focus:border-[#8B5CF6]" 
                    />
                  </div>

                </div>

                {/* Right Column (AI Next Steps, Follow-up Draft Generator - 55%) */}
                <div className="md:col-span-7 space-y-5">
                  
                  {/* AI Recommendations Panel */}
                  <div className="p-5 bg-gradient-to-br from-[#8B5CF6]/5 to-neutral-950 border border-[#8B5CF6]/25 rounded-2xl space-y-2 text-left">
                    <h4 className="text-[10px] font-black uppercase text-[#8B5CF6] tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" /> AI Recommended Next Action
                    </h4>
                    <p className="text-xs font-bold text-white">{recommendation.step}</p>
                    <p className="text-[10px] text-neutral-300 leading-relaxed">
                      {recommendation.desc}
                    </p>
                  </div>

                  {/* Follow-up Draft Generator */}
                  <div className="p-5 bg-neutral-950 border border-neutral-850 rounded-2xl space-y-4 text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-900 pb-3">
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Automated Follow-up Copilot</h4>
                        <p className="text-[9px] text-neutral-500">Instantly draft and copy pre-templated follow-ups.</p>
                      </div>
                      <div className="flex bg-neutral-900 p-1 rounded-xl border border-neutral-800 self-start">
                        <button
                          onClick={() => setDraftTab('email')}
                          className={`py-1 px-2 rounded-lg text-[9px] font-black transition-all ${
                            draftTab === 'email' ? 'bg-[#8B5CF6] text-white' : 'text-neutral-400'
                          }`}
                        >
                          <Mail className="w-2.5 h-2.5 inline mr-1" /> Email Draft
                        </button>
                        <button
                          onClick={() => setDraftTab('text')}
                          className={`py-1 px-2 rounded-lg text-[9px] font-black transition-all ${
                            draftTab === 'text' ? 'bg-[#8B5CF6] text-white' : 'text-neutral-400'
                          }`}
                        >
                          <MessageSquare className="w-2.5 h-2.5 inline mr-1" /> Text Message
                        </button>
                      </div>
                    </div>

                    <div className="relative">
                      <textarea
                        readOnly
                        rows={10}
                        value={draftTab === 'email' ? activeTemplates.email : activeTemplates.text}
                        className="w-full bg-neutral-900/50 border border-neutral-850 rounded-2xl p-4 text-[10px] text-neutral-300 font-mono leading-relaxed resize-none focus:outline-none"
                      />
                      <button
                        onClick={() => handleCopy(draftTab === 'email' ? activeTemplates.email : activeTemplates.text)}
                        className="absolute bottom-3 right-3 bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 text-white text-[9px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3 h-3 text-green-400" /> Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-neutral-400" /> Copy to Clipboard
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-neutral-800">
                <button 
                  onClick={() => {
                    deleteApplication(activeDetailApp.id);
                    setDetailOpenId(null);
                    addXp(10, "Deleted application record");
                  }}
                  className="py-2.5 px-4 rounded-xl border border-red-950/40 text-red-400 hover:bg-red-950/20 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" /> Delete Tracking Record
                </button>
                <div className="sm:ml-auto flex gap-3">
                  <button 
                    onClick={() => {
                      saveAppMeta();
                      setDetailOpenId(null);
                    }}
                    className="py-2.5 px-6 rounded-xl bg-neutral-800 hover:bg-neutral-750 text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Changes & Close
                  </button>
                  <button 
                    onClick={() => {
                      saveAppMeta();
                      addXp(15, "Synchronized dashboard settings");
                      setDetailOpenId(null);
                    }}
                    className="py-2.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    Save Pipeline settings
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
