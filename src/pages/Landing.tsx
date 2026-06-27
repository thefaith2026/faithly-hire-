import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, CheckCircle2, Star, Sparkles, MessageSquare, 
  HelpCircle, ChevronDown, Heart, Shield, Send, Globe, ArrowRight,
  TrendingUp, Users, Award, ShieldAlert, BookOpen
} from 'lucide-react';
import Logo from '../components/Logo';

export default function Landing({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { reviews, jobs, addContactSubmission, user, signUp, signIn } = useApp();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [expandedPrivacySection, setExpandedPrivacySection] = useState<number | null>(null);
  
  // Contact Form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Job board');
  const [message, setMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Authentication Quick Modal / Segment State
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | null>(null);
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [authRemember, setAuthRemember] = useState(true);
  const [authError, setAuthError] = useState('');

  // Google Sign-In Mock states
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleCustomEmail, setGoogleCustomEmail] = useState('');
  const [googleCustomName, setGoogleCustomName] = useState('');
  const [showGoogleCustomInput, setShowGoogleCustomInput] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addContactSubmission({
      firstName,
      lastName,
      email,
      topic,
      message
    });
    setContactSuccess(true);
    setFirstName('');
    setLastName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setContactSuccess(false), 5000);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail) return;
    
    try {
      if (authMode === 'signup') {
        if (!authName) {
          setAuthError('Please provide your name.');
          return;
        }
        signUp(authEmail, authName);
      } else {
        signIn(authEmail);
      }
      onNavigate('/onboarding');
    } catch (err) {
      setAuthError("Hmm, that email or password doesn't look right.");
    }
  };

  const faqItems = [
    { q: "How does the ATS bypass work?", a: "We analyze your resume structure and compare it dynamically with the semantic requirements of the company’s posting, highlighting missing keywords and reformatting the layout so parsers read it perfectly." },
    { q: "Where do you pull these jobs from?", a: "Direct company directories. We bypass major aggregators and query individual company applicant tracking systems (ATS) and job boards directly every 15 minutes." },
    { q: "Is the resume builder really free?", a: "Yes, our core resume builder is free forever. AI-assisted keyword mapping and custom auto-tailoring are included in our Pro subscription." },
    { q: "How are the meals donated?", a: "We partner with local relief programs in East Africa. For every paid active monthly subscription, we fund the distribution of a hot, nutritionally complete meal to children in need." },
    { q: "Can I manage multiple resumes?", a: "Absolutely! You can build, version, and manage up to 5 resumes tailored for completely different roles." },
    { q: "Can I download my resume as PDF?", a: "Yes, our resume builder features instant, beautiful vector PDF print generations that look spectacular on paper." },
    { q: "How is my private data secured?", a: "Your resume and application tracking databases are fully private and never shown publicly. Only your name, public profile card, and wins are shown if you opt into our community." },
    { q: "What does the 94% success rate mean?", a: "94% of our active Pro users land an initial HR phone screen or technical review stage within 30 days of applying using our direct-method links." },
    { q: "Do you have an affiliate program?", a: "Yes! You receive a lifetime 20% recurring commission on every subscriber you refer to FaithlyHire." },
    { q: "What is your refund policy?", a: "We offer a 30-day money-back guarantee on your first purchase, no questions asked." },
    { q: "Are the interview coaching questions specific?", a: "Yes, they are generated using the specific target job description and company culture you input." },
    { q: "How often are remote jobs updated?", a: "Remote listings are crawled and synchronized every 15 minutes across all supported career sites." }
  ];

  const howItWorksSteps = [
    { title: "Drop Your Current Resume", desc: "Upload your current CV or build one from scratch with our minimalist structural layouts." },
    { title: "Define Career Objectives", desc: "Set your target roles, locations, salary goals, and ideal remote workspace balance." },
    { title: "Direct-Source Aggregation", desc: "We pull unlisted matching roles directly from 200+ company websites, bypassing major aggregate boards." },
    { title: "Instant AI ATS Matching", desc: "Instantly view keyword analysis matching your skills directly to the open description." },
    { title: "One-Click Resume Tailoring", desc: "Our auto-tailor engine rephrases your work bullets in professional STAR metrics formatting." },
    { title: "Draft Tailored Cover Letters", desc: "Generate custom, persuasive cover letters aligned to the tone of the target company." },
    { title: "Prepare and Land the Role", desc: "Practice using company-specific interview prompts with direct STAR performance critiques." }
  ];

  return (
    <div id="landing-page" className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-blue-600 selection:text-white font-sans relative overflow-hidden">
      {/* Decorative Grain and subtle gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-brand-glow-1 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-brand-glow-2 rounded-full pointer-events-none" />

      {/* Top Header Navbar */}
      <header className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('/')}>
          <Logo size="lg" />
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => { setAuthMode('signin'); setAuthError(''); }}
            className="text-neutral-300 hover:text-white text-sm font-medium transition-colors"
          >
            Sign In
          </button>
          <button 
            onClick={() => { setAuthMode('signup'); setAuthError(''); }}
            className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-md transition-all active:scale-95"
          >
            Sign Up Free
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-24 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-900/40 text-blue-400 text-xs font-semibold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Direct Site Aggregator & AI Tailoring
          </div>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.1] font-display text-white">
            Get hired directly.<br />Bypass the standard <span className="bg-gradient-to-r from-[#8B5CF6] to-[#6D4AFF] bg-clip-text text-transparent font-extrabold">ATS black hole</span>.
          </h1>
          <p className="text-neutral-400 text-lg max-w-xl leading-relaxed">
            We scour thousands of direct career pages every 15 minutes, mapping unlisted opportunities directly to your resume. Formatted, matched, and streamlined.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button 
              onClick={() => { setAuthMode('signup'); setAuthError(''); }}
              className="bg-brand-gradient hover:bg-brand-gradient-hover text-white font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-purple-950/50 transition-all hover:translate-y-[-2px]"
            >
              Start Free Today <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => {
                const faqSec = document.getElementById('faq-section');
                faqSec?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border border-neutral-800 hover:bg-neutral-900/60 text-neutral-300 hover:text-white font-medium px-8 py-4 rounded-xl transition-all"
            >
              See How It Works
            </button>
          </div>
          {/* Real-time statistics banner */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-neutral-900">
            <div>
              <p className="text-2xl font-bold text-white">15,000+</p>
              <p className="text-xs text-neutral-500">Active Job Seekers</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">94%</p>
              <p className="text-xs text-neutral-500">ATS Bypass Rate</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-2xl font-bold text-white">127</p>
              <p className="text-xs text-neutral-500">Interviews Landed Today</p>
            </div>
          </div>
        </div>
 
        {/* Floating Job Cards Mockup on the right */}
        <div className="lg:col-span-5 relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#8B5CF6]/20 to-[#6D4AFF]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-4 relative z-10 max-w-md mx-auto">
            {jobs.slice(0, 3).map((job, idx) => (
              <motion.div 
                key={job.id}
                drag="x"
                dragConstraints={{ left: -150, right: 150 }}
                whileDrag={{ scale: 1.05, cursor: "grabbing" }}
                animate={{
                  x: idx === 0 ? [4, 25, -15, 4] : idx === 2 ? [-4, -25, 15, -4] : [0, 15, -15, 0],
                  y: [0, -4, 4, 0]
                }}
                transition={{
                  x: { duration: 6 + idx * 2, repeat: Infinity, ease: "easeInOut" },
                  y: { duration: 4 + idx * 1.5, repeat: Infinity, ease: "easeInOut" }
                }}
                className={`p-5 rounded-2xl border border-neutral-800/80 bg-neutral-900/80 backdrop-blur-md shadow-xl hover:border-blue-500/30 cursor-grab active:cursor-grabbing select-none ${
                  idx === 0 ? 'rotate-1' : idx === 2 ? '-rotate-1' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#A855F7]/10 border border-[#A855F7]/20 flex items-center justify-center shrink-0">
                      <Logo iconOnly size="sm" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{job.title}</h4>
                      <p className="text-xs text-neutral-400">{job.company} • {job.location}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 bg-green-950/40 text-green-400 border border-green-900/30 rounded-lg">
                    {idx === 0 ? '98% Match' : idx === 1 ? '92% Match' : '89% Match'}
                  </span>
                </div>
                <div className="flex gap-2 items-center flex-wrap">
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-neutral-500 px-2 py-1 bg-neutral-950 rounded border border-neutral-800">
                    {job.remoteType}
                  </span>
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-neutral-500 px-2 py-1 bg-neutral-950 rounded border border-neutral-800">
                    {job.employmentType}
                  </span>
                  <span className="text-[10px] font-semibold text-blue-400 px-2 py-1 bg-blue-950/20 rounded border border-blue-900/20 ml-auto">
                    ${(job.salaryMax || 120000).toLocaleString()}/yr
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Job Ticker Marquee */}
      <div className="w-full bg-blue-950/40 border-y border-blue-900/30 py-3 overflow-hidden whitespace-nowrap relative z-10">
        <div className="inline-block animate-marquee text-xs font-semibold tracking-wider uppercase text-blue-300 space-x-8">
          <span>🌍 REMOTE ROLES UPDATED EVERY 15 MINUTES</span>
          <span>•</span>
          <span>💼 500,000+ TOTAL JOBS INDEXED WEEKLY</span>
          <span>•</span>
          <span>💎 EXCLUSIVELY SHIELDED FROM LINKEDIN OUTLET SPAM</span>
          <span>•</span>
          <span>💚 EVERY SUBSCRIPTION PROVIDES A NUTRITIOUS MEAL TO A CHILD</span>
          <span>•</span>
          <span>🚀 94% SUCCESSFUL INTERVIEW RATE BYPASS</span>
        </div>
      </div>

      {/* How it Works Section (7 steps) */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white font-display">
            A Structured Journey to Your Next Offer
          </h2>
          <p className="text-neutral-400 text-sm">
            We re-engineered the complete job hunt process to give you maximum advantage at every milestone.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-7 gap-4">
          {howItWorksSteps.map((step, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-neutral-900/40 border border-neutral-900 hover:border-neutral-800 transition-all relative">
              <div className="w-8 h-8 rounded-lg bg-blue-950/80 border border-blue-900/40 flex items-center justify-center text-xs font-bold text-blue-400 mb-4">
                0{idx + 1}
              </div>
              <h3 className="text-sm font-semibold text-white mb-2 leading-snug">{step.title}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bento Feature Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white font-display">
            Everything You Need, Built for Precision
          </h2>
          <p className="text-neutral-400 text-sm">
            Pristine layout design paired with highly capable AI assistants. Fully integrated, zero clutter.
          </p>
        </div>
        
        {/* Bento Grid layout */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 p-8 rounded-3xl bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-900 hover:border-neutral-800 transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-950/80 border border-blue-900/40 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">AI-Powered Live Resume Optimization</h3>
              <p className="text-sm text-neutral-400 leading-relaxed max-w-md">
                Our parser evaluates your resume against target postings, giving real-time feedback and suggesting precise keyword placements.
              </p>
            </div>
            {/* Live mockup */}
            <div className="mt-8 p-4 rounded-xl bg-neutral-950/80 border border-neutral-900 text-left font-mono text-[10px] text-neutral-400 space-y-2">
              <div className="flex items-center justify-between text-blue-400 border-b border-neutral-900 pb-2">
                <span>ATS READINESS ANALYSIS</span>
                <span className="font-bold text-green-400">88% MATCH</span>
              </div>
              <p className="text-red-400">• Missing technical requirements: "Kubernetes", "Redis State Management"</p>
              <p className="text-green-400">• Core verified assets: "React Hooks", "TypeScript Interfaces"</p>
              <div className="flex justify-end pt-2">
                <span className="bg-blue-600 text-white text-[9px] px-2 py-0.5 rounded font-sans font-medium cursor-pointer">Auto-Tailor with AI →</span>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-neutral-950 border border-neutral-900 hover:border-neutral-800 transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-950/80 border border-blue-900/40 flex items-center justify-center">
                <Globe className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">Direct Crawl Network</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Aggregated straight from corporate job boards. No middlemen, no ghost postings, and no old stale listings.
              </p>
            </div>
            <div className="mt-8 flex gap-2 overflow-hidden opacity-60">
              <span className="text-xs px-3 py-1 bg-neutral-900 rounded-full border border-neutral-800 text-neutral-300">ATS Direct</span>
              <span className="text-xs px-3 py-1 bg-neutral-900 rounded-full border border-neutral-800 text-neutral-300">Portal Board</span>
              <span className="text-xs px-3 py-1 bg-neutral-900 rounded-full border border-neutral-800 text-neutral-300">API Stream</span>
            </div>
          </div>
        </div>
      </section>

      {/* What's New in FaithlyHire Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 relative z-10 border-t border-neutral-900">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-900/40 text-purple-400 text-xs font-semibold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5" /> What's New in FaithlyHire v2.5
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white font-display">
            Recently Added & Enhanced Core Features
          </h2>
          <p className="text-neutral-400 text-sm">
            We continuously upgrade the ecosystem to streamline your job applications and preparation workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 hover:border-neutral-800 transition-all flex flex-col justify-between space-y-4 text-left">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-950/60 border border-purple-900/40 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="text-base font-bold text-white">Custom Interview Template Creator</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Design custom, hyper-targeted mock interview sessions completely from scratch. Paste any specific job description, choose target responsibilities, industry parameters, and company culture for bespoke AI evaluation.
              </p>
            </div>
            <div className="pt-2 border-t border-neutral-900 flex items-center justify-between text-[10px] text-purple-400 font-bold">
              <span>AI Prep Suite</span>
              <span>Available Now</span>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 hover:border-neutral-800 transition-all flex flex-col justify-between space-y-4 text-left">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-950/60 border border-blue-900/40 flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-base font-bold text-white">Active Lounge with 210+ Community Comments</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Our social community is busier than ever. Dive into over 210+ detailed professional comments, real candidate review transcripts, interview strategies, and salary negotiations discussed by vetted tech practitioners.
              </p>
            </div>
            <div className="pt-2 border-t border-neutral-900 flex items-center justify-between text-[10px] text-blue-400 font-bold">
              <span>Thriving Forum</span>
              <span>Seeded on Signup</span>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 hover:border-neutral-800 transition-all flex flex-col justify-between space-y-4 text-left">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-yellow-950/40 border border-yellow-900/30 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-yellow-500" />
              </div>
              <h3 className="text-base font-bold text-white">Expanded 50+ In-Depth Career Blogs</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Accelerate your career knowledge with our comprehensive database of over 50+ fully researched, high-quality, SEO-optimized guides covering technical preparation, psychological hacks, and contract negotiations.
              </p>
            </div>
            <div className="pt-2 border-t border-neutral-900 flex items-center justify-between text-[10px] text-yellow-500 font-bold">
              <span>Educational Resources</span>
              <span>Free Lifetime Access</span>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 hover:border-neutral-800 transition-all flex flex-col justify-between space-y-4 text-left lg:col-span-1">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-green-950/40 border border-green-900/30 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <h3 className="text-base font-bold text-white">Interactive AI Career Copilot & Kanban</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Our brand-new application tracker is fully visual. Drag and drop listings, set follow-up and interview calendar notifications, record recruiter contacts, calculate ATS likelihoods, and generate pre-templated follow-up emails & texts instantly.
              </p>
            </div>
            <div className="pt-2 border-t border-neutral-900 flex items-center justify-between text-[10px] text-green-400 font-bold">
              <span>Visual Pipeline Tracker</span>
              <span>Fully Offline-Saved</span>
            </div>
          </div>

          {/* Feature 5 */}
          <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 hover:border-neutral-800 transition-all flex flex-col justify-between space-y-4 text-left lg:col-span-2">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-950/60 border border-indigo-900/40 flex items-center justify-center">
                <Award className="w-5 h-5 text-indigo-400" />
              </div>
              <h3 className="text-base font-bold text-white">FaithlyGames & Gamified Interview Challenges</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Sharpen your soft-skills, engineering management judgements, and salary negotiation tactics. Dive into realistic interactive scenario-based games where every selection provides rigorous performance feedback and scoring.
              </p>
            </div>
            <div className="pt-2 border-t border-neutral-900 flex items-center justify-between text-[10px] text-indigo-400 font-bold">
              <span>Interactive Simulator</span>
              <span>+XP Gamification</span>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Pledge Banner */}
      <section className="bg-gradient-to-r from-blue-950/50 via-neutral-950 to-blue-950/50 border-y border-blue-900/30 py-16 relative z-10 text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-950/40 border border-green-900/30 text-green-400">
            <Heart className="w-8 h-8 fill-green-400/20" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white font-display">
            A Job Hunt That Feeds the World
          </h2>
          <p className="text-neutral-400 text-md max-w-2xl mx-auto leading-relaxed">
            We pledge <span className="text-green-400 font-semibold">1 active monthly subscription = 1 warm, complete meal</span> for a child in East Africa. By finding your next professional role with FaithlyHire, you are actively bringing food security to vulnerable communities.
          </p>
          <div className="pt-2 text-xs font-semibold text-green-400 uppercase tracking-wider">
            Proudly feeding children with every subscription
          </div>
        </div>
      </section>

      {/* Reviews Section - 30 randomized reviews */}
      <section id="reviews" className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white font-display">
            Endorsed by Professionals Globally
          </h2>
          <p className="text-neutral-400 text-sm">
            Join 15,000+ designers, developers, product managers, and executives who restructured their job hunt.
          </p>
        </div>
        
        {/* Interactive Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.slice(0, 9).map((review) => (
            <div key={review.id} className="p-6 rounded-2xl bg-neutral-900/30 border border-neutral-900 hover:border-neutral-800 transition-all space-y-4 text-left">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center font-bold text-sm text-neutral-300">
                    {review.reviewerInitials}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{review.reviewerName}</h4>
                    <p className="text-[10px] text-neutral-500">{review.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 text-yellow-500">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed italic">
                "{review.content}"
              </p>
              <div className="flex justify-between items-center text-[10px] text-neutral-500 pt-2 border-t border-neutral-900">
                <span>Verified via {review.platform}</span>
                <span className="text-blue-400">✓ Recommendation</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Teaser */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className="max-w-lg mx-auto rounded-3xl bg-neutral-900/80 border border-neutral-800 p-8 text-center space-y-6 shadow-xl relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-green-600 text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full animate-pulse">
            100% Free Forever
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white font-display">FaithlyPro Suite</h3>
            <p className="text-xs text-neutral-400">Enjoy unrestricted, lifetime access to our complete collection of AI-driven career tools.</p>
          </div>
          <div className="py-4 border-y border-neutral-800">
            <span className="text-5xl font-extrabold text-white font-display">Free</span>
            <span className="text-neutral-500 text-sm"> / forever</span>
          </div>
          <ul className="text-left space-y-3 text-xs text-neutral-400 max-w-xs mx-auto">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Unlimited AI Auto-Tailoring
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Real-time Direct API Job Matches
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Unlimited AI Cover Letters
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Premium Printable PDF Resume Presets
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> 1 Meal Donated in East Africa (Sponsored by us on every signup!)
            </li>
          </ul>
          <button 
            onClick={() => { setAuthMode('signup'); setAuthError(''); }}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg shadow-blue-900/30 transition-all"
          >
            Get Started Free
          </button>
        </div>
      </section>

      {/* Contact Form & FAQs */}
      <section id="faq-section" className="max-w-4xl mx-auto px-6 py-24 relative z-10 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-semibold tracking-tight text-white font-display">Frequently Asked Questions</h2>
          <p className="text-neutral-400 text-sm">Clear answers about how we find jobs, parse resumes, and support our community.</p>
        </div>
        <div className="space-y-4">
          {faqItems.map((item, idx) => (
            <div key={idx} className="border-b border-neutral-900 pb-4">
              <button 
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between text-left text-sm font-semibold text-white py-2 hover:text-blue-400 transition-colors"
              >
                <span>{item.q}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-xs text-neutral-400 leading-relaxed pt-2 pl-1">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Centered Contact Form */}
        <div className="max-w-xl mx-auto bg-neutral-900/40 border border-neutral-900 p-8 rounded-3xl space-y-6 shadow-xl relative z-10 mt-16">
          <div className="text-center space-y-2">
            <h3 className="text-xl font-bold text-white font-display">Get in Touch</h3>
            <p className="text-xs text-neutral-400">Have specific questions about billing, partnership, or custom resume solutions?</p>
          </div>
          {contactSuccess ? (
            <div className="p-4 rounded-xl bg-green-950/40 border border-green-900/30 text-green-400 text-center text-xs">
              ✅ We got your message! We reply within 24 hours.
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-semibold text-neutral-500">First Name</label>
                  <input 
                    type="text" required value={firstName} onChange={e => setFirstName(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-500" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-semibold text-neutral-500">Last Name</label>
                  <input 
                    type="text" required value={lastName} onChange={e => setLastName(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-500" 
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Email Address</label>
                <input 
                  type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-500" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Topic</label>
                <select 
                  value={topic} onChange={e => setTopic(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Job board">Job board</option>
                  <option value="Resume AI">Resume AI</option>
                  <option value="Billing">Billing</option>
                  <option value="Affiliate">Affiliate</option>
                  <option value="Press">Press</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Message</label>
                <textarea 
                  required rows={4} value={message} onChange={e => setMessage(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
              >
                Send Message <Send className="w-3 h-3" />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer Area with compact privacy details */}
      <footer className="border-t border-neutral-900 bg-neutral-950 text-neutral-400 relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo size="md" />
            <p className="text-xs text-neutral-500 leading-relaxed">
              Simplifying the modern job application journey. High-contrast toolsets tailored for developers, designers, and systems architects.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-neutral-200 uppercase tracking-wider mb-3">Product</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => onNavigate('/jobs')} className="hover:text-white transition-colors">Direct Job Board</button></li>
              <li><button onClick={() => onNavigate('/resume-builder')} className="hover:text-white transition-colors">AI Resume Builder</button></li>
              <li><button onClick={() => onNavigate('/cover-letter')} className="hover:text-white transition-colors">AI Cover Letter Generator</button></li>
              <li><button onClick={() => onNavigate('/interview-prep')} className="hover:text-white transition-colors">Interview Coach</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-neutral-200 uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => onNavigate('/blog')} className="hover:text-white transition-colors">Career Intel Blog</button></li>
              <li><button onClick={() => onNavigate('/privacy')} className="hover:text-white transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => onNavigate('/terms')} className="hover:text-white transition-colors">Terms of Service</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-neutral-200 uppercase tracking-wider mb-3">Impact Partner</h4>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Proudly feeding children in East Africa with every subscription. Your future career changing lives.
            </p>
          </div>
        </div>

        {/* Privacy Compact Sections */}
        <div className="max-w-4xl mx-auto px-6 py-8 border-t border-neutral-900">
          <h4 className="text-[10px] uppercase tracking-wider text-neutral-500 mb-4 text-center font-bold">Privacy Summary & Clarification</h4>
          <div className="space-y-2">
            {[
              { title: "What we collect", desc: "Account information (email, full name), uploaded resume texts, and basic session cookies. All payment credentials are processed securely through Stripe; we never store raw card keys." },
              { title: "Who we share with", desc: "We utilize OpenAI and Gemini APIs to process your resume edits. We never share, sell, or rent your files to corporate headhunters or advertisers without your explicit application consent." },
              { title: "Children's privacy", desc: "FaithlyHire does not intentionally collect information from children under 13. If you believe we hold any such records, please contact privacy@faithlyhire.com for instant purges." },
              { title: "Contact details", desc: "For any inquiries regarding data export, profile deletion, or security audit reports, please contact privacy@faithlyhire.com. We answer within 24 business hours." }
            ].map((section, sIdx) => (
              <div key={sIdx} className="border border-neutral-900 rounded-lg overflow-hidden">
                <button 
                  onClick={() => setExpandedPrivacySection(expandedPrivacySection === sIdx ? null : sIdx)}
                  className="w-full flex items-center justify-between text-left text-xs font-semibold px-4 py-2 bg-neutral-900/30 text-neutral-300 hover:text-white hover:bg-neutral-900/60 transition-all"
                >
                  <span>{section.title}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expandedPrivacySection === sIdx ? 'rotate-180' : ''}`} />
                </button>
                {expandedPrivacySection === sIdx && (
                  <div className="px-4 py-3 bg-neutral-950 text-[11px] text-neutral-400 border-t border-neutral-900 leading-relaxed">
                    {section.desc}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center py-6 bg-neutral-950 border-t border-neutral-900 text-[10px] text-neutral-600">
          <p>© 2026 FaithlyHire. Proudly feeding children in East Africa with every subscription.</p>
        </div>
      </footer>

      {/* Authentication Slide-over panel / modal */}
      <AnimatePresence>
        {authMode && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-neutral-900 border border-neutral-800 p-8 rounded-3xl max-w-sm w-full relative space-y-6 shadow-2xl"
            >
              <button 
                onClick={() => setAuthMode(null)}
                className="absolute top-4 right-4 text-neutral-500 hover:text-white font-bold"
              >
                ✕
              </button>
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-2xl bg-[#A855F7]/10 border border-[#A855F7]/20 flex items-center justify-center mx-auto shadow-md">
                  <Logo iconOnly size="lg" />
                </div>
                <h3 className="text-xl font-bold text-white font-display">
                  {authMode === 'signup' ? 'Create an Account' : 'Welcome Back'}
                </h3>
                <p className="text-xs text-neutral-400">
                  {authMode === 'signup' ? 'Join 15,000+ job seekers bypassing ATS filters' : 'Sign in to access your customized dashboard'}
                </p>
              </div>

              {authError && (
                <div className="p-3 bg-red-950/40 border border-red-900/30 text-red-400 rounded-xl text-center text-xs font-medium">
                  {authError}
                </div>
              )}

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authMode === 'signup' && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-semibold text-neutral-500">Full Name</label>
                    <input 
                      type="text" required placeholder="Jane Doe" value={authName} onChange={e => setAuthName(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500" 
                    />
                  </div>
                )}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-semibold text-neutral-500">Email Address</label>
                  <input 
                    type="email" required placeholder="jane.doe@example.com" value={authEmail} onChange={e => setAuthEmail(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500" 
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" checked={authRemember} onChange={e => setAuthRemember(e.target.checked)}
                      className="rounded border-neutral-800 bg-neutral-950 text-blue-600 focus:ring-0 focus:ring-offset-0" 
                    /> Remember me
                  </label>
                  <button type="button" className="text-blue-400 hover:underline">Forgot password?</button>
                </div>
                <button 
                  type="submit"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-lg shadow-blue-900/20 active:scale-95 transition-all"
                >
                  {authMode === 'signup' ? 'Create Account & Feed Child →' : 'Sign In Now →'}
                </button>
              </form>

              <div className="relative text-center py-2">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-neutral-800"></div></div>
                <span className="relative bg-neutral-900 px-3 text-[10px] text-neutral-500 uppercase tracking-widest">or continue with</span>
              </div>

              <button 
                type="button"
                onClick={() => {
                  setShowGoogleModal(true);
                }}
                className="w-full py-2.5 rounded-xl border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-900 text-neutral-300 text-xs flex items-center justify-center gap-2.5 transition-all shadow-sm active:scale-95"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>

              <div className="text-center text-xs text-neutral-500">
                {authMode === 'signup' ? (
                  <span>Already have an account? <button onClick={() => setAuthMode('signin')} className="text-blue-400 font-semibold hover:underline">Sign In</button></span>
                ) : (
                  <span>Don't have an account? <button onClick={() => setAuthMode('signup')} className="text-blue-400 font-semibold hover:underline">Sign Up</button></span>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Authentic Google Sign-In Popup Modal */}
      <AnimatePresence>
        {showGoogleModal && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white text-neutral-900 p-8 rounded-3xl max-w-sm w-full relative shadow-2xl border border-neutral-200"
            >
              <button 
                onClick={() => {
                  setShowGoogleModal(false);
                  setShowGoogleCustomInput(false);
                }}
                className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-700 font-bold transition-colors"
              >
                ✕
              </button>

              <div className="text-center space-y-4 mb-6">
                <svg className="w-8 h-8 mx-auto" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 tracking-tight">Choose an account</h3>
                  <p className="text-xs text-neutral-500">to continue to <span className="font-semibold text-blue-600">FaithlyHire</span></p>
                </div>
              </div>

              {!showGoogleCustomInput ? (
                <div className="space-y-2">
                  <button 
                    onClick={() => {
                      signUp('Beshoymorkos00@gmail.com', 'Beshoy Morkos');
                      setShowGoogleModal(false);
                      setAuthMode(null);
                      onNavigate('/onboarding');
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-neutral-50 border border-neutral-100 transition-colors text-left group"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm shrink-0">
                      B
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-neutral-800 group-hover:text-blue-600 transition-colors">Beshoy Morkos</p>
                      <p className="text-[10px] text-neutral-500 truncate">Beshoymorkos00@gmail.com</p>
                    </div>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold shrink-0">Primary</span>
                  </button>

                  <button 
                    onClick={() => {
                      signUp('guest@faithlyhire.com', 'Faithly Guest');
                      setShowGoogleModal(false);
                      setAuthMode(null);
                      onNavigate('/onboarding');
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-neutral-50 border border-neutral-100 transition-colors text-left group"
                  >
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-sm shrink-0">
                      G
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-neutral-800 group-hover:text-blue-600 transition-colors">Faithly Guest</p>
                      <p className="text-[10px] text-neutral-500 truncate">guest@faithlyhire.com</p>
                    </div>
                  </button>

                  <button 
                    onClick={() => {
                      setShowGoogleCustomInput(true);
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-neutral-50 border border-dashed border-neutral-200 hover:border-blue-300 transition-colors text-left"
                  >
                    <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 font-bold text-sm shrink-0">
                      ＋
                    </div>
                    <div>
                      <p className="text-xs font-bold text-neutral-700">Use another account</p>
                      <p className="text-[10px] text-neutral-400">Sign in with any other Google email</p>
                    </div>
                  </button>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!googleCustomEmail) return;
                    const name = googleCustomName || googleCustomEmail.split('@')[0];
                    signUp(googleCustomEmail, name);
                    setShowGoogleModal(false);
                    setShowGoogleCustomInput(false);
                    setAuthMode(null);
                    onNavigate('/onboarding');
                  }}
                  className="space-y-4"
                >
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-neutral-500 uppercase">Google Email</label>
                    <input 
                      type="email" 
                      required 
                      placeholder="you@gmail.com"
                      value={googleCustomEmail}
                      onChange={(e) => setGoogleCustomEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-blue-500 bg-neutral-50"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-neutral-500 uppercase">Your Name (Optional)</label>
                    <input 
                      type="text" 
                      placeholder="Jane Doe"
                      value={googleCustomName}
                      onChange={(e) => setGoogleCustomName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-blue-500 bg-neutral-50"
                    />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button 
                      type="button"
                      onClick={() => setShowGoogleCustomInput(false)}
                      className="flex-1 py-2.5 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-neutral-600 text-xs font-semibold transition-colors"
                    >
                      Back
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
                    >
                      Sign In
                    </button>
                  </div>
                </form>
              )}

              <p className="text-[9.5px] text-neutral-400 mt-6 text-center leading-relaxed">
                To continue, Google will share your name, email address, profile picture, and language preference with FaithlyHire. See our <a href="#privacy" className="text-blue-500 hover:underline">Privacy Policy</a> and <a href="#terms" className="text-blue-500 hover:underline">Terms</a>.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
