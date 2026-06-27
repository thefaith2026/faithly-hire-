import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { motion } from 'motion/react';
import { 
  Send, Calendar, Percent, Flame, Award, Shield, User,
  Sparkles, CheckCircle, ArrowUpRight, MessageCircle, Heart, Bookmark
} from 'lucide-react';
import Logo from '../components/Logo';

export default function Dashboard({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { 
    user, jobs, applications, posts, savedJobs, toggleSaveJob, addApplication, addXp 
  } = useApp();
  const [leaderboardTab, setLeaderboardTab] = useState<'week' | 'month'>('week');

  const appsSentCount = applications.filter(a => a.status === 'Applied').length;
  const interviewsCount = applications.filter(a => a.status === 'Interview').length;
  const avgMatchScore = applications.length > 0 
    ? Math.round(applications.reduce((acc, a) => acc + a.matchScore, 0) / applications.length)
    : 85;

  const profileCompleteness = user?.onboarding_completed ? 100 : 40;

  // Streak calculation helper
  const streakDays = 5;
  const streakWeek = [true, true, true, true, true, false, false]; // green = active, gray = missed

  // Mock activity feed
  const activities = [
    { id: 'act-1', type: 'save', desc: 'You saved Senior Product Designer at Stripe', time: '2 hours ago' },
    { id: 'act-2', type: 'apply', desc: 'Applied to Staff Frontend Engineer at Linear', time: '1 day ago' },
    { id: 'act-3', type: 'xp', desc: 'Earned +100 XP for landing a mock Interview', time: '2 days ago' },
    { id: 'act-4', type: 'win', desc: 'Celebrated Elena’s job offer at Linear 🎉', time: '3 days ago' },
  ];

  // All Badges list
  const badgeCatalog = [
    { id: '🚀 First Application', name: 'First Application', desc: 'Send your first job submission', emoji: '🚀', earned: true, date: '06/21/2026' },
    { id: '📄 Resume Pro', name: 'Resume Pro', desc: 'Upload and parse a premium resume', emoji: '📄', earned: true, date: '06/22/2026' },
    { id: '🎯 10 Applications', name: '10 Applications', desc: 'Log 10 application records', emoji: '🎯', earned: false },
    { id: '🏆 First Interview', name: 'First Interview', desc: 'Log an active interview stage', emoji: '🏆', earned: false },
    { id: '💼 First Offer', name: 'First Offer', desc: 'Receive a written offer letter', emoji: '💼', earned: false },
    { id: '🌍 Remote Hunter', name: 'Remote Hunter', desc: 'Apply to 5 fully remote listings', emoji: '🌍', earned: false },
    { id: '🔥 On Fire', name: 'On Fire', desc: 'Maintain a 7-day activity streak', emoji: '🔥', earned: false },
    { id: '👑 Top Applicant', name: 'Top Applicant', desc: 'Reach top 10 community leaderboard', emoji: '👑', earned: false },
  ];

  // Mock leaderboard users
  const leaderboardWeek = [
    { rank: 1, name: 'Elena Rostova', xp: 2450, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80', active: false },
    { rank: 2, name: 'Marcus Vance', xp: 2100, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80', active: false },
    { rank: 3, name: 'David Kojo', xp: 1950, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80', active: false },
    { rank: 4, name: 'Jane Doe', xp: user?.xp || 150, avatar: user?.avatarUrl || '', active: true },
    { rank: 5, name: 'Sarah Jenkins', xp: 1100, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80', active: false },
  ];

  const openJobLink = (job: any) => {
    const url = job?.sourceUrl || `https://www.google.com/search?q=${encodeURIComponent((job?.title || '') + ' ' + (job?.company || '') + ' careers')}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleQuickApply = (jobId: string) => {
    const job = jobs.find(j => j.id === jobId);
    addApplication(jobId, 'Applied');
    addXp(25, 'Quick Apply submitted');
    openJobLink(job);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header and Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Workspace Home</span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">Welcome Back, {user?.name}</h1>
          <p className="text-neutral-500 text-xs">Let's check your current pipeline and keyword optimization metrics.</p>
        </div>
        <div className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 p-3 rounded-2xl shrink-0">
          <Flame className="w-5 h-5 text-orange-500 fill-orange-500/20" />
          <div className="text-left">
            <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-semibold block">CURRENT STREAK</span>
            <span className="text-sm font-bold text-white">{streakDays} Days in a row</span>
          </div>
        </div>
      </div>

      {/* TOP ROW: Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-900 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">APPLICATIONS SENT</span>
            <Send className="text-blue-500 w-4 h-4" />
          </div>
          <div className="text-2xl font-bold text-white">{appsSentCount}</div>
          <p className="text-[9px] text-green-400 font-semibold">+2 compared to last week</p>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-900 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">INTERVIEWS BOOKED</span>
            <Calendar className="text-blue-500 w-4 h-4" />
          </div>
          <div className="text-2xl font-bold text-white">{interviewsCount}</div>
          <p className="text-[9px] text-blue-400 font-semibold">1 upcoming screen</p>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-900 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">AVG MATCH SCORE</span>
            <Percent className="text-blue-500 w-4 h-4" />
          </div>
          <div className="text-2xl font-bold text-white">{avgMatchScore}%</div>
          <p className="text-[9px] text-neutral-500 font-semibold">Based on primary resume</p>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-900 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">PROFILE COMPLETENESS</span>
            <User className="text-blue-500 w-4 h-4" />
          </div>
          <div className="text-2xl font-bold text-white">{profileCompleteness}%</div>
          <div className="w-full h-1 bg-neutral-850 rounded-full overflow-hidden mt-2">
            <div className="h-full bg-blue-500" style={{ width: `${profileCompleteness}%` }} />
          </div>
        </div>
      </div>

      {/* SECOND ROW: Split Matches vs Activity */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left 60%: Top Matches */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Your Top Job Matches Today</h3>
              <p className="text-[11px] text-neutral-500">Curated straight from Direct ATS and Board APIs.</p>
            </div>
            <button 
              onClick={() => onNavigate('/jobs')}
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              View all <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {jobs.slice(0, 5).map((job) => {
              const isSaved = savedJobs.includes(job.id);
              return (
                <div key={job.id} className="p-4 rounded-xl bg-neutral-950/60 border border-neutral-900 hover:border-neutral-800 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#A855F7]/10 border border-[#A855F7]/20 flex items-center justify-center shrink-0">
                      <Logo iconOnly size="sm" />
                    </div>
                    <div>
                      <h4 
                        className="text-xs font-bold text-white hover:underline cursor-pointer flex items-center gap-1 group/title"
                        onClick={() => openJobLink(job)}
                      >
                        {job.title}
                        <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover/title:text-blue-400 transition-colors shrink-0" />
                      </h4>
                      <p className="text-[10px] text-neutral-500">{job.company} • {job.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <span className="text-[10px] font-bold text-green-400 px-2 py-0.5 rounded bg-green-950/20 border border-green-900/30">
                      92% Match
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button 
                        onClick={() => toggleSaveJob(job.id)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          isSaved ? 'bg-blue-600/10 border-blue-600 text-blue-400' : 'border-neutral-800 text-neutral-500 hover:text-white'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleQuickApply(job.id)}
                        className="bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg transition-all"
                      >
                        Quick Apply
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 40%: Activity Feed */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Activity Feed</h3>
          <div className="space-y-4 relative">
            <div className="absolute top-2 bottom-2 left-4 w-0.5 bg-neutral-900 pointer-events-none" />
            {activities.map((act) => (
              <div key={act.id} className="flex gap-3 relative z-10 text-left">
                <div className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-3.5 h-3.5 text-blue-500" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs text-neutral-300 leading-snug">{act.desc}</p>
                  <span className="text-[9px] text-neutral-500 block">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* THIRD ROW: Resume Health & Community */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Resume Health */}
        <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Resume ATS Health Score</h3>
            <p className="text-[11px] text-neutral-500 font-semibold">Our structural scanner identified 2 missing elements on your profile.</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="40" cy="40" r="34" stroke="#1e293b" strokeWidth="6" fill="transparent" />
                <circle cx="40" cy="40" r="34" stroke="#2563eb" strokeWidth="6" fill="transparent" 
                        strokeDasharray={213} strokeDashoffset={213 - (213 * 0.88)} />
              </svg>
              <span className="absolute text-sm font-extrabold text-white">88%</span>
            </div>
            <div className="space-y-1.5 text-xs text-neutral-400">
              <p>📄 Word Count: <strong>345 words</strong></p>
              <p>✅ Core Sections Detected: <strong>Education, Summary, Work History</strong></p>
              <p className="text-red-400">⚠️ Missing Technical Keywords: <strong>Kubernetes, Redis</strong></p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('/resume-builder')}
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-all shadow-md shadow-blue-900/20"
          >
            Improve My Resume
          </button>
        </div>

        {/* Community Highlights */}
        <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Community Highlights</h3>
            <button 
              onClick={() => onNavigate('/community')}
              className="text-xs text-blue-400 hover:underline"
            >
              Join conversation
            </button>
          </div>

          <div className="space-y-3">
            {posts.slice(0, 2).map((post) => (
              <div key={post.id} className="p-3 bg-neutral-950/60 rounded-xl border border-neutral-900 flex justify-between gap-3 text-left">
                <div className="space-y-1">
                  <span className="text-[9px] uppercase font-bold text-blue-400">{post.postType}</span>
                  <p className="text-xs font-bold text-white leading-snug">{post.title}</p>
                </div>
                <div className="flex flex-col items-end shrink-0 text-[10px] text-neutral-500">
                  <span>👍 {post.upvotes}</span>
                  <span>💬 {post.commentCount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* STREAK SECTION: Calendar dots */}
      <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Daily Activity Tracker</h3>
          <p className="text-xs text-neutral-400">Apply to 2 more jobs today to reach Level 15 & earn bonus XP.</p>
        </div>
        <div className="flex items-center gap-2">
          {streakWeek.map((active, idx) => (
            <div 
              key={idx}
              className={`w-8 h-8 rounded-xl flex items-center justify-center border text-xs font-bold transition-all ${
                active 
                  ? 'bg-green-600/20 border-green-500 text-green-400' 
                  : 'bg-neutral-950 border-neutral-800 text-neutral-600'
              }`}
            >
              {idx + 1}
            </div>
          ))}
        </div>
      </div>

      {/* BADGES SHELF */}
      <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Your Badges & Achievements</h3>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
          {badgeCatalog.map((badge) => (
            <div 
              key={badge.id}
              className={`p-4 rounded-2xl border flex flex-col items-center justify-center text-center shrink-0 w-32 space-y-2 relative transition-all ${
                badge.earned 
                  ? 'bg-neutral-900 border-blue-900/40 text-neutral-100 shadow-md' 
                  : 'bg-neutral-950 border-neutral-900/60 text-neutral-500 opacity-50'
              }`}
            >
              <span className="text-3xl">{badge.emoji}</span>
              <div>
                <h4 className="text-[10px] font-bold truncate w-full">{badge.name}</h4>
                <p className="text-[8px] text-neutral-500 truncate w-full">{badge.earned ? `Earned ${badge.date}` : badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LEADERBOARD WIDGET */}
      <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Community Leaderboard</h3>
          <div className="flex bg-neutral-950 border border-neutral-800 rounded-xl p-1">
            <button 
              onClick={() => setLeaderboardTab('week')}
              className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all ${leaderboardTab === 'week' ? 'bg-blue-600 text-white' : 'text-neutral-500'}`}
            >
              This Week
            </button>
            <button 
              onClick={() => setLeaderboardTab('month')}
              className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all ${leaderboardTab === 'month' ? 'bg-blue-600 text-white' : 'text-neutral-500'}`}
            >
              This Month
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {leaderboardWeek.map((row) => (
            <div 
              key={row.rank} 
              className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                row.active 
                  ? 'bg-blue-600/10 border-blue-600 text-white font-bold' 
                  : 'bg-neutral-950/60 border-neutral-900 text-neutral-400'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold w-5">{row.rank}</span>
                <div className="w-8 h-8 rounded-full border border-neutral-850 overflow-hidden bg-neutral-900">
                  {row.avatar ? <img src={row.avatar} alt="" className="w-full h-full" /> : '🦅'}
                </div>
                <span className="text-xs font-medium">{row.name} {row.active && '(You)'}</span>
              </div>
              <span className="text-xs font-bold">{row.xp} XP</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
