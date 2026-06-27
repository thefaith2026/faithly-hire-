import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { motion } from 'motion/react';
import { 
  FileSpreadsheet, Sparkles, Copy, Check, Trash2, 
  ChevronRight, AlignLeft, ArrowUpRight, HelpCircle
} from 'lucide-react';

export default function CoverLetters() {
  const { savedJobs, jobs, activeResume, addXp } = useApp();

  const [targetJobId, setTargetJobId] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const [customCompany, setCustomCompany] = useState('');
  const [customDesc, setCustomDesc] = useState('');
  const [tone, setTone] = useState('Professional');
  const [assetType, setAssetType] = useState<'Cover Letter' | 'LinkedIn Outreach' | 'Cold Referral Email'>('Cover Letter');
  
  const [loading, setLoading] = useState(false);
  const [activeLetter, setActiveLetter] = useState('');
  const [copied, setCopied] = useState(false);

  // Saved local drafts of cover letters & outreach
  const [drafts, setDrafts] = useState<Array<{ id: string, title: string, company: string, body: string, assetType: string, date: string }>>([
    {
      id: 'cl-1',
      title: 'Senior Frontend Engineer',
      company: 'Linear',
      assetType: 'Cover Letter',
      body: "Dear Engineering Leadership Team,\n\nI am writing to express my intense enthusiasm for the Senior Frontend role at Linear. Having closely followed Linear's focus on engineering velocity and aesthetic layouts, I believe my background matches perfectly...",
      date: '06/24/2026'
    }
  ]);

  // Sync selected saved job details
  const handleJobSelect = (jobId: string) => {
    setTargetJobId(jobId);
    const j = jobs.find(x => x.id === jobId);
    if (j) {
      setCustomTitle(j.title);
      setCustomCompany(j.company);
      setCustomDesc(j.description);
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    setActiveLetter('');

    try {
      const response = await fetch('/api/ai/cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job: {
            title: customTitle || 'Position',
            company: customCompany || 'Company',
            description: customDesc || ''
          },
          resume: activeResume,
          tone: tone,
          assetType: assetType
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setActiveLetter(data.letter);
      addXp(30, `Generated custom ${assetType}`);
      
      // Auto save to drafts
      const newDraft = {
        id: 'cl-' + Date.now(),
        title: customTitle || 'Position',
        company: customCompany || 'Company',
        assetType: assetType,
        body: data.letter,
        date: new Date().toLocaleDateString()
      };
      setDrafts([newDraft, ...drafts]);
    } catch (err: any) {
      console.error(err);
      let fallback = '';
      if (assetType === 'LinkedIn Outreach') {
        fallback = `Hi! I saw the open ${customTitle || 'role'} at ${customCompany || 'Company'}. Given my background in software engineering and building high-performance systems, I believe my skills match perfectly. I'd love to connect and ask 2 quick questions about your team's current development focus. Let me know if you have 5 minutes!`;
      } else if (assetType === 'Cold Referral Email') {
        fallback = `Subject: Aligning with the ${customTitle || 'role'} at ${customCompany || 'Company'}\n\nHi,\n\nI hope this message finds you well. I noticed the open ${customTitle || 'position'} at ${customCompany || 'Company'} and wanted to reach out. I have a strong background as a developer and have led key projects that improved response velocity by 30%.\n\nI'd love to learn more about the goals for this role and see if there's an opportunity to collaborate. I've attached my CV for your review.\n\nBest,\nJane Doe`;
      } else {
        fallback = `Dear Hiring Manager at ${customCompany || 'Company'},\n\nI am thrilled to submit my candidacy for the ${customTitle || 'Position'} opening. Based on my career achievements, I am confident I will drive substantial value for your operations.\n\nSincerely,\nJane Doe`;
      }
      setActiveLetter(fallback);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(activeLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const deleteDraft = (id: string) => {
    setDrafts(drafts.filter(d => d.id !== id));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Aesthetic Copywriter</span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">AI Outreach & Cover Letter Copier</h1>
        <p className="text-neutral-500 text-xs">Instantly construct elegant, tailor-made letter drafts and LinkedIn outreach connection requests.</p>
      </div>

      {/* Asset Type Tabs */}
      <div className="flex bg-neutral-900/60 p-1.5 rounded-2xl border border-neutral-850 self-start max-w-md">
        {(['Cover Letter', 'LinkedIn Outreach', 'Cold Referral Email'] as const).map(type => (
          <button
            key={type}
            onClick={() => {
              setAssetType(type);
              setActiveLetter('');
            }}
            className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all ${
              assetType === type 
                ? 'bg-blue-600 text-white shadow' 
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {type === 'Cover Letter' ? 'Cover Letter' : type === 'LinkedIn Outreach' ? 'LinkedIn Pitch' : 'Cold Email'}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Input Panel (45%) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4 text-left">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">{assetType} Specifications</h3>

          {/* Quick Saved Job Select */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-semibold text-neutral-500">Auto-fill from saved jobs</label>
            <select 
              value={targetJobId} onChange={e => handleJobSelect(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-neutral-400 focus:outline-none"
            >
              <option value="">-- Choose saved job --</option>
              {jobs.filter(j => savedJobs.includes(j.id)).map(j => (
                <option key={j.id} value={j.id}>{j.title} at {j.company}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-semibold text-neutral-500">Job Title</label>
            <input 
              type="text" placeholder="e.g. Design Systems Architect" value={customTitle} onChange={e => setCustomTitle(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2.5 text-xs text-white" 
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-semibold text-neutral-500">Company Name</label>
            <input 
              type="text" placeholder="e.g. Vercel" value={customCompany} onChange={e => setCustomCompany(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2.5 text-xs text-white" 
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-semibold text-neutral-500">Job Description / Keywords</label>
            <textarea 
              rows={5} placeholder="Paste requirements or keys here..." value={customDesc} onChange={e => setCustomDesc(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-850 rounded-xl p-3 text-xs text-white resize-none" 
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-semibold text-neutral-500">Desired Tone</label>
            <div className="grid grid-cols-5 gap-1.5">
              {['Professional', 'Friendly', 'Bold', 'Concise', 'Humble'].map(t => (
                <button
                  key={t} type="button" onClick={() => setTone(t)}
                  className={`py-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                    tone === t ? 'bg-blue-600 border-blue-500 text-white' : 'bg-neutral-950 border-neutral-850 text-neutral-500'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20"
          >
            <Sparkles className="w-3.5 h-3.5" /> Generate {assetType}
          </button>
        </div>

        {/* Right Column: Copyable Sheet Preview (55%) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4 text-left">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Aesthetic Layout Sheet</h3>
            {activeLetter && (
              <button 
                onClick={handleCopy}
                className="text-xs text-blue-400 flex items-center gap-1.5 hover:underline"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied Letter!' : 'Copy to clipboard'}
              </button>
            )}
          </div>

          {loading ? (
            <div className="py-32 text-center space-y-4 bg-neutral-950/40 rounded-2xl border border-neutral-900">
              <span className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin inline-block"></span>
              <p className="text-xs text-neutral-500">Drafting elegant narrative structure matching job requirements...</p>
            </div>
          ) : activeLetter ? (
            <textarea 
              rows={16}
              value={activeLetter}
              onChange={e => setActiveLetter(e.target.value)}
              className="w-full bg-white text-neutral-950 rounded-2xl p-6 font-serif text-[11px] leading-relaxed resize-none focus:outline-none shadow-xl border-t-4 border-blue-600"
            />
          ) : (
            <div className="py-32 text-center text-neutral-500 border border-neutral-850 rounded-2xl bg-neutral-950/40 flex flex-col items-center justify-center space-y-2">
              <AlignLeft className="w-8 h-8 text-neutral-600" />
              <p className="text-xs">Your generated cover letter will render here in a high-contrast elegant printable sheet format.</p>
            </div>
          )}
        </div>
      </div>

      {/* SAVED DRAFTS DIRECTORY */}
      <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4 text-left">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider">Saved Draft Library</h3>
        {drafts.length === 0 ? (
          <p className="text-xs text-neutral-500">No drafted cover letters in directory.</p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {drafts.map(d => (
              <div key={d.id} className="p-4 rounded-2xl bg-neutral-950 border border-neutral-900 hover:border-neutral-850 transition-all flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-bold text-neutral-500">{d.date}</span>
                    <span className="text-[8px] font-extrabold uppercase tracking-widest text-blue-400 px-1.5 py-0.5 bg-blue-950/40 border border-blue-900/30 rounded-md">
                      {d.assetType || 'Cover Letter'}
                    </span>
                    <button onClick={() => deleteDraft(d.id)} className="text-neutral-600 hover:text-red-400">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h4 className="text-xs font-bold text-white truncate">{d.title}</h4>
                  <p className="text-[10px] text-neutral-400 truncate">{d.company}</p>
                  <p className="text-[10px] text-neutral-500 line-clamp-3 leading-relaxed pt-2">
                    {d.body}
                  </p>
                </div>
                <button 
                  onClick={() => setActiveLetter(d.body)}
                  className="w-full py-1.5 rounded-lg border border-neutral-800 hover:bg-neutral-900 text-[10px] font-semibold text-blue-400 text-center"
                >
                  Load in Editor
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
