import React, { useState, useEffect } from 'react';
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

  // Interactive How-it-Works Active Step State
  const [activeStep, setActiveStep] = useState(0);

  // Interactive How-it-Works Auto-Transition
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 7);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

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
      </header>      {/* Hero Section */}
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
 
        {/* Rapidly Scrolling Live Job Feed on the right */}
        <div className="lg:col-span-5 relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#8B5CF6]/20 to-[#6D4AFF]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-md mx-auto p-4 rounded-3xl border border-neutral-800/80 bg-neutral-900/60 backdrop-blur-md shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between mb-4 border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 font-mono">LIVE CAREER STREAMING</span>
              </div>
              <span className="text-[9px] font-mono text-neutral-500">CYCLE: 15M</span>
            </div>
            
            {/* Scroll Container */}
            <div className="h-[360px] overflow-hidden relative">
              <div className="animate-marquee-vertical space-y-4 py-2">
                {[
                  { id: 'm-1', title: 'Senior Product Designer', company: 'Airbnb', location: 'San Francisco, CA', match: '98% Match', salary: '$165,000/yr', type: 'Remote' },
                  { id: 'm-2', title: 'AI Developer (Agents)', company: 'Vercel', location: 'New York, NY', match: '99% Match', salary: '$185,000/yr', type: 'Remote' },
                  { id: 'm-3', title: 'Staff Full-Stack Engineer', company: 'Stripe', location: 'Austin, TX', match: '96% Match', salary: '$190,000/yr', type: 'Hybrid' },
                  { id: 'm-4', title: 'Machine Learning Architect', company: 'OpenAI', location: 'San Francisco, CA', match: '98% Match', salary: '$210,000/yr', type: 'Remote' },
                  { id: 'm-5', title: 'Growth Product Lead', company: 'Figma', location: 'New York, NY', match: '92% Match', salary: '$145,000/yr', type: 'Remote' },
                  { id: 'm-6', title: 'Senior UI Engineer', company: 'Shopify', location: 'Toronto, ON', match: '95% Match', salary: '$150,000/yr', type: 'Remote' },
                  // Duplicated for infinite loop
                  { id: 'm-1-d', title: 'Senior Product Designer', company: 'Airbnb', location: 'San Francisco, CA', match: '98% Match', salary: '$165,000/yr', type: 'Remote' },
                  { id: 'm-2-d', title: 'AI Developer (Agents)', company: 'Vercel', location: 'New York, NY', match: '99% Match', salary: '$185,000/yr', type: 'Remote' },
                  { id: 'm-3-d', title: 'Staff Full-Stack Engineer', company: 'Stripe', location: 'Austin, TX', match: '96% Match', salary: '$190,000/yr', type: 'Hybrid' },
                  { id: 'm-4-d', title: 'Machine Learning Architect', company: 'OpenAI', location: 'San Francisco, CA', match: '98% Match', salary: '$210,000/yr', type: 'Remote' },
                  { id: 'm-5-d', title: 'Growth Product Lead', company: 'Figma', location: 'New York, NY', match: '92% Match', salary: '$145,000/yr', type: 'Remote' },
                  { id: 'm-6-d', title: 'Senior UI Engineer', company: 'Shopify', location: 'Toronto, ON', match: '95% Match', salary: '$150,000/yr', type: 'Remote' },
                ].map((job, idx) => (
                  <div 
                    key={`${job.id}-${idx}`}
                    className="p-4 rounded-xl border border-neutral-800 bg-neutral-950/80 hover:border-blue-500/30 transition-all select-none group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-blue-950/40 border border-blue-900/30 flex items-center justify-center font-extrabold text-[10px] text-blue-400">
                          {job.company.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">{job.title}</h4>
                          <p className="text-[10px] text-neutral-400">{job.company} • {job.location}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-green-950/40 text-green-400 border border-green-900/30 rounded-full animate-pulse shrink-0">
                        {job.match}
                      </span>
                    </div>
                    <div className="flex gap-2 items-center text-[9px] text-neutral-500 font-mono">
                      <span className="px-1.5 py-0.5 bg-neutral-900 rounded border border-neutral-800">{job.type}</span>
                      <span className="px-1.5 py-0.5 bg-neutral-900 rounded border border-neutral-800 text-blue-400 font-bold ml-auto">{job.salary}</span>
                    </div>
                  </div>
                ))}
              </div>
              {/* Fade masks */}
              <div className="absolute top-0 inset-x-0 h-6 bg-gradient-to-b from-neutral-900/90 to-transparent pointer-events-none z-10" />
              <div className="absolute bottom-0 inset-x-0 h-6 bg-gradient-to-t from-neutral-900/90 to-transparent pointer-events-none z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Live Job Ticker Marquee (LTR / Left-to-Right) */}
      <div className="w-full bg-blue-950/40 border-y border-blue-900/30 py-4 overflow-hidden whitespace-nowrap relative z-10">
        <div className="flex animate-marquee-ltr space-x-12 select-none">
          {/* Track Group 1 */}
          <div className="flex items-center space-x-12 text-xs font-extrabold tracking-wider uppercase text-blue-400">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" /> 🌍 REMOTE ROLES UPDATED EVERY 15 MINUTES</span>
            <span>•</span>
            <span className="text-white bg-blue-600/30 border border-blue-500/20 px-2.5 py-0.5 rounded-full">💼 500,000+ TOTAL JOBS INDEXED WEEKLY</span>
            <span>•</span>
            <span>💎 EXCLUSIVELY SHIELDED FROM LINKEDIN OUTLET SPAM</span>
            <span>•</span>
            <span className="text-green-400">💚 EVERY SUBSCRIPTION PROVIDES A NUTRITIOUS MEAL TO A CHILD</span>
            <span>•</span>
            <span>🚀 94% SUCCESSFUL INTERVIEW RATE BYPASS</span>
          </div>
          {/* Track Group 2 */}
          <div className="flex items-center space-x-12 text-xs font-extrabold tracking-wider uppercase text-blue-400">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" /> 🌍 REMOTE ROLES UPDATED EVERY 15 MINUTES</span>
            <span>•</span>
            <span className="text-white bg-blue-600/30 border border-blue-500/20 px-2.5 py-0.5 rounded-full">💼 500,000+ TOTAL JOBS INDEXED WEEKLY</span>
            <span>•</span>
            <span>💎 EXCLUSIVELY SHIELDED FROM LINKEDIN OUTLET SPAM</span>
            <span>•</span>
            <span className="text-green-400">💚 EVERY SUBSCRIPTION PROVIDES A NUTRITIOUS MEAL TO A CHILD</span>
            <span>•</span>
            <span>🚀 94% SUCCESSFUL INTERVIEW RATE BYPASS</span>
          </div>
        </div>
      </div>

      {/* How it Works Section (7 steps, Interactive Inside-Engine Emulator) */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-900/30 text-[10px] font-bold text-blue-400 uppercase tracking-widest">
            🛡️ LIVE ENGINE SIMULATOR
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white font-display">
            A Structured Journey to Your Next Offer
          </h2>
          <p className="text-neutral-400 text-sm max-w-lg mx-auto">
            We re-engineered the complete job hunt process. Click through the steps below to see how our AI Core engine automates matching, tailoring, and interviewing from the inside.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Stepper column (Left side) */}
          <div className="lg:col-span-5 space-y-3 flex flex-col justify-center">
            {howItWorksSteps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden group flex gap-4 items-center ${
                    isActive 
                      ? 'bg-neutral-900/80 border-blue-500/50 shadow-lg shadow-blue-950/20 translate-x-2' 
                      : 'bg-neutral-950/20 border-neutral-900/60 hover:border-neutral-850 hover:bg-neutral-900/20'
                  }`}
                >
                  {/* Active highlight line */}
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#8B5CF6] to-[#6D4AFF]" />
                  )}
                  
                  {/* Number Badge */}
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-all shrink-0 ${
                    isActive 
                      ? 'bg-blue-600 text-white scale-110 shadow-md shadow-blue-500/35' 
                      : 'bg-neutral-900 border border-neutral-800 text-neutral-400 group-hover:text-neutral-200'
                  }`}>
                    0{idx + 1}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className={`text-sm font-bold transition-colors ${
                      isActive ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'
                    }`}>
                      {step.title}
                    </h3>
                    <p className={`text-xs mt-1 leading-relaxed transition-all truncate ${
                      isActive ? 'text-neutral-300' : 'text-neutral-500'
                    }`}>
                      {step.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Engine Emulator Panel (Right side) */}
          <div className="lg:col-span-7 rounded-3xl border border-neutral-800/80 bg-neutral-900/40 backdrop-blur-md p-6 flex flex-col min-h-[460px] relative overflow-hidden shadow-2xl justify-between">
            {/* Background glowing blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
            
            {/* Console Header */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800/60 relative z-10 shrink-0">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[10px] text-neutral-400 font-mono ml-3 border-l border-neutral-800 pl-3">
                  faithlyhire_core_engine.sh
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[9px] text-emerald-400">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                <span>STATE_ACTIVE: STEP_0{activeStep + 1}</span>
              </div>
            </div>

            {/* Simulated Live Display Content (Takes up maximum height) */}
            <div className="flex-1 py-6 flex flex-col justify-center relative z-10 min-h-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="w-full flex-1 flex flex-col justify-center"
                >
                  {/* Step 1 Emulator: Resume Upload / Parsing */}
                  {activeStep === 0 && (
                    <div className="space-y-4 max-w-md mx-auto w-full">
                      <div className="border-2 border-dashed border-neutral-800 rounded-2xl p-6 text-center bg-neutral-950/40 relative overflow-hidden">
                        {/* Scanning Laser Line */}
                        <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-md shadow-blue-500/50 animate-[bounce_2.5s_infinite]" />
                        
                        <Briefcase className="w-10 h-10 text-blue-500 mx-auto mb-3 animate-pulse" />
                        <p className="text-xs font-bold text-white mb-1">Resume_Draft.pdf</p>
                        <p className="text-[10px] text-neutral-500">45.2 KB • Schema Parsing Mode</p>
                        
                        {/* Progress Bar */}
                        <div className="w-32 h-1 bg-neutral-800 rounded-full mx-auto mt-4 overflow-hidden">
                          <div className="h-full bg-blue-500 animate-[pulse_1.5s_infinite] w-[85%]" />
                        </div>
                      </div>
                      {/* Log Screen */}
                      <div className="bg-neutral-950/80 rounded-xl p-3 border border-neutral-800 font-mono text-[10px] space-y-1.5 text-neutral-400 text-left">
                        <p className="text-blue-400 font-bold">[CORE_ANALYZER] Loading PDF file buffer...</p>
                        <p className="text-emerald-400">[SUCCESS] Text extraction layer online (314 tokens)</p>
                        <p className="text-neutral-500">[NODES] Extracted Work Experience, Skills, Education</p>
                      </div>
                    </div>
                  )}

                  {/* Step 2 Emulator: Objectives and Compensation */}
                  {activeStep === 1 && (
                    <div className="space-y-4 max-w-sm mx-auto w-full text-left">
                      <h4 className="text-xs font-bold uppercase text-neutral-400 font-mono mb-2">Configure Target Profiles:</h4>
                      <div className="space-y-2">
                        {[
                          { label: 'Role Title Target', val: 'Senior Product Designer', status: 'MATCHED' },
                          { label: 'Workspace Preferences', val: '100% Fully Remote', status: 'MATCHED' },
                          { label: 'Target Base Salary', val: '$165,000 - $190,000/yr', status: 'MATCHED' },
                        ].map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-neutral-950/60 border border-neutral-800">
                            <div>
                              <p className="text-[9px] text-neutral-500 font-mono uppercase">{item.label}</p>
                              <p className="text-xs font-bold text-white mt-0.5">{item.val}</p>
                            </div>
                            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 font-bold border border-emerald-900/20">
                              {item.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3 Emulator: Direct Site Crawler */}
                  {activeStep === 2 && (
                    <div className="space-y-3 w-full font-mono text-left">
                      <div className="bg-neutral-950/80 rounded-xl p-4 border border-neutral-800 text-[10px] space-y-1.5 text-neutral-400 h-[180px] overflow-hidden relative">
                        {/* Flowing Crawler Log */}
                        <p className="text-neutral-500">// Bypassing aggregate middle-man boards...</p>
                        <p className="text-blue-400">[CRAWLER_NODE_12] Querying airbnb.com/careers/design...</p>
                        <p className="text-emerald-400">{"->"} [FOUND] "Senior UI/UX Specialist" (Direct site ID: #44019)</p>
                        <p className="text-blue-400">[CRAWLER_NODE_15] Querying figma.com/careers/engineering...</p>
                        <p className="text-emerald-400">{"->"} [FOUND] "Staff Frontend Architect" (Direct site ID: #82103)</p>
                        <p className="text-neutral-500">[SHIELD] Blocked 12 sponsored/duplicate spam listings</p>
                        <p className="text-blue-400">[CRAWLER_NODE_09] Querying stripe.com/careers/jobs...</p>
                        <p className="text-emerald-400">{"->"} [FOUND] "Senior Product Engineer" (Direct site ID: #59102)</p>
                        <p className="text-yellow-400 animate-pulse">● Querying OpenAI API endpoint for real-time validation...</p>
                        <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-neutral-950/90 to-transparent pointer-events-none" />
                      </div>
                    </div>
                  )}

                  {/* Step 4 Emulator: ATS Match Analysis */}
                  {activeStep === 3 && (
                    <div className="space-y-4 max-w-sm mx-auto w-full text-center">
                      {/* Interactive Radar Percentage */}
                      <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="64" cy="64" r="52" stroke="#1f2937" strokeWidth="5" fill="transparent" />
                          <circle cx="64" cy="64" r="52" stroke="#8B5CF6" strokeWidth="6" fill="transparent" strokeDasharray="326" strokeDashoffset="6" className="animate-[pulse_1.5s_infinite]" />
                        </svg>
                        <div className="absolute text-center">
                          <p className="text-2xl font-extrabold text-white">98%</p>
                          <p className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest">ATS MATCH</p>
                        </div>
                      </div>
                      
                      {/* Keyword tags */}
                      <div className="flex flex-wrap gap-2 justify-center">
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/40 text-emerald-400 font-bold border border-emerald-900/30">✔ STAR Metrics</span>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/40 text-emerald-400 font-bold border border-emerald-900/30">✔ Figma Design Systems</span>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/40 text-emerald-400 font-bold border border-emerald-900/30">✔ React Concurrent Mode</span>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-red-950/40 text-red-400 font-bold border border-red-900/30">✖ Python Automation (Auto-Fixing)</span>
                      </div>
                    </div>
                  )}

                  {/* Step 5 Emulator: One-Click Resume Tailoring */}
                  {activeStep === 4 && (
                    <div className="space-y-3 w-full text-left">
                      <div className="p-3 rounded-xl border border-red-950/30 bg-red-950/10 text-xs">
                        <span className="text-[8px] font-mono uppercase bg-red-900/40 px-1.5 py-0.5 rounded text-red-400 font-bold">Original Bullet:</span>
                        <p className="text-neutral-400 mt-1 font-sans leading-relaxed">
                          "I was responsible for designing the checkout page layout and fixing layout bugs for international buyers."
                        </p>
                      </div>
                      <div className="p-3 rounded-xl border border-emerald-500/20 bg-emerald-950/10 text-xs animate-[pulse_2s_infinite]">
                        <span className="text-[8px] font-mono uppercase bg-emerald-900/40 px-1.5 py-0.5 rounded text-emerald-400 font-bold">Optimized STAR Metric:</span>
                        <p className="text-white mt-1 font-sans font-medium leading-relaxed">
                          "Spearheaded international checkout re-design using localized user-flows, <span className="text-emerald-400 font-bold">slashing drop-offs by 24%</span> and directly driving <span className="text-emerald-400 font-bold">+$1.2M in annual ARR</span>."
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Step 6 Emulator: Cover Letter Draft */}
                  {activeStep === 5 && (
                    <div className="space-y-3 w-full text-left font-mono">
                      <div className="bg-neutral-950/80 rounded-xl p-4 border border-neutral-800 text-[10px] space-y-2 text-neutral-400">
                        <p className="text-neutral-500">// Customized Letter Alignment with Airbnb Culture</p>
                        <p className="text-blue-400">To: Airbnb Hiring Committee</p>
                        <p className="text-neutral-300">
                          Dear Airbnb Design Team,
                        </p>
                        <p className="text-neutral-300 leading-relaxed text-left">
                          As a designer who believes deeply in belong-anywhere experiences, I was thrilled to find your unlisted Senior Product Designer opening... Your focus on host enablement perfectly aligns with my record of reducing merchant onboarding times by 42%... <span className="animate-[ping_1.5s_infinite] font-extrabold text-blue-400">|</span>
                        </p>
                        <div className="flex gap-2 pt-2 border-t border-neutral-900 text-[8px] uppercase font-bold text-neutral-500">
                          <span>Tone: Confident</span>
                          <span>•</span>
                          <span>Alignment: 100%</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 7 Emulator: Interview Practice Coaching */}
                  {activeStep === 6 && (
                    <div className="space-y-4 max-w-sm mx-auto w-full text-left">
                      <div className="flex items-center gap-3 p-3 rounded-2xl bg-neutral-950/60 border border-neutral-800">
                        <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center font-extrabold text-xs text-blue-400 animate-pulse">
                          🎙
                        </div>
                        <div>
                          <p className="text-[9px] text-neutral-500 font-mono">AI VOICE INTERVIEW PROMPT</p>
                          <p className="text-xs font-bold text-white mt-0.5">"How do you handle grid alignments in large dashboards?"</p>
                        </div>
                      </div>
                      
                      {/* Live Feedback Board */}
                      <div className="p-3 rounded-xl bg-neutral-950/80 border border-neutral-800 text-xs text-neutral-300 space-y-1.5">
                        <div className="flex justify-between text-[10px] font-bold">
                          <span className="text-emerald-400 font-mono font-bold">STAR CRITIQUE RATIO:</span>
                          <span className="text-white">94% PERFECT</span>
                        </div>
                        <p className="text-[10px] leading-relaxed text-neutral-400">
                          Excellent structured delivery. You successfully outlined the **Situation**, detailed the **Action** steps taken with Figma, and backed it up with numerical **Results**.
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Console Footer */}
            <div className="flex items-center justify-between border-t border-neutral-800/60 pt-4 relative z-10 shrink-0">
              <span className="text-[10px] text-neutral-500 font-mono uppercase">
                AUTOMATION: 4.5S / LOOP
              </span>
              <div className="flex gap-1.5">
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeStep === i ? 'w-6 bg-blue-500' : 'w-2 bg-neutral-800 hover:bg-neutral-700'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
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

          {/* High-Energy Rapid Moving Brands Placement Marquee */}
          <div className="w-full bg-neutral-900/20 border-y border-neutral-900/60 py-4 overflow-hidden whitespace-nowrap relative mt-8 select-none">
            <p className="text-[10px] font-bold tracking-widest text-[#8B5CF6] uppercase mb-3">Our Candidates Placed At</p>
            <div className="flex animate-marquee-ltr space-x-12">
              <div className="flex items-center space-x-12 text-sm font-bold text-neutral-400">
                <span className="flex items-center gap-2"><span className="text-lg">🤖</span> OpenAI</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">💳</span> Stripe</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">🔍</span> Google</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">🏡</span> Airbnb</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">♾️</span> Meta</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">💻</span> Microsoft</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">🎨</span> Figma</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">🎬</span> Netflix</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">🍎</span> Apple</span>
              </div>
              <div className="flex items-center space-x-12 text-sm font-bold text-neutral-400">
                <span className="flex items-center gap-2"><span className="text-lg">🤖</span> OpenAI</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">💳</span> Stripe</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">🔍</span> Google</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">🏡</span> Airbnb</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">♾️</span> Meta</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">💻</span> Microsoft</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">🎨</span> Figma</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">🎬</span> Netflix</span>
                <span>•</span>
                <span className="flex items-center gap-2"><span className="text-lg">🍎</span> Apple</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Interactive Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.slice(0, 9).map((review) => {
            // Unsplash Candidate Avatars Mapping
            const getAvatarUrl = (id: string, initials: string) => {
              const avatars: Record<string, string> = {
                'rev-1': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80', // Marcus Vance
                'rev-2': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80', // Elena Rostova
                'rev-3': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80', // David Kojo
                'rev-4': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80', // Sarah Jenkins
                'rev-5': 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80', // Hiroshi Tanaka
                'rev-6': 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80', // Sophia Lin
                'rev-7': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80', // Liam Carter
                'rev-8': 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=100&h=100&q=80', // Amara Okafor
                'rev-9': 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=100&h=100&q=80', // Mateo Silva
              };
              return avatars[id] || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(initials)}`;
            };

            // Custom high-energy tool tags & achievement labels
            const getReviewTag = (id: string) => {
              const tags: Record<string, { label: string; outcome: string; color: string }> = {
                'rev-1': { label: '⚡ AI Resume Builder', outcome: '+$35k Salary Boost', color: 'bg-blue-950/40 text-blue-400 border border-blue-900/30' },
                'rev-2': { label: '⚡ AI Resume Tailoring', outcome: 'Passed Screen in 12s', color: 'bg-purple-950/40 text-purple-400 border border-purple-900/30' },
                'rev-3': { label: '⚡ AI Career Employee', outcome: 'Bypassed LinkedIn spam', color: 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/30' },
                'rev-4': { label: '⚡ AI Interviewer Prep', outcome: 'Predicted 4/5 Qs', color: 'bg-amber-950/40 text-amber-400 border border-amber-900/30' },
                'rev-5': { label: '⚡ AI Cover Letter Draft', outcome: 'Tailored Tone Aligned', color: 'bg-pink-950/40 text-pink-400 border border-pink-900/30' },
                'rev-6': { label: '⚡ AI Resume Builder', outcome: 'Formed in 2 mins', color: 'bg-cyan-950/40 text-cyan-400 border border-cyan-900/30' },
                'rev-7': { label: '⚡ AI Career Employee', outcome: 'Found Direct Roles', color: 'bg-teal-950/40 text-teal-400 border border-teal-900/30' },
                'rev-8': { label: '⚡ AI Charity Pledge', outcome: '1 meal per active sub', color: 'bg-indigo-950/40 text-indigo-400 border border-indigo-900/30' },
                'rev-9': { label: '⚡ AI ATS Bypass Engine', outcome: 'Hired in 9 Days!', color: 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/30' },
              };
              return tags[id] || { label: '⚡ AI Suite Helper', outcome: 'Verified success', color: 'bg-blue-950/40 text-blue-400 border border-blue-900/30' };
            };

            const tagInfo = getReviewTag(review.id);
            const avatarUrl = getAvatarUrl(review.id, review.reviewerInitials);

            return (
              <div 
                key={review.id} 
                className="p-6 rounded-2xl bg-neutral-900/30 border border-neutral-900 hover:border-neutral-800 transition-all space-y-4 text-left relative overflow-hidden group hover:translate-y-[-2px] duration-300"
              >
                {/* Glowing subtle card gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                {/* Product tool tags */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className={`text-[9px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full ${tagInfo.color}`}>
                    {tagInfo.label}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-400 font-mono animate-pulse bg-emerald-950/30 px-2 py-0.5 rounded-lg">
                    {tagInfo.outcome}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1 relative z-10">
                  <div className="flex items-center gap-3">
                    <img 
                      src={avatarUrl} 
                      alt={review.reviewerName}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full border border-neutral-800 object-cover shrink-0 shadow-inner"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-white">{review.reviewerName}</h4>
                      <p className="text-[10px] text-neutral-500 font-medium">{review.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-yellow-500">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-neutral-300 leading-relaxed font-sans relative z-10 italic">
                  "{review.content}"
                </p>

                <div className="flex justify-between items-center text-[9px] text-neutral-500 pt-3 border-t border-neutral-900 relative z-10">
                  <span>Verified via {review.platform}</span>
                  <span className="text-blue-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5 text-blue-400" /> Professional Endorsement
                  </span>
                </div>
              </div>
            );
          })}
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

              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!googleCustomEmail) return;
                  const name = googleCustomName || googleCustomEmail.split('@')[0];
                  signUp(googleCustomEmail, name);
                  setShowGoogleModal(false);
                  setAuthMode(null);
                  onNavigate('/onboarding');
                }}
                className="space-y-4 text-left"
              >
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider font-mono">Google Email</label>
                  <input 
                    type="email" 
                    required 
                    autoFocus
                    placeholder="name@gmail.com"
                    value={googleCustomEmail}
                    onChange={(e) => setGoogleCustomEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-blue-500 bg-neutral-50 text-neutral-900 shadow-inner"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider font-mono">Your Name (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="Jane Doe"
                    value={googleCustomName}
                    onChange={(e) => setGoogleCustomName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-blue-500 bg-neutral-50 text-neutral-900 shadow-inner"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-semibold shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  Continue with Google
                </button>
              </form>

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
