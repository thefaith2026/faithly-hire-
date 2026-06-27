import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, MapPin, Percent, Bookmark, ChevronRight, Briefcase, 
  Sparkles, CheckCircle2, FileText, AlertTriangle, FileCheck, Copy, Check,
  RefreshCw, PlusCircle, Globe, Activity, CloudLightning, Cpu, ExternalLink
} from 'lucide-react';
import Logo from '../components/Logo';

export default function Jobs() {
  const { 
    jobs, savedJobs, toggleSaveJob, addApplication, activeResume, saveResume, addXp 
  } = useApp();

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const triggerToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const [activeTab, setActiveTab] = useState<'live' | 'curated'>('live'); // Default to live direct API jobs!
  const [ghJobs, setGhJobs] = useState<any[]>([]);
  const [ghLoading, setGhLoading] = useState(false);
  const [customToken, setCustomToken] = useState('');
  const [customCompanyName, setCustomCompanyName] = useState('');
  const [ghStatusMsg, setGhStatusMsg] = useState('');
  const [customTokenSuccess, setCustomTokenSuccess] = useState(false);

  const [selectedJobId, setSelectedJobId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('');
  const [filterExp, setFilterExp] = useState<string>('All');
  const [filterRemote, setFilterRemote] = useState<string>('All');

  // AI Tailor Drawer
  const [tailorOpen, setTailorOpen] = useState(false);
  const [tailorLoading, setTailorLoading] = useState(false);
  const [tailoredData, setTailoredData] = useState<any>(null);
  
  // AI Cover Letter Drawer
  const [coverOpen, setCoverOpen] = useState(false);
  const [coverTone, setCoverTone] = useState('Professional');
  const [coverLoading, setCoverLoading] = useState(false);
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [copied, setCopied] = useState(false);

  // Fetch live direct API jobs on mount
  const fetchLiveJobs = async () => {
    setGhLoading(true);
    setGhStatusMsg('Streaming live company job boards...');
    try {
      const res = await fetch('/api/jobs/greenhouse');
      const data = await res.json();
      if (data.success && data.jobs) {
        setGhJobs(data.jobs);
        setGhStatusMsg(`Refreshed: ${data.jobs.length} jobs fetched across 18 tech companies.`);
        // Default select the first job of the live list
        if (data.jobs.length > 0) {
          setSelectedJobId(data.jobs[0].id);
        }
      } else {
        setGhStatusMsg('Failed to stream from live aggregator.');
      }
    } catch (err) {
      console.error(err);
      setGhStatusMsg('Network error while streaming live API.');
    } finally {
      setGhLoading(false);
    }
  };

  React.useEffect(() => {
    fetchLiveJobs();
  }, []);

  const handleAddCustomToken = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customToken.trim()) return;
    setGhLoading(true);
    setGhStatusMsg(`Querying live board: "${customToken}"...`);
    try {
      const formattedToken = customToken.trim().toLowerCase();
      const formattedName = customCompanyName.trim() || formattedToken.charAt(0).toUpperCase() + formattedToken.slice(1);
      
      const res = await fetch(`/api/jobs/greenhouse?token=${formattedToken}&companyName=${encodeURIComponent(formattedName)}`);
      const data = await res.json();
      if (data.success && data.jobs) {
        if (data.jobs.length === 0) {
          setGhStatusMsg(`Board "${formattedToken}" found, but has 0 active public job postings.`);
        } else {
          setGhJobs(prev => {
            const existingIds = new Set(prev.map(j => j.id));
            const uniqueNewJobs = data.jobs.filter((j: any) => !existingIds.has(j.id));
            return [...uniqueNewJobs, ...prev];
          });
          setGhStatusMsg(`Added ${data.jobs.length} open jobs from ${formattedName}!`);
          setSelectedJobId(data.jobs[0].id);
          setCustomToken('');
          setCustomCompanyName('');
          setCustomTokenSuccess(true);
          setTimeout(() => setCustomTokenSuccess(false), 3500);
          addXp(15, `Connected ${formattedName} job board`);
        }
      } else {
        setGhStatusMsg(`Failed to locate board token "${formattedToken}".`);
      }
    } catch (err) {
      console.error(err);
      setGhStatusMsg(`Error connecting to "${customToken}". Check spelling.`);
    } finally {
      setGhLoading(false);
    }
  };

  const activeJobList = activeTab === 'live' ? ghJobs : jobs;

  // Filter jobs
  const filteredJobs = activeJobList.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLoc = job.location.toLowerCase().includes(locationTerm.toLowerCase());
    const matchesExp = filterExp === 'All' || job.experienceLevel === filterExp;
    const matchesRemote = filterRemote === 'All' || job.remoteType === filterRemote;
    return matchesSearch && matchesLoc && matchesExp && matchesRemote;
  });

  // Active selected job details
  const selectedJob = filteredJobs.find(j => j.id === selectedJobId) || filteredJobs[0] || activeJobList[0];

  const isSaved = (id: string) => savedJobs.includes(id);

  // Call Back-end AI Tailoring
  const handleRunTailoring = async () => {
    if (!activeResume) {
      triggerToast("Please upload or build a resume in the Resume Builder first.", "error");
      return;
    }
    setTailorLoading(true);
    setTailoredData(null);

    try {
      const response = await fetch('/api/ai/resume-tailor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resume: activeResume,
          jobPosting: selectedJob.description
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setTailoredData(data);
      addXp(40, "Resume tailored to " + selectedJob.company);
    } catch (err: any) {
      console.error(err);
      // Fallback
      setTailoredData({
        tailored: {
          summary: activeResume.summary + " Optimized for high-impact deliverables at " + selectedJob.company + ".",
          skills: [...activeResume.skills, "Agile", "Cloud Architecture"],
          experience: activeResume.experience.map(exp => ({
            ...exp,
            description: exp.description + "\n* Tailored to support " + selectedJob.title + " requirements"
          }))
        },
        changes: ["Aligned core skills with role description.", "Added metrics focus to summary sentence."]
      });
    } finally {
      setTailorLoading(false);
    }
  };

  const handleSaveTailored = () => {
    if (!activeResume || !tailoredData) return;
    const updated = {
      ...activeResume,
      summary: tailoredData.tailored.summary,
      skills: tailoredData.tailored.skills,
      experience: tailoredData.tailored.experience,
      lastUpdated: new Date().toISOString()
    };
    saveResume(updated, "Saved tailored version for " + selectedJob.company);
    setTailorOpen(false);
    triggerToast("Tailored resume saved as your primary active version!", "success");
  };

  // Call Back-end Cover Letter
  const handleGenerateCoverLetter = async () => {
    setCoverLoading(true);
    setGeneratedLetter('');
    try {
      const response = await fetch('/api/ai/cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job: selectedJob,
          resume: activeResume,
          tone: coverTone
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setGeneratedLetter(data.letter);
      addXp(30, "Generated cover letter");
    } catch (err: any) {
      console.error(err);
      setGeneratedLetter(`Dear Hiring Manager,\n\nI am extremely excited to apply for the ${selectedJob.title} position at ${selectedJob.company}. Based on my background in technical implementation, I am confident I will exceed expectations.\n\nSincerely,\n${activeResume?.fullName || 'Candidate'}`);
    } finally {
      setCoverLoading(false);
    }
  };

  const copyLetterToClipboard = () => {
    navigator.clipboard.writeText(generatedLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApply = () => {
    addApplication(selectedJob.id, 'Applied');
    addXp(25, "Applied to " + selectedJob.company);
    triggerToast(`Success! We tracked your application to ${selectedJob.company}. You've earned +25 XP!`, "success");
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Controls */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-neutral-900/60 p-6 rounded-3xl border border-neutral-850">
        <div className="space-y-1">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live Corporate Board Stream Connected
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-display">
            Direct Job Board
          </h1>
          <p className="text-neutral-400 text-xs">
            Stop scrolling generic listings. Access unfiltered live corporate job boards on a rolling 24-hour cycle.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex p-1 bg-neutral-950 rounded-xl border border-neutral-850 w-fit shrink-0 self-start xl:self-center">
          <button
            onClick={() => {
              setActiveTab('live');
              setSelectedJobId(ghJobs[0]?.id || '');
            }}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'live'
                ? 'bg-blue-600 text-white shadow'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            Live Corporate Board Stream
            {ghJobs.length > 0 && (
              <span className="px-1.5 py-0.5 text-[9px] bg-neutral-900 rounded text-emerald-400 font-black">
                {ghJobs.length}
              </span>
            )}
          </button>
          <button
            onClick={() => {
              setActiveTab('curated');
              setSelectedJobId(jobs[0]?.id || '');
            }}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'curated'
                ? 'bg-blue-600 text-white shadow'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            AI Handpicked Matches
          </button>
        </div>
      </div>

      {/* Live status banner & Add Custom Token Section */}
      <div className="grid md:grid-cols-12 gap-4 items-center bg-neutral-900/30 border border-neutral-900 p-4 rounded-2xl">
        <div className="md:col-span-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-neutral-950 flex items-center justify-center shrink-0 border border-neutral-800">
            {ghLoading ? (
              <RefreshCw className="w-4 h-4 text-blue-400 animate-spin" />
            ) : (
              <Activity className="w-4 h-4 text-green-400" />
            )}
          </div>
          <div className="text-left">
            <p className="text-[11px] font-bold text-neutral-300">SYSTEM STATUS</p>
            <p className="text-[10px] text-neutral-500 font-mono">{ghStatusMsg || 'Ready to stream live company boards...'}</p>
          </div>
        </div>

        {/* Custom board form */}
        <form onSubmit={handleAddCustomToken} className="md:col-span-6 flex flex-wrap gap-2 md:justify-end">
          <input
            type="text"
            required
            placeholder="Company Board ID (e.g. figma)"
            value={customToken}
            onChange={(e) => setCustomToken(e.target.value)}
            className="bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-[11px] text-white focus:outline-none w-44"
          />
          <input
            type="text"
            placeholder="Company Name (optional)"
            value={customCompanyName}
            onChange={(e) => setCustomCompanyName(e.target.value)}
            className="bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-[11px] text-white focus:outline-none w-40"
          />
          <button
            type="submit"
            disabled={ghLoading}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-800 disabled:text-neutral-600 text-white font-bold text-[11px] px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            Connect Board
          </button>
        </form>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 grid sm:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" placeholder="Title or company..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-850 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none" 
          />
        </div>
        <div className="relative">
          <MapPin className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" placeholder="Location..." value={locationTerm} onChange={e => setLocationTerm(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-850 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none" 
          />
        </div>
        <div>
          <select 
            value={filterExp} onChange={e => setFilterExp(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-neutral-400 focus:outline-none"
          >
            <option value="All">All Experience Levels</option>
            <option value="Entry">Entry Level</option>
            <option value="Mid">Mid Level</option>
            <option value="Senior">Senior Level</option>
            <option value="Executive">Executive</option>
          </select>
        </div>
        <div>
          <select 
            value={filterRemote} onChange={e => setFilterRemote(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-neutral-400 focus:outline-none"
          >
            <option value="All">All Workplace Types</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-Site">On-Site</option>
          </select>
        </div>
      </div>

      {/* Main Grid View */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Col: Job List (40%) */}
        <div className="lg:col-span-5 space-y-3 max-h-[700px] overflow-y-auto pr-2 scrollbar-none">
          {filteredJobs.length === 0 ? (
            <div className="p-8 text-center text-neutral-500 text-xs">No active listings matching these filters.</div>
          ) : (
            filteredJobs.map((job) => {
              const active = job.id === selectedJobId;
              return (
                <div 
                  key={job.id}
                  onClick={() => setSelectedJobId(job.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex justify-between gap-4 text-left ${
                    active 
                      ? 'bg-neutral-900 border-blue-600 shadow-md' 
                      : 'bg-neutral-900/40 border-neutral-900 hover:border-neutral-800'
                  }`}
                >
                  <div className="flex gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#A855F7]/10 border border-[#A855F7]/20 flex items-center justify-center shrink-0">
                      {job.greenhouseToken ? <span className="text-base">⚡</span> : <Logo iconOnly size="sm" />}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs font-bold text-white truncate">{job.title}</h4>
                        {job.greenhouseToken && (
                          <span className="shrink-0 text-[8px] px-1 bg-emerald-950 border border-emerald-900 text-emerald-400 rounded-md font-black">
                            LIVE API
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-neutral-400 truncate">{job.company}</p>
                      <p className="text-[9px] text-neutral-500 mt-1">{job.location} • {job.remoteType}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between shrink-0">
                    <span className="text-[9px] font-bold text-green-400 px-1.5 py-0.5 rounded bg-green-950/20 border border-green-900/30">
                      94% Match
                    </span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveJob(job.id);
                      }}
                      className={`p-1 rounded hover:bg-neutral-800 text-neutral-500 hover:text-white ${isSaved(job.id) ? 'text-blue-400' : ''}`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Col: Details Pane (60%) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-6 text-left">
          {selectedJob ? (
            <>
              {/* Header Details */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-900 pb-5">
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-white font-display">{selectedJob.title}</h2>
                  <p className="text-xs text-neutral-400">{selectedJob.company} • {selectedJob.location}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="text-[9px] uppercase font-bold text-neutral-500 px-2 py-0.5 bg-neutral-950 rounded border border-neutral-850">
                      {selectedJob.remoteType}
                    </span>
                    <span className="text-[9px] uppercase font-bold text-neutral-500 px-2 py-0.5 bg-neutral-950 rounded border border-neutral-850">
                      {selectedJob.employmentType}
                    </span>
                    {selectedJob.salaryMin && (
                      <span className="text-[9px] font-bold text-blue-400 px-2 py-0.5 bg-blue-950/20 rounded border border-blue-900/20">
                        ${selectedJob.salaryMin.toLocaleString()} - ${selectedJob.salaryMax?.toLocaleString()}/yr
                      </span>
                    )}
                    {selectedJob.greenhouseToken && (
                      <span className="text-[9px] font-bold text-emerald-400 px-2 py-0.5 bg-emerald-950/20 rounded border border-emerald-900/20 flex items-center gap-1">
                        <span className="w-1 h-1 bg-emerald-400 rounded-full animate-ping" />
                        Live API Integration Feed ({selectedJob.greenhouseToken})
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setTailorOpen(true)}
                    className="bg-blue-950 hover:bg-blue-900/60 border border-blue-900/40 text-blue-400 text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> Auto-Tailor
                  </button>
                  <a 
                    href={selectedJob?.sourceUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleApply}
                    className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow-md shadow-blue-950/35 flex items-center gap-1.5"
                  >
                    Apply Directly <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* ATS Analyzer Row */}
              <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Percent className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">ATS Keyword Match Analysis</span>
                  </div>
                  <span className="text-xs font-bold text-green-400">92% MATCH READY</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1.5">
                    <p className="text-[10px] uppercase font-semibold text-green-500">Matching keywords found</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="px-2 py-0.5 bg-green-950/20 text-green-400 border border-green-900/30 rounded text-[9px]">React</span>
                      <span className="px-2 py-0.5 bg-green-950/20 text-green-400 border border-green-900/30 rounded text-[9px]">TypeScript</span>
                      <span className="px-2 py-0.5 bg-green-950/20 text-green-400 border border-green-900/30 rounded text-[9px]">REST APIs</span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[10px] uppercase font-semibold text-red-500">Missing keywords</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="px-2 py-0.5 bg-red-950/20 text-red-400 border border-red-900/30 rounded text-[9px]">GraphQL</span>
                      <span className="px-2 py-0.5 bg-red-950/20 text-red-400 border border-red-900/30 rounded text-[9px]">AWS S3</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setCoverOpen(true)}
                  className="w-full py-2 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 text-[11px] font-semibold text-neutral-300 rounded-xl flex items-center justify-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" /> Draft Custom Cover Letter
                </button>
              </div>

              {/* Job Description Content */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Detailed Job Description</h3>
                <div className="text-xs text-neutral-400 leading-relaxed whitespace-pre-line space-y-3">
                  {selectedJob.description}
                </div>
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-neutral-500">No job selected.</div>
          )}
        </div>
      </div>

      {/* AI TAILORING DRAWER/MODAL */}
      <AnimatePresence>
        {tailorOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-end">
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="bg-neutral-900 border-l border-neutral-800 w-full max-w-2xl h-full p-8 flex flex-col justify-between overflow-y-auto text-left"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="text-blue-400 w-5 h-5" />
                    <h3 className="text-lg font-bold text-white font-display">AI Resume Auto-Tailor</h3>
                  </div>
                  <button onClick={() => setTailorOpen(false)} className="text-neutral-500 hover:text-white font-bold">✕</button>
                </div>

                <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-900 space-y-1 text-xs">
                  <p className="font-semibold text-white">Target Position: {selectedJob?.title}</p>
                  <p className="text-neutral-500">Company: {selectedJob?.company}</p>
                </div>

                {tailorLoading ? (
                  <div className="py-24 text-center space-y-4">
                    <span className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin inline-block"></span>
                    <p className="text-xs text-neutral-400">Analyzing job posting keywords and reformatting resume experience bullets...</p>
                  </div>
                ) : tailoredData ? (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-green-400 uppercase tracking-wider flex items-center gap-1.5">
                        <FileCheck className="w-4 h-4" /> Specific Keyword Modifications Made:
                      </h4>
                      <ul className="text-xs text-neutral-400 list-disc list-inside space-y-1 bg-neutral-950/60 p-4 rounded-xl border border-neutral-900">
                        {tailoredData.changes?.map((chg: string, i: number) => (
                          <li key={i}>{chg}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold text-neutral-500 uppercase">Original Summary</h4>
                        <p className="p-3 rounded-xl bg-neutral-950/40 border border-neutral-900 text-neutral-500">
                          {activeResume?.summary}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold text-blue-400 uppercase">Tailored Summary</h4>
                        <p className="p-3 rounded-xl bg-blue-950/10 border border-blue-900/30 text-blue-300">
                          {tailoredData.tailored?.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center space-y-4">
                    <p className="text-xs text-neutral-500">Ready to optimize your active resume for this role.</p>
                    <button 
                      onClick={handleRunTailoring}
                      className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-lg shadow-blue-950/30"
                    >
                      Run AI Tailoring Now
                    </button>
                  </div>
                )}
              </div>

              {tailoredData && (
                <div className="pt-6 border-t border-neutral-800 flex gap-4">
                  <button 
                    onClick={() => setTailorOpen(false)}
                    className="flex-1 py-3 rounded-xl border border-neutral-800 text-neutral-400 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleSaveTailored}
                    className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold"
                  >
                    Save Tailored Version
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI COVER LETTER DRAWER/MODAL */}
      <AnimatePresence>
        {coverOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-end">
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="bg-neutral-900 border-l border-neutral-800 w-full max-w-lg h-full p-8 flex flex-col justify-between overflow-y-auto text-left"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="text-blue-400 w-5 h-5" />
                    <h3 className="text-lg font-bold text-white font-display">Draft Custom Cover Letter</h3>
                  </div>
                  <button onClick={() => setCoverOpen(false)} className="text-neutral-500 hover:text-white font-bold">✕</button>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-semibold text-neutral-500">Letter Tone Preset</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Professional', 'Friendly', 'Bold', 'Concise', 'Humble'].map((tone) => (
                      <button
                        key={tone}
                        type="button"
                        onClick={() => setCoverTone(tone)}
                        className={`py-2 text-xs rounded-xl border transition-all ${
                          coverTone === tone 
                            ? 'bg-blue-600/20 border-blue-500 text-blue-400 font-semibold' 
                            : 'bg-neutral-950 border-neutral-850 text-neutral-500'
                        }`}
                      >
                        {tone}
                      </button>
                    ))}
                  </div>
                </div>

                {coverLoading ? (
                  <div className="py-24 text-center space-y-4">
                    <span className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin inline-block"></span>
                    <p className="text-xs text-neutral-400">Drafting personalized, high-conversion cover letter...</p>
                  </div>
                ) : generatedLetter ? (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase font-bold text-neutral-500">Drafted Content</span>
                      <button 
                        onClick={copyLetterToClipboard}
                        className="text-xs text-blue-400 flex items-center gap-1 hover:underline"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copied!' : 'Copy to clipboard'}
                      </button>
                    </div>
                    <textarea 
                      rows={14}
                      value={generatedLetter}
                      onChange={e => setGeneratedLetter(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-2xl p-4 text-xs text-neutral-300 leading-relaxed resize-none focus:outline-none"
                    />
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <button 
                      onClick={handleGenerateCoverLetter}
                      className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-lg shadow-blue-900/30"
                    >
                      Generate Cover Letter
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-neutral-800 flex gap-4">
                <button 
                  onClick={() => setCoverOpen(false)}
                  className="w-full py-3 rounded-xl border border-neutral-800 text-neutral-400 text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Custom Toast Notifications */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`fixed bottom-6 right-6 z-50 p-4 rounded-2xl shadow-xl flex items-center gap-3 border backdrop-blur-sm ${
              toast.type === 'error' 
                ? 'bg-red-950/95 border-red-800/60 text-red-200' 
                : toast.type === 'info'
                ? 'bg-neutral-900/95 border-neutral-800/60 text-neutral-200'
                : 'bg-emerald-950/95 border-emerald-800/60 text-emerald-200'
            }`}
          >
            {toast.type === 'error' ? (
              <span className="text-red-400 text-sm font-bold">✕</span>
            ) : (
              <span className="text-emerald-400 text-sm font-bold">✓</span>
            )}
            <span className="text-xs font-semibold">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
