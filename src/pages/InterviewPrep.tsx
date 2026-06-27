import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../store/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, Sparkles, Send, CheckCircle2, ChevronRight, HelpCircle, 
  BookOpen, Star, AlertCircle, RefreshCw, Volume2, User, Mic,
  Video, VideoOff, MicOff, VolumeX, PhoneOff, Award, MessageSquare, Shield, ShieldAlert, BadgeInfo
} from 'lucide-react';

// Import generated recruiter images
import sarahImg from '../assets/images/sarah_avatar_1782516714995.jpg';
import davidImg from '../assets/images/david_avatar_1782516726749.jpg';
import sophiaImg from '../assets/images/sophia_avatar_1782516739527.jpg';
import marcusImg from '../assets/images/marcus_avatar_1782516752845.jpg';

const RECRUITERS = [
  {
    id: 'sarah',
    name: 'Sarah Miller',
    role: 'Principal Tech Recruiter @ Google',
    persona: 'Professional, encouraging, focuses on high-level systems design and behavioral skills.',
    image: sarahImg,
    style: 'Warm & Professional',
    greetingText: "Hi there! I'm Sarah Miller. I've reviewed your background and the role details. Let's jump in. Could you start by introducing yourself and sharing what makes you the perfect candidate for this position?"
  },
  {
    id: 'david',
    name: 'David Chen',
    role: 'Staff Engineering Manager @ Stripe',
    persona: 'Thorough, technically deep, focuses on performance, reliability, scalability and debugging.',
    image: davidImg,
    style: 'Technical & Rigorous',
    greetingText: "Hello. I'm David Chen. Let's explore your engineering background. To start off, can you introduce yourself and briefly describe the most complex technical roadblock you've faced and how you resolved it?"
  },
  {
    id: 'sophia',
    name: 'Sophia Rodriguez',
    role: 'Director of Product Management @ Meta',
    persona: 'Strategic, analytical, focuses on product vision, design trade-offs and team leadership.',
    image: sophiaImg,
    style: 'Strategic & Visionary',
    greetingText: "Hi, I'm Sophia. Great to connect. Today, I'd like to understand how you balance strategic vision with delivery. Let's begin: walk me through your career highlight and why this specific role excites you."
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    role: 'VP of Human Resources @ Anthropic',
    persona: 'Empathetic, values-driven, focuses on culture fit, collaboration, conflict resolution and growth mindset.',
    image: marcusImg,
    style: 'Empathetic & Collaborative',
    greetingText: "Hello! Wonderful to meet you today. I'm Marcus, and I focus on team culture, values, and collaboration. Could you start by introducing yourself and sharing what kind of work environment enables you to do your best work?"
  },
  {
    id: 'elena',
    name: 'Dr. Elena Rostova',
    role: 'Clinical Operations Lead @ Kaiser Permanente',
    persona: 'Patient-centric, compliance-driven, focuses on healthcare workflows, HIPAA, and empathetic care delivery.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Clinical & Patient-Focused',
    greetingText: "Hello, I'm Dr. Elena Rostova. Clinical excellence and patient trust are our core priorities here. Please introduce yourself and explain how you handle high-pressure care delivery scenarios while staying fully compliant."
  },
  {
    id: 'james',
    name: 'James Sterling',
    role: 'M&A Managing Director @ Goldman Sachs',
    persona: 'Direct, highly quantitative, focuses on market trends, financial valuation, and rigorous work ethic.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Sharp & Quantitative',
    greetingText: "James Sterling here. Let's cut straight to the chase: walk me through your quantitative modeling background and how you formulate valuation hypotheses under extreme deadlines."
  },
  {
    id: 'chloe',
    name: 'Chloe Lafont',
    role: 'Brand Strategy Director @ LVMH Group',
    persona: 'Creative, aesthetic, focuses on global storytelling, prestige design choices, and consumer empathy.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Creative & Brand-Driven',
    greetingText: "Bonjour, I'm Chloe. Brand positioning is an art of prestige and deep narrative. Introduce yourself and share a brand narrative you designed that altered customer perception."
  },
  {
    id: 'vikram',
    name: 'Vikram Patel',
    role: 'Logistics Operations Lead @ Amazon Robotics',
    persona: 'Data-driven, process-oriented, focuses on conveyor pipelines, Lean Six Sigma, and inventory latency.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Systematic & Process-Oriented',
    greetingText: "Hi, Vikram here. Let's analyze your process engineering skills. What Lean principles have you applied to identify bottlenecks and speed up pipeline throughput?"
  },
  {
    id: 'amanda',
    name: 'Amanda Ross',
    role: 'Sales Enablement VP @ Salesforce',
    persona: 'High-energy, quota-driven, focuses on consultative pipeline generation and SPIN objection handling.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Energetic & Goal-Driven',
    greetingText: "Hey there, Amanda Ross here! Let's talk growth. Pitch me your absolute favorite enterprise software, and show me how you convert buyer skepticism into solid budget commitments."
  },
  {
    id: 'emily',
    name: 'Emily Watson',
    role: 'Head of Product Design @ Figma',
    persona: 'Aesthetic, user-focused, analyzes interactive design systems, typography choices, and accessibility constraints.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Aesthetic & Human-Centered',
    greetingText: "Hi! I'm Emily. Design is how things work, not just how they look. Walk me through a complex design trade-off you solved where engineering limits conflicted with user accessibility."
  },
  {
    id: 'rajeev',
    name: 'Rajeev Mehta',
    role: 'Chief Information Security Officer @ CrowdStrike',
    persona: 'Paranoid, security-focused, deep expertise in network subnets, firewalls, and active DDoS remediation.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Rigor & Security-Focused',
    greetingText: "Hello, Rajeev here. Let's talk system security. What protocols and failovers do you establish to protect cloud infrastructure from zero-day threats and data breaches?"
  },
  {
    id: 'natalie',
    name: 'Natalie Moreau',
    role: 'Senior Recruiting Partner @ McKinsey & Co',
    persona: 'Case-focused, structural, focuses on logical frameworks, hypothesis testing, and executive communication.',
    image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Structured & Case-Based',
    greetingText: "Good day, I am Natalie. Let's evaluate your strategic consulting capabilities. How do you approach structuring ambiguous market entry dilemmas for fortune 100 clients?"
  },
  {
    id: 'thomas',
    name: 'Thomas Wright',
    role: 'Supply Chain Operations Director @ Tesla',
    persona: 'Logistics-obsessed, focuses on raw supplier relationships, Bullwhip Effect, and JIT inventory controls.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Logistics & JIT-Focused',
    greetingText: "Thomas Wright here. In hardware, inventory is liability. How do you design agile supply routes to mitigate the bullwhip effect when raw material costs surge?"
  },
  {
    id: 'isabella',
    name: 'Isabella Ricci',
    role: 'VP of Customer Success @ HubSpot',
    persona: 'Customer-obsessed, empathetic, focuses on time-to-value (TTV), feature adoption, and reducing SaaS churn.',
    image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Customer-Obsessed & Warm',
    greetingText: "Hi! I'm Isabella. Delighting customers is our primary mission. Introduce yourself and describe how you handle re-engaging a high-value enterprise account whose usage has dropped."
  },
  {
    id: 'jordan',
    name: 'Jordan Blake',
    role: 'HR Business Partner @ Airbnb',
    persona: 'Inclusive, culture-oriented, focuses on workplace safety, DEI initiatives, and distributed team scaling.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Inclusive & Collaborative',
    greetingText: "Hi there, I'm Jordan. Scaling a cohesive culture across remote borders is a beautiful challenge. What strategies do you use to cultivate trust and clear accountability on distributed squads?"
  },
  {
    id: 'kenji',
    name: 'Dr. Kenji Sato',
    role: 'Principal AI Scientist @ OpenAI',
    persona: 'Extremely analytical, focuses on deep neural networks, transformer tuning, and system math limits.',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Research & Academically Deep',
    greetingText: "Greetings. I'm Kenji Sato. Let's delve into neural architectures. Explain how you approach resolving gradient explosion challenges when training massive parameter networks."
  },
  {
    id: 'rachel',
    name: 'Rachel Green',
    role: 'VP of Merchandising @ Nordstrom',
    persona: 'Visual, retail-focused, targets product seasonal planning, inventory loops, and vendor margins.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Retail & Visual Planner',
    greetingText: "Hi, I'm Rachel. Retail moves at the speed of fashion. Can you walk me through your background in vendor contract negotiations and managing seasonal inventory clearance cycles?"
  },
  {
    id: 'carlos',
    name: 'Carlos Santana',
    role: 'Head of Talent Acquisition @ Netflix',
    persona: 'Direct, high-performance advocate, targets freedom & responsibility, and exceptional coworker density.',
    image: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'High-Performance & Direct',
    greetingText: "Carlos here. We hire fully-formed professionals who value radical candor. Explain what 'coworker density' means to you, and how you deliver critical feedback to leadership."
  },
  {
    id: 'nina',
    name: 'Nina Petrova',
    role: 'Fintech Risk Analyst @ Revolut',
    persona: 'Quantitative, fast-paced, targets transaction monitoring models, compliance, and fraud prevention.',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Quantitative & Risk-Focused',
    greetingText: "Hello, Nina Petrova here. Risk modeling is our primary shield against global fraud. Walk me through a regression model you built to flag fraudulent transaction anomalies."
  },
  {
    id: 'bob',
    name: 'Robert Vance',
    role: 'Supply Operations Lead @ Vance Refrigeration',
    persona: 'Pragmatic, direct, no-nonsense corporate manager who values simple, reliable, down-to-earth solutions.',
    image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Direct & Pragmatic',
    greetingText: "Bob Vance, Vance Refrigeration. Let's keep things straightforward. What is your background in procurement, and how do you handle suppliers who fail to hit delivery deadlines?"
  },
  {
    id: 'lisa',
    name: 'Lisa Simpson',
    role: 'Director of ESG @ Patagonia',
    persona: 'Mission-driven, ethical, focuses on carbon offsetting, eco-audit metrics, and fair labor loops.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Mission-Driven & Ethical',
    greetingText: "Hi, I'm Lisa. Business must be a tool for global good. Introduce yourself and explain how you design corporate initiatives that prioritize eco-sustainability without losing commercial viability."
  },
  {
    id: 'simon',
    name: 'Simon Cowell',
    role: 'Media Talent Scout @ Sony Pictures',
    persona: 'Critically direct, analyzes stage presence, communication hooks, and distinct raw potential.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Direct & Critically Honest',
    greetingText: "Simon Cowell here. I see thousands of candidates a day. In 60 seconds, convince me why you are a unique, irreplaceable talent that I cannot afford to pass on."
  },
  {
    id: 'wendy',
    name: 'Wendy Wu',
    role: 'Agile Scrum Master @ Atlassian',
    persona: 'Delivery-focused, processes sprints, agile workflows, and removing team blockers.',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Agile & Process-Focused',
    greetingText: "Hi, I'm Wendy. Let's audit your sprint execution. How do you coach software teams to accurately estimate story points and prevent scope creep during active sprints?"
  },
  {
    id: 'arthur',
    name: 'Arthur Pendragon',
    role: 'Senior Defense Strategy Lead @ Lockheed Martin',
    persona: 'Defense-focused, rigourous, focuses on hardware integration, aerospace, and defense contracting.',
    image: 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Rigor & Defense-Focused',
    greetingText: "Good day, Arthur Pendragon here. In defense tech, error is not an option. Walk me through how you implement rigorous quality insurance gates on complex systems integrations."
  },
  {
    id: 'katherine',
    name: 'Katherine Johnson',
    role: 'VP of SaaS Sales @ Snowflake',
    persona: 'Value-oriented, energetic, focuses on contract sizes, account mapping, and high-velocity expansion.',
    image: 'https://images.unsplash.com/photo-1551836022-b5b3b1c21605?auto=format&fit=crop&q=80&w=200&h=200',
    style: 'Value-Oriented & Dynamic',
    greetingText: "Hi, Katherine here. Sales is about value mapping, not feature listing. Explain how you conduct executive discovery to map a multi-million dollar cloud migration directly to client revenue goals."
  }
];

export default function InterviewPrep() {
  const { jobs, savedJobs, addXp, user, activeResume } = useApp();

  const [activeTab, setActiveTab] = useState<'coaching' | 'elevator' | 'live'>('coaching');

  // Live AI Recruiter States
  const [selectedRecruiterId, setSelectedRecruiterId] = useState('sarah');
  const [recruiterSearch, setRecruiterSearch] = useState('');
  const [interviewActive, setInterviewActive] = useState(false);
  const [sessionHistory, setSessionHistory] = useState<Array<{ role: 'user' | 'assistant', text: string }>>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoVoiceMode, setAutoVoiceMode] = useState(false);
  const [userSpeechInput, setUserSpeechInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [feedbackTip, setFeedbackTip] = useState('Greet your interviewer and introduce your superpower confidently!');
  const [detectedSkills, setDetectedSkills] = useState<string[]>(['Communication', 'Preparation']);
  const [scorecard, setScorecard] = useState<any>(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [isDrafting, setIsDrafting] = useState(false);
  const [liveInterimText, setLiveInterimText] = useState('');
  const [speechError, setSpeechError] = useState<string | null>(null);
  
  const [permissionStates, setPermissionStates] = useState<{
    microphone: 'granted' | 'denied' | 'prompt' | 'unsupported';
    camera: 'granted' | 'denied' | 'prompt' | 'unsupported';
    speechRecognition: 'supported' | 'unsupported';
    speechSynthesis: 'supported' | 'unsupported';
  }>({
    microphone: 'prompt',
    camera: 'prompt',
    speechRecognition: 'supported',
    speechSynthesis: 'supported',
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Web Speech synthesis
  const autoVoiceModeRef = useRef(autoVoiceMode);
  const isAnalyzingRef = useRef(isAnalyzing);
  const interviewActiveRef = useRef(interviewActive);
  const selectedRecruiterIdRef = useRef(selectedRecruiterId);

  // Function to query permissions and check API support robustly
  const checkHardwareAndPermissions = async () => {
    const states = { ...permissionStates };

    // 1. Check Speech Recognition Support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    states.speechRecognition = SpeechRecognition ? 'supported' : 'unsupported';

    // 2. Check Speech Synthesis Support
    states.speechSynthesis = (typeof window !== 'undefined' && window.speechSynthesis) ? 'supported' : 'unsupported';

    // 3. Query Permission States via Permissions API if available
    if (navigator.permissions && navigator.permissions.query) {
      try {
        const micPermission = await navigator.permissions.query({ name: 'microphone' as any });
        states.microphone = micPermission.state as any;
        micPermission.onchange = () => {
          setPermissionStates(prev => ({ ...prev, microphone: micPermission.state as any }));
        };
      } catch (err) {
        console.warn("Unable to query mic state via permissions.query:", err);
      }

      try {
        const camPermission = await navigator.permissions.query({ name: 'camera' as any });
        states.camera = camPermission.state as any;
        camPermission.onchange = () => {
          setPermissionStates(prev => ({ ...prev, camera: camPermission.state as any }));
        };
      } catch (err) {
        console.warn("Unable to query cam state via permissions.query:", err);
      }
    } else {
      // Fallback if mediaDevices is not supported at all
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        states.microphone = 'unsupported';
        states.camera = 'unsupported';
      }
    }

    setPermissionStates(states);
    return states;
  };

  useEffect(() => {
    autoVoiceModeRef.current = autoVoiceMode;
  }, [autoVoiceMode]);

  useEffect(() => {
    isAnalyzingRef.current = isAnalyzing;
  }, [isAnalyzing]);

  useEffect(() => {
    interviewActiveRef.current = interviewActive;
  }, [interviewActive]);

  useEffect(() => {
    selectedRecruiterIdRef.current = selectedRecruiterId;
  }, [selectedRecruiterId]);

  // Run the hardware initialization check on mount
  useEffect(() => {
    checkHardwareAndPermissions();
  }, []);

  // Clean up speech synthesis and recognition on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
    };
  }, []);

  const speakText = (text: string) => {
    // Stop speech recognition immediately to prevent feedback echo
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    setIsListening(false);

    if (isMuted) return;
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/\[.*?\]/g, '').trim();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.05;
      
      utterance.onstart = () => {
        setIsSpeaking(true);
      };
      
      utterance.onend = () => {
        setIsSpeaking(false);
        // If continuous/autoVoiceMode is true, start listening automatically!
        if (autoVoiceModeRef.current && interviewActiveRef.current && !isAnalyzingRef.current) {
          setTimeout(() => {
            startSpeechRecognition(true);
          }, 800);
        }
      };
      
      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      const voices = window.speechSynthesis.getVoices();
      const currentRec = RECRUITERS.find(r => r.id === selectedRecruiterIdRef.current);
      if (currentRec) {
        const isFemale = [
          'sarah', 'sophia', 'elena', 'chloe', 'amanda', 
          'emily', 'natalie', 'isabella', 'rachel', 'nina', 
          'lisa', 'wendy', 'katherine'
        ].includes(currentRec.id);

        if (isFemale) {
          const femaleVoice = voices.find(v => v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('google us english') || v.name.toLowerCase().includes('samantha') || v.name.toLowerCase().includes('hazel'));
          if (femaleVoice) utterance.voice = femaleVoice;
        } else {
          const maleVoice = voices.find(v => v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('google us male') || v.name.toLowerCase().includes('daniel') || v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('microsoft david'));
          if (maleVoice) utterance.voice = maleVoice;
        }
      }
      window.speechSynthesis.speak(utterance);
    }
  };

  // Speech Recognition setup
  const recognitionRef = useRef<any>(null);

  const startSpeechRecognition = (isAutoSubmit = false) => {
    if (isAnalyzingRef.current) return;
    setSpeechError(null);

    // If already listening, stop it cleanly
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        console.error("Error stopping speech recognition:", err);
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechError("Speech recognition API is not supported in this browser. Please use Google Chrome or Microsoft Edge.");
      return;
    }
    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }

      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onstart = () => {
        setIsListening(true);
        setSpeechError(null);
      };

      rec.onerror = (e: any) => {
        console.warn("Speech recognition notice (expected in sandboxed iframe previews):", e);
        setIsListening(false);
        if (e.error === 'not-allowed') {
          setSpeechError("Microphone permission blocked by browser sandbox. Click the camera/mic icon in your address bar to authorize, or open this page in a new tab.");
        } else if (e.error === 'no-speech') {
          // Quiet timeout - ignore
        } else {
          setSpeechError(`Microphone issue: ${e.error || 'Check system settings'}`);
        }
      };

      rec.onend = () => {
        setIsListening(false);
        setLiveInterimText('');
      };

      rec.onresult = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        
        if (finalTranscript) {
          setUserSpeechInput(prev => {
            const cleanedPrev = prev.trim();
            const separator = cleanedPrev ? ' ' : '';
            return cleanedPrev + separator + finalTranscript;
          });
        }
        
        if (interimTranscript) {
          setLiveInterimText(interimTranscript);
        } else {
          setLiveInterimText('');
        }
      };

      recognitionRef.current = rec;
      rec.start();
    } catch (err: any) {
      console.error("Failed to start speech recognition:", err);
      setSpeechError("Could not start speech recognition: please verify your mic settings.");
    }
  };

  // Start Camera Stream with comprehensive checks and initialization
  const startCamera = async () => {
    setSpeechError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setPermissionStates(prev => ({
        ...prev,
        camera: 'unsupported',
        microphone: 'unsupported'
      }));
      setSpeechError("Media devices API is not supported in this environment or connection is not secure (HTTPS).");
      return;
    }

    try {
      // First try to check available devices
      const devices = await navigator.mediaDevices.enumerateDevices();
      const hasVideo = devices.some(d => d.kind === 'videoinput');
      const hasAudio = devices.some(d => d.kind === 'audioinput');

      if (!hasVideo && !hasAudio) {
        setSpeechError("No camera or microphone hardware detected on your device.");
        setPermissionStates(prev => ({
          ...prev,
          camera: 'unsupported',
          microphone: 'unsupported'
        }));
        return;
      }

      // Request BOTH camera and audio stream so permissions are fully handled at once
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: hasVideo ? { width: 320, height: 240 } : false, 
        audio: hasAudio ? true : false 
      });

      setCameraStream(stream);
      setPermissionStates(prev => ({
        ...prev,
        camera: hasVideo ? 'granted' : 'unsupported',
        microphone: hasAudio ? 'granted' : 'unsupported'
      }));
      setSpeechError(null);
    } catch (err: any) {
      console.warn("Camera and Mic permission denied or devices not found:", err);
      
      const isNotAllowed = err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError';
      const isNotFoundError = err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError';
      const isReadableError = err.name === 'NotReadableError' || err.name === 'TrackStartError';

      if (isNotAllowed) {
        setPermissionStates(prev => ({
          ...prev,
          camera: 'denied',
          microphone: 'denied'
        }));
        setSpeechError("Microphone and Camera permission blocked by browser sandbox or system privacy settings. If you are viewing inside AI Studio, open this app in a New Tab to enable hardware access.");
      } else if (isNotFoundError) {
        setPermissionStates(prev => ({
          ...prev,
          camera: 'unsupported',
          microphone: 'unsupported'
        }));
        setSpeechError("Hardware mic/camera not found. Please verify your system devices.");
      } else if (isReadableError) {
        setSpeechError("Your mic or webcam is already in use by another application (e.g., Zoom, Teams). Please close it and retry.");
      } else {
        setSpeechError(`Media device issue: ${err.message || 'Verification failed'}`);
      }

      // Fallback: Try camera only if dual failed
      try {
        const videoStream = await navigator.mediaDevices.getUserMedia({ 
          video: { width: 320, height: 240 }, 
          audio: false 
        });
        setCameraStream(videoStream);
        setPermissionStates(prev => ({
          ...prev,
          camera: 'granted'
        }));
      } catch (videoErr) {
        console.error("Video-only fallback stream also failed:", videoErr);
        setPermissionStates(prev => ({
          ...prev,
          camera: 'denied'
        }));
      }
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    setIsListening(false);
    setIsSpeaking(false);
  };

  // Connect camera stream to video tag
  useEffect(() => {
    if (videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream]);

  // Scroll chat history to bottom
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [sessionHistory]);

  const handleStartLiveInterview = async () => {
    setIsAnalyzing(true);
    setScorecard(null);
    setSessionHistory([]);
    const currentRec = RECRUITERS.find(r => r.id === selectedRecruiterId) || RECRUITERS[0];
    
    try {
      await startCamera();
      const response = await fetch('/api/ai/live-interview/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle: customTitle,
          company: customCompany,
          jobDescription: customDesc,
          recruiterName: currentRec.name,
          recruiterPersona: currentRec.persona
        })
      });
      const data = await response.json();
      const initialGreeting = data.greeting || currentRec.greetingText;
      
      setSessionHistory([{ role: 'assistant', text: initialGreeting }]);
      setInterviewActive(true);
      setTimeout(() => speakText(initialGreeting), 300);
      addXp(20, "Initiated live AI recruiter video call simulation");
    } catch (err) {
      console.error(err);
      const fallbackGreeting = currentRec.greetingText;
      setSessionHistory([{ role: 'assistant', text: fallbackGreeting }]);
      setInterviewActive(true);
      setTimeout(() => speakText(fallbackGreeting), 300);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAutoDraftAnswer = async () => {
    if (isAnalyzing || isDrafting) return;
    setIsDrafting(true);
    
    // Find the latest question from the recruiter in the chat history
    const latestQuestionMsg = [...sessionHistory].reverse().find(m => m.role === 'assistant');
    const question = latestQuestionMsg ? latestQuestionMsg.text : "Tell me about yourself and your background.";

    try {
      const response = await fetch('/api/ai/live-interview/draft-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          jobTitle: customTitle,
          company: customCompany,
          jobDescription: customDesc,
          resumeSummary: activeResume?.summary || user?.tagline || '',
          resumeSkills: activeResume?.skills || user?.skills || []
        })
      });
      const data = await response.json();
      if (data.answer) {
        setUserSpeechInput(data.answer);
        addXp(5, "Utilized AI Auto-Draft to formulate response");
      }
    } catch (err) {
      console.error("Failed to auto-draft answer:", err);
      setUserSpeechInput(`Given the core duties of the ${customTitle || 'position'} at ${customCompany || 'the company'}, I would leverage my background in ${activeResume?.skills?.[0] || 'problem solving'} to deliver high-quality scalable results on time.`);
    } finally {
      setIsDrafting(false);
    }
  };

  const handleSendUserResponse = async (textOverride?: string) => {
    // Stop speech recognition immediately
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    setIsListening(false);

    const textToSend = textOverride !== undefined ? textOverride : userSpeechInput;
    if (!textToSend.trim() || isAnalyzing) return;
    
    if (textOverride === undefined) {
      setUserSpeechInput('');
    }
    setIsAnalyzing(true);
    
    const currentResponseText = textToSend;
    const updatedHistory = [...sessionHistory, { role: 'user', text: currentResponseText }];
    setSessionHistory(updatedHistory);
    
    const currentRec = RECRUITERS.find(r => r.id === selectedRecruiterId) || RECRUITERS[0];

    try {
      const response = await fetch('/api/ai/live-interview/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle: customTitle,
          company: customCompany,
          jobDescription: customDesc,
          recruiterName: currentRec.name,
          recruiterPersona: currentRec.persona,
          history: updatedHistory,
          userMessage: currentResponseText
        })
      });
      const data = await response.json();
      
      setSessionHistory(prev => [...prev, { role: 'assistant', text: data.reply }]);
      if (data.feedback) setFeedbackTip(data.feedback);
      if (data.detectedSkills) setDetectedSkills(data.detectedSkills);
      
      speakText(data.reply);
      addXp(15, "Responded to live AI recruiter prompt");
    } catch (err) {
      console.error(err);
      const errorFallbackReply = "That's a very clear explanation. Can you tell me more about how you measured success or quantified the outcomes of that action?";
      setSessionHistory(prev => [...prev, { role: 'assistant', text: errorFallbackReply }]);
      speakText(errorFallbackReply);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFinishInterview = async () => {
    setIsGeneratingReport(true);
    stopCamera();
    try {
      const response = await fetch('/api/ai/live-interview/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle: customTitle,
          company: customCompany,
          history: sessionHistory
        })
      });
      const data = await response.json();
      setScorecard(data);
      setInterviewActive(false);
      addXp(100, "Completed live AI recruiter mock interview loop");
    } catch (err) {
      console.error(err);
      setScorecard({
        score: 85,
        starRating: 4,
        summary: "Excellent work completing the simulation! You communicated with steady structure and clear professional alignment.",
        strengths: ["Highly structured answers detailing specific task ownership.", "Engaging and clear verbal presence."],
        weaknesses: ["Try incorporating more strict metrics or percentage impacts in your results block.", "Maintain an even, measured pace when outlining systems complexities."],
        tips: ["Apply the STAR technique precisely to ensure the final 'Result' is clearly stated.", "Spend 60% of your response time on 'Actions' and 'Results'."]
      });
      setInterviewActive(false);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  // Question & Answers coaching states
  const [targetJobId, setTargetJobId] = useState('');
  const [customTitle, setCustomTitle] = useState('Frontend Engineer');
  const [customCompany, setCustomCompany] = useState('Vercel');
  const [customDesc, setCustomDesc] = useState('Experienced in developing React components, managing global state, and optimizing build assets.');

  // "Create Interview From Scratch" parameters
  const [showScratchModal, setShowScratchModal] = useState(false);
  const [scratchTitle, setScratchTitle] = useState('');
  const [scratchCompany, setScratchCompany] = useState('');
  const [scratchDesc, setScratchDesc] = useState('');
  const [scratchResponsibilities, setScratchResponsibilities] = useState('');
  const [scratchIndustry, setScratchIndustry] = useState('');
  const [scratchExperience, setScratchExperience] = useState('Mid-level');
  const [scratchAdditional, setScratchAdditional] = useState('');

  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<Array<{ id: string, question: string, tip: string }>>([
    {
      id: 'q-1',
      question: "Can you describe a time you optimized a slow React page? What metrics did you track?",
      tip: "Structure using STAR. Highlight situations (large datasets), specific tools (React DevTools Profiler, Lighthouse), actions (virtualization, debouncing), and precise results (TTI reduced by 40%)."
    },
    {
      id: 'q-2',
      question: "How do you handle disagreement with a Product Manager regarding technical debt tradeoffs?",
      tip: "Focus on communication and objective compromise. Outline how you frame tech debt in terms of business velocity, and present a phased development compromise."
    }
  ]);

  const [selectedQId, setSelectedQId] = useState('q-1');
  const [tipOpen, setTipOpen] = useState(false);

  // User input answer
  const [userAnswer, setUserAnswer] = useState('');
  const [grading, setGrading] = useState(false);
  const [gradeResult, setGradeResult] = useState<any>(null);

  // Elevator Pitch states
  const [pitchRole, setPitchRole] = useState('Frontend Engineer');
  const [pitchYears, setPitchYears] = useState('3');
  const [pitchSpecialty, setPitchSpecialty] = useState('React, TypeScript & tailwind layouts');
  const [pitchHighlight, setPitchHighlight] = useState('reduced rendering bottleneck latency by 45%');
  const [pitchCompany, setPitchCompany] = useState('Vercel');
  const [pitchTone, setPitchTone] = useState('Confident');
  const [pitchLoading, setPitchLoading] = useState(false);
  const [pitchResult, setPitchResult] = useState<{ pitch: string; bullets: string[]; advice: string } | null>(null);

  const handleJobSelect = (jobId: string) => {
    setTargetJobId(jobId);
    const j = jobs.find(x => x.id === jobId);
    if (j) {
      setCustomTitle(j.title);
      setCustomCompany(j.company);
      setCustomDesc(j.description);
      
      // Auto-fill pitch specs as well
      setPitchRole(j.title);
      setPitchCompany(j.company);
    }
  };

  const handleCreateScratchInterview = async () => {
    setLoading(true);
    setGradeResult(null);
    setUserAnswer('');
    setShowScratchModal(false);
    
    // Set custom titles so standard coaching view displays the details
    setCustomTitle(scratchTitle || 'Custom Role');
    setCustomCompany(scratchCompany || 'Custom Company');
    
    const fullyDetailedDescription = `
      Job Description: ${scratchDesc}
      Responsibilities: ${scratchResponsibilities}
      Industry: ${scratchIndustry}
      Experience Level: ${scratchExperience}
      Additional Details: ${scratchAdditional}
    `.trim();
    
    setCustomDesc(fullyDetailedDescription);

    try {
      const response = await fetch('/api/ai/prep-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle: scratchTitle || 'Custom Role',
          company: scratchCompany || 'Custom Company',
          description: fullyDetailedDescription,
          responsibilities: scratchResponsibilities,
          industry: scratchIndustry,
          experienceLevel: scratchExperience,
          additionalInfo: scratchAdditional
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      
      setQuestions(data.questions);
      if (data.questions.length > 0) {
        setSelectedQId(data.questions[0].id);
      }
      addXp(75, "Created a customized interview experience from scratch with AI");
    } catch (err: any) {
      console.error(err);
      // Fallback
      setQuestions([
        {
          id: 'q-scratch-1',
          question: `Can you walk me through your key achievements as a ${scratchTitle || 'Professional'} inside the ${scratchIndustry || 'target'} industry, keeping your ${scratchExperience} experience level in mind?`,
          tip: "Focus on quantifiable business impact. Highlight your specific responsibilities and actions using the STAR method."
        },
        {
          id: 'q-scratch-2',
          question: `How do you handle the core responsibilities of this position: "${scratchResponsibilities || 'general duties'}"?`,
          tip: "Give concrete examples of when you handled similar projects. Explain your process, tools used, and final results."
        }
      ]);
      setSelectedQId('q-scratch-1');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQuestions = async () => {
    setLoading(true);
    setGradeResult(null);
    setUserAnswer('');
    
    try {
      const response = await fetch('/api/ai/prep-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle: customTitle,
          company: customCompany,
          description: customDesc
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      
      setQuestions(data.questions);
      if (data.questions.length > 0) {
        setSelectedQId(data.questions[0].id);
      }
      addXp(50, "Generated interview prep questions");
    } catch (err: any) {
      console.error(err);
      // Fallback
      setQuestions([
        { id: 'q-1', question: `What specific experience makes you the ideal candidate for the ${customTitle} position?`, tip: "Bridge past achievements directly to company mission." },
        { id: 'q-2', question: `Tell me about a challenging technical roadblock you resolved at ${customCompany || 'your previous job'}.`, tip: "Detail a complex issue using the STAR methodology." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleGradeAnswer = async () => {
    if (!userAnswer.trim()) {
      alert("Please type an answer to grade.");
      return;
    }
    setGrading(true);
    setGradeResult(null);

    const activeQ = questions.find(q => q.id === selectedQId);

    try {
      const response = await fetch('/api/ai/grade-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: activeQ?.question || '',
          answer: userAnswer
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setGradeResult(data);
      addXp(40, "Completed mock interview question grading");
    } catch (err: any) {
      console.error(err);
      // Fallback grade
      setGradeResult({
        feedback: "Excellent initial detail and structure. Your situational explanation is solid.",
        starRating: 4,
        suggestion: "To reach a level 5 answer, make sure to quantify the exact business outcome. Mention specific percentages or hours saved."
      });
    } finally {
      setGrading(false);
    }
  };

  const handleGeneratePitch = async () => {
    setPitchLoading(true);
    setPitchResult(null);
    try {
      const response = await fetch('/api/ai/elevator-pitch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roleTitle: pitchRole,
          yearsOfExperience: pitchYears,
          keySpecialty: pitchSpecialty,
          careerHighlight: pitchHighlight,
          targetCompany: pitchCompany,
          tone: pitchTone
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setPitchResult(data);
      addXp(35, "Generated 60-second elevator pitch");
    } catch (err) {
      console.error(err);
      setPitchResult({
        pitch: `[Start with a confident, friendly smile and warm tone] Hi, I'm a passionate ${pitchRole} with over ${pitchYears} years of hands-on experience. My core specialty is in ${pitchSpecialty}, and I thrive on translating complex requirements into highly polished user experiences. One of my proudest milestones is when I successfully ${pitchHighlight}. I've been following ${pitchCompany} closely, and I'd love to bring my dedication to structural craftsmanship to your team.`,
        bullets: [
          "Present: Quick hook detailing professional title and passion.",
          "Past: Summarize years of experience and specialization.",
          "Proof: Highlight your big achievement with confidence.",
          "Future: Connect your skills to the specific goals of the company."
        ],
        advice: "Maintain strong, natural eye contact. Pace yourself at about 130 words per minute to sound relaxed yet fully prepared."
      });
    } finally {
      setPitchLoading(false);
    }
  };

  const activeQuestion = questions.find(q => q.id === selectedQId) || questions[0];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Active Coaching</span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">AI Interview Coach</h1>
        <p className="text-neutral-500 text-xs">Simulate corporate loops with company-specific behavioral prompts and practice your personal pitch.</p>
      </div>

      {/* Tabs Layout */}
      <div className="flex bg-neutral-900/60 p-1.5 rounded-2xl border border-neutral-850 self-start max-w-lg">
        <button
          onClick={() => {
            setActiveTab('coaching');
            stopCamera();
          }}
          className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'coaching' ? 'bg-[#8B5CF6] text-white shadow' : 'text-neutral-400 hover:text-white'
          }`}
        >
          Coaching Loops
        </button>
        <button
          onClick={() => {
            setActiveTab('elevator');
            stopCamera();
          }}
          className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'elevator' ? 'bg-[#8B5CF6] text-white shadow' : 'text-neutral-400 hover:text-white'
          }`}
        >
          Elevator Pitch
        </button>
        <button
          onClick={() => setActiveTab('live')}
          className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'live' ? 'bg-[#8B5CF6] text-white shadow' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-violet-200 animate-pulse" /> Live AI Recruiter
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'coaching' ? (
          <motion.div
            key="coaching"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Create Interview From Scratch Banner */}
            <div className="flex flex-col sm:flex-row justify-between items-center bg-[#8B5CF6]/5 border border-[#8B5CF6]/20 p-5 rounded-3xl gap-4">
              <div className="text-left space-y-1">
                <h4 className="text-xs font-bold text-[#8B5CF6] uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Custom Experience
                </h4>
                <p className="text-[10px] text-neutral-400">Create a highly targeted interview experience with specialized duties, responsibilities, industry parameters, and experience levels from scratch.</p>
              </div>
              <button
                onClick={() => setShowScratchModal(true)}
                className="bg-neutral-900 hover:bg-neutral-850 text-white border border-neutral-800 text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <Flame className="w-3.5 h-3.5 text-orange-500" /> Create Interview From Scratch
              </button>
            </div>

            {/* Setup Form Row */}
            <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-900 grid md:grid-cols-4 gap-4 items-end text-left">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Preset saved job</label>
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
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Target Role Title</label>
                <input 
                  type="text" value={customTitle} onChange={e => setCustomTitle(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-1.5 text-xs text-white" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Company</label>
                <input 
                  type="text" value={customCompany} onChange={e => setCustomCompany(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-1.5 text-xs text-white" 
                />
              </div>
              <button 
                onClick={handleGenerateQuestions}
                disabled={loading}
                className="bg-[#8B5CF6] hover:bg-[#7c4df2] text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                {loading ? 'Generating...' : 'Generate 10 Questions'}
              </button>
            </div>

            {/* Interactive Main Board Grid */}
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Questions Accordion List (40%) */}
              <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-2 text-left">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Interview Prompts</h3>
                {questions.map((q, qIdx) => {
                  const selected = q.id === selectedQId;
                  return (
                    <div 
                      key={q.id}
                      onClick={() => {
                        setSelectedQId(q.id);
                        setGradeResult(null);
                        setUserAnswer('');
                        setTipOpen(false);
                      }}
                      className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                        selected 
                          ? 'bg-neutral-900 border-[#8B5CF6] shadow-md' 
                          : 'bg-neutral-900/40 border-neutral-900 hover:border-neutral-800'
                      }`}
                    >
                      <div className="w-6 h-6 rounded-lg bg-neutral-950 border border-neutral-850 flex items-center justify-center text-xs text-neutral-400 font-bold">
                        {qIdx + 1}
                      </div>
                      <p className="text-xs text-neutral-300 leading-snug font-medium truncate flex-1">
                        {q.question}
                      </p>
                      <ChevronRight className="w-4 h-4 text-neutral-600" />
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Coaching Interactive Panel (60%) */}
              <div className="lg:col-span-7 p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-6 text-left">
                {activeQuestion ? (
                  <>
                    {/* Active Prompt Header */}
                    <div className="space-y-3 border-b border-neutral-900 pb-4">
                      <div className="flex items-center gap-2">
                        <Flame className="w-4 h-4 text-violet-500 fill-violet-500/10" />
                        <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Active Prompt</span>
                      </div>
                      <h3 className="text-sm font-extrabold text-white leading-relaxed">
                        "{activeQuestion.question}"
                      </h3>
                      
                      {/* Expandable Strategy Tips */}
                      <div className="border border-neutral-900 rounded-xl overflow-hidden bg-neutral-950/40">
                        <button 
                          onClick={() => setTipOpen(!tipOpen)}
                          className="w-full px-4 py-2 flex items-center justify-between text-[11px] font-semibold text-neutral-400 hover:text-white transition-all text-left cursor-pointer"
                        >
                          <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5 text-[#8B5CF6]" /> AI Strategic Answering Tips</span>
                          <ChevronRight className={`w-3.5 h-3.5 transition-transform ${tipOpen ? 'rotate-90' : ''}`} />
                        </button>
                        {tipOpen && (
                          <div className="px-4 py-3 bg-neutral-950 text-[10px] text-neutral-400 border-t border-neutral-900 leading-relaxed">
                            {activeQuestion.tip}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Response formulation text field */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-[10px] uppercase font-bold text-neutral-500">
                        <span>Type your response</span>
                        <span className="text-neutral-600">Draft response using STAR method</span>
                      </div>
                      <textarea 
                        rows={8}
                        placeholder="Explain the Situation, the Task, the Action you completed, and the final quantified Result..."
                        value={userAnswer}
                        onChange={e => setUserAnswer(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-2xl p-4 text-xs text-neutral-300 leading-relaxed resize-none focus:outline-none focus:border-[#8B5CF6]"
                      />
                      <button 
                        onClick={handleGradeAnswer}
                        disabled={grading || !userAnswer.trim()}
                        className="w-full py-2.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7c4df2] disabled:opacity-50 text-white text-xs font-bold transition-all shadow-md shadow-violet-900/20 cursor-pointer"
                      >
                        {grading ? 'Evaluating Answers...' : 'Grade My Answer with AI'}
                      </button>
                    </div>

                    {/* Grading Critique Section */}
                    <AnimatePresence>
                      {gradeResult && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-4 text-xs"
                        >
                          <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
                            <h4 className="font-bold text-white uppercase tracking-wider">AI Coach Performance Critique</h4>
                            <div className="flex items-center gap-0.5 text-yellow-500">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-3.5 h-3.5 ${i < gradeResult.starRating ? 'fill-current' : 'text-neutral-800'}`} 
                                />
                              ))}
                            </div>
                          </div>

                          <div className="space-y-3 text-neutral-400 leading-relaxed">
                            <div>
                              <span className="text-[10px] font-bold text-green-400 uppercase block mb-1">Strengths identified</span>
                              <p className="pl-1 text-neutral-300">{gradeResult.feedback}</p>
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-[#8B5CF6] uppercase block mb-1">Specific suggestion to improve</span>
                              <p className="pl-1 text-neutral-300">{gradeResult.suggestion}</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <div className="py-24 text-center text-neutral-500">
                    No interview prompts available. Click "Generate 10 Questions" to start.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ) : activeTab === 'elevator' ? (
          <motion.div
            key="elevator"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid lg:grid-cols-12 gap-6 items-start"
          >
            {/* Left 45%: Pitch Inputs */}
            <div className="lg:col-span-5 p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4 text-left">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Pitch Parameters</h3>
              
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Quick Saved Job autofill</label>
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
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Your Role Title</label>
                <input 
                  type="text" value={pitchRole} onChange={e => setPitchRole(e.target.value)}
                  placeholder="e.g. Senior Product Designer"
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-semibold text-neutral-500">Years of Experience</label>
                  <input 
                    type="number" value={pitchYears} onChange={e => setPitchYears(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-semibold text-neutral-500">Target Company</label>
                  <input 
                    type="text" value={pitchCompany} onChange={e => setPitchCompany(e.target.value)}
                    placeholder="e.g. Vercel"
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white" 
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Core Specialty / Superpower</label>
                <input 
                  type="text" value={pitchSpecialty} onChange={e => setPitchSpecialty(e.target.value)}
                  placeholder="e.g. Design systems & UX architecture"
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white" 
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Your Biggest Highlight / Proudest Achievement</label>
                <textarea 
                  rows={2} value={pitchHighlight} onChange={e => setPitchHighlight(e.target.value)}
                  placeholder="e.g. designed Linear's command menu increasing search velocity by 50%"
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl p-3 text-xs text-white resize-none" 
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-semibold text-neutral-500">Desired Tone</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {['Conversational', 'Confident', 'Technical', 'Charismatic'].map(t => (
                    <button
                      key={t} type="button" onClick={() => setPitchTone(t)}
                      className={`py-1.5 rounded-lg text-[10px] font-bold border transition-all cursor-pointer ${
                        pitchTone === t ? 'bg-[#8B5CF6] border-violet-500 text-white' : 'bg-neutral-950 border-neutral-850 text-neutral-500'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleGeneratePitch}
                disabled={pitchLoading}
                className="w-full py-3 bg-[#8B5CF6] hover:bg-[#7c4df2] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-violet-900/20 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" /> {pitchLoading ? 'Coaching Pitch...' : 'Construct 60s Elevator Pitch'}
              </button>
            </div>

            {/* Right 55%: Coaching Pitch Deliverables */}
            <div className="lg:col-span-7 p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 text-left space-y-6">
              <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Aesthetic Vocal Guide</h3>
                <span className="text-[9px] font-bold text-violet-400 uppercase tracking-widest bg-violet-950/40 border border-violet-900/30 px-2 py-0.5 rounded text-center">60-Second Target</span>
              </div>

              {pitchLoading ? (
                <div className="py-32 text-center space-y-4 bg-neutral-950/40 rounded-2xl border border-neutral-900">
                  <span className="w-8 h-8 border-3 border-violet-500 border-t-transparent rounded-full animate-spin inline-block"></span>
                  <p className="text-xs text-neutral-500">Drafting conversational pacing guides and emotional hook structures...</p>
                </div>
              ) : pitchResult ? (
                <div className="space-y-6">
                  {/* The actual speech text */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block">Spoken Script (Read with Vocal Cues)</span>
                    <div className="bg-white text-neutral-900 rounded-2xl p-6 font-serif text-[12px] leading-relaxed shadow-xl border-l-4 border-violet-600 whitespace-pre-line">
                      {pitchResult.pitch}
                    </div>
                  </div>

                  {/* Structural bullet memorization points */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block">Flow Bullets (Memorize structures, not words)</span>
                    <ul className="space-y-2 bg-neutral-950 p-4 rounded-xl border border-neutral-900">
                      {pitchResult.bullets.map((b, i) => (
                        <li key={i} className="text-xs text-neutral-300 flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Advisor delivery coaching tips */}
                  <div className="p-4 rounded-2xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 flex items-start gap-3">
                    <Mic className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Coach Delivery Tip</h4>
                      <p className="text-[11px] text-neutral-400 leading-relaxed">{pitchResult.advice}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-32 text-center text-neutral-500 border border-neutral-850 rounded-2xl bg-neutral-950/40 flex flex-col items-center justify-center space-y-2">
                  <Volume2 className="w-8 h-8 text-neutral-600" />
                  <p className="text-xs">Your tailored elevator pitch and delivery cadence guides will render here.</p>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          /* Live AI Video Recruiter View */
          <motion.div
            key="live"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Setup & Recruiter Selection Page */}
            {!interviewActive && !scorecard && (
              <div className="space-y-8 text-left">
                {/* Intro Card */}
                <div className="relative p-8 rounded-3xl bg-neutral-900/40 border border-neutral-900 overflow-hidden">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-[#8B5CF6]/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
                  <div className="relative max-w-2xl space-y-4">
                    <span className="text-[10px] font-extrabold text-[#8B5CF6] uppercase tracking-widest bg-violet-950/40 border border-violet-900/40 px-3 py-1 rounded-full">Unlimited Interactive Sessions</span>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">Live Recruiter Video Call Simulator</h2>
                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                      Practice face-to-face interviews with responsive AI corporate recruiters. Enter any job parameters, choose an interviewer, enable your microphone/camera, and practice speaking your replies. The AI analyzes your posture, metrics, and pacing to give you instant tactical guidance.
                    </p>
                  </div>
                </div>

                {/* Recruiter Selector Grid */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">1. Select Your AI Corporate Recruiter</h3>
                      <p className="text-[10px] text-neutral-500">Choose from 25 expert personas across tech, healthcare, finance, creative, sales, and operations.</p>
                    </div>
                    <input
                      type="text"
                      placeholder="Search recruiter or industry..."
                      value={recruiterSearch}
                      onChange={e => setRecruiterSearch(e.target.value)}
                      className="bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-1.5 text-xs text-white max-w-xs focus:outline-none focus:border-[#8B5CF6]"
                    />
                  </div>

                  <div className="max-h-[380px] overflow-y-auto pr-2 border border-neutral-900 rounded-3xl p-4 bg-neutral-950/20">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {RECRUITERS.filter(r => 
                        r.name.toLowerCase().includes(recruiterSearch.toLowerCase()) || 
                        r.role.toLowerCase().includes(recruiterSearch.toLowerCase()) || 
                        r.style.toLowerCase().includes(recruiterSearch.toLowerCase()) ||
                        r.persona.toLowerCase().includes(recruiterSearch.toLowerCase())
                      ).map((r) => {
                        const selected = r.id === selectedRecruiterId;
                        return (
                          <div
                            key={r.id}
                            onClick={() => setSelectedRecruiterId(r.id)}
                            className={`relative p-5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col justify-between ${
                              selected 
                                ? 'bg-neutral-900 border-[#8B5CF6] shadow-xl shadow-violet-950/10' 
                                : 'bg-neutral-900/40 border-neutral-900 hover:border-neutral-800'
                            }`}
                          >
                            <div className="space-y-4">
                              {/* Profile Circle */}
                              <div className="relative w-16 h-16 mx-auto rounded-2xl overflow-hidden border border-neutral-800">
                                <img 
                                  src={r.image} 
                                  alt={r.name} 
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover" 
                                />
                                {selected && (
                                  <div className="absolute top-1 right-1 w-2.5 h-2.5 bg-green-500 rounded-full ring-2 ring-neutral-900 animate-pulse"></div>
                                )}
                              </div>

                              <div className="space-y-1">
                                <h4 className="text-xs font-bold text-white">{r.name}</h4>
                                <p className="text-[9px] text-[#8B5CF6] font-semibold">{r.style}</p>
                                <p className="text-[8px] text-neutral-500 leading-tight font-medium h-8 overflow-hidden line-clamp-2">
                                  {r.role}
                                </p>
                              </div>
                            </div>

                            <div className="pt-3 border-t border-neutral-900/60 mt-3 text-left">
                              <p className="text-[9px] text-neutral-400 leading-relaxed font-medium line-clamp-2 h-6 overflow-hidden">
                                {r.persona}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Setup Job Parameters */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">2. Tailor Interview Requirements</h3>
                  <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-5">
                    
                    {/* Saved Job Dropdown */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-neutral-500">Prefill from Saved Job</label>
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

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-neutral-500">Target Role Title</label>
                        <input 
                          type="text" value={customTitle} onChange={e => setCustomTitle(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-neutral-500">Company</label>
                        <input 
                          type="text" value={customCompany} onChange={e => setCustomCompany(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white" 
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-neutral-500">Job Duties & Core Responsibilities</label>
                      <textarea 
                        rows={3} value={customDesc} onChange={e => setCustomDesc(e.target.value)}
                        placeholder="Paste requirements, duties, tech stack or key parameters..."
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-xl p-3 text-xs text-white resize-none" 
                      />
                    </div>

                    {/* Permissions and Audio Info Banner & Live Hardware Diagnostics checklist */}
                    <div className="space-y-3 bg-neutral-900/60 border border-neutral-850 p-4 rounded-2xl text-left">
                      <div className="flex gap-2 items-center text-xs font-bold text-white uppercase tracking-wider mb-2">
                        <BadgeInfo className="w-4 h-4 text-violet-400 shrink-0" />
                        <span>System Hardware & Permissions Checklist</span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                        {/* Mic Status */}
                        <div className="flex items-center gap-2.5 p-2 rounded-xl bg-neutral-950/60 border border-neutral-850">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${
                            permissionStates.microphone === 'granted' ? 'bg-green-500 animate-pulse' :
                            permissionStates.microphone === 'denied' ? 'bg-red-500' :
                            permissionStates.microphone === 'unsupported' ? 'bg-neutral-600' : 'bg-amber-500'
                          }`} />
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-neutral-300">Microphone Input</p>
                            <p className="text-neutral-500 capitalize text-[10px] truncate">{permissionStates.microphone}</p>
                          </div>
                        </div>

                        {/* Camera Status */}
                        <div className="flex items-center gap-2.5 p-2 rounded-xl bg-neutral-950/60 border border-neutral-850">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${
                            permissionStates.camera === 'granted' ? 'bg-green-500 animate-pulse' :
                            permissionStates.camera === 'denied' ? 'bg-red-500' :
                            permissionStates.camera === 'unsupported' ? 'bg-neutral-600' : 'bg-amber-500'
                          }`} />
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-neutral-300">Webcam Feed</p>
                            <p className="text-neutral-500 capitalize text-[10px] truncate">{permissionStates.camera}</p>
                          </div>
                        </div>

                        {/* Speech Recognition Support */}
                        <div className="flex items-center gap-2.5 p-2 rounded-xl bg-neutral-950/60 border border-neutral-850">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${
                            permissionStates.speechRecognition === 'supported' ? 'bg-green-500' : 'bg-red-500'
                          }`} />
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-neutral-300">Speech-To-Text (Transcribe)</p>
                            <p className="text-neutral-500 capitalize text-[10px] truncate">{permissionStates.speechRecognition}</p>
                          </div>
                        </div>

                        {/* Speech Synthesis Support */}
                        <div className="flex items-center gap-2.5 p-2 rounded-xl bg-neutral-950/60 border border-neutral-850">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${
                            permissionStates.speechSynthesis === 'supported' ? 'bg-green-500' : 'bg-red-500'
                          }`} />
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-neutral-300">Text-To-Speech (Recruiter Voice)</p>
                            <p className="text-neutral-500 capitalize text-[10px] truncate">{permissionStates.speechSynthesis}</p>
                          </div>
                        </div>
                      </div>

                      {/* Diagnostic actions */}
                      <div className="flex gap-2 pt-1 justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            checkHardwareAndPermissions();
                            startCamera();
                          }}
                          className="px-2.5 py-1 text-[9px] bg-neutral-950 hover:bg-neutral-900 text-neutral-300 font-bold border border-neutral-800 rounded-lg transition-all cursor-pointer active:scale-95"
                        >
                          🔄 Check & Initialize Devices
                        </button>
                      </div>

                      {/* Clear sandbox warning explanation if anything is blocked/unsupported */}
                      {(permissionStates.microphone !== 'granted' || permissionStates.speechRecognition !== 'supported') && (
                        <div className="p-2.5 rounded-xl bg-violet-950/20 border border-violet-900/30 text-[10px] leading-relaxed text-neutral-400">
                          <p className="font-semibold text-violet-300 mb-1">💡 Iframe Sandbox Note:</p>
                          Browsers restrict microphone access inside inline previews. To voice chat with Raj or Emily live, click <strong className="text-violet-400">Open in New Tab</strong> on the upper right corner of your toolbar.
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleStartLiveInterview}
                      disabled={isAnalyzing}
                      className="w-full py-3.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7c4df2] disabled:opacity-50 text-white font-bold text-xs tracking-wider uppercase transition-all shadow-lg shadow-violet-950/20 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Video className="w-4 h-4" />
                      {isAnalyzing ? 'Connecting secure stream...' : 'Join secure video interview'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Active Interview Video Room State */}
            {interviewActive && (
              <div className="grid lg:grid-cols-12 gap-6 text-left">
                
                {/* Left Column: Big Zoom / Meet Video Screen (8 cols) */}
                <div className="lg:col-span-8 space-y-4">
                  
                  {/* Video Stage Frame (Side-by-Side Dual Stream Zoom Layout) */}
                  <div className="relative rounded-3xl bg-neutral-950 border border-neutral-900 p-4 shadow-2xl flex flex-col gap-4">
                    
                    {/* Header bar overlay */}
                    <div className="flex justify-between items-center bg-neutral-900/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-neutral-850">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-[10px] font-extrabold text-neutral-200 uppercase tracking-widest font-mono">
                          1080p Dual Secure Call (Split Screen Feed)
                        </span>
                      </div>
                      <div className="text-[9px] font-bold text-[#8B5CF6] uppercase bg-violet-950/40 px-2 py-0.5 rounded border border-violet-900/30">
                        HD Encrypted
                      </div>
                    </div>

                    {/* Side-by-Side Split Video Streams Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full min-h-[280px] sm:min-h-[340px]">
                      
                      {/* Left Pane: Interviewer Stream (e.g. Rajeev, Sarah, etc.) */}
                      <div className="relative bg-neutral-900 border border-neutral-850 rounded-2xl overflow-hidden flex flex-col items-center justify-center p-6 shadow-inner group">
                        {/* Stream badge overlay */}
                        <div className="absolute top-3 left-3 z-20 bg-red-600/90 text-white font-black text-[8px] uppercase px-2 py-0.5 rounded-md flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                          LIVE
                        </div>
                        
                        {/* Background subtle gradient rings on speaker */}
                        {isSpeaking && (
                          <div className="absolute inset-0 bg-radial-gradient-to-r from-violet-600/10 to-transparent pointer-events-none" />
                        )}

                        <div className="relative z-10 flex flex-col items-center justify-center">
                          {/* Dynamic talking rings */}
                          {isSpeaking && (
                            <>
                              <motion.div 
                                className="absolute -inset-4 rounded-full border-2 border-violet-500/30"
                                animate={{ scale: [1, 1.3, 1.6], opacity: [0.6, 0.3, 0] }}
                                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                              />
                              <motion.div 
                                className="absolute -inset-8 rounded-full border border-violet-500/15"
                                animate={{ scale: [1, 1.25, 1.5], opacity: [0.5, 0.2, 0] }}
                                transition={{ duration: 1.8, delay: 0.5, repeat: Infinity, ease: "easeOut" }}
                              />
                            </>
                          )}
                          {isAnalyzing && (
                            <div className="absolute inset-0 rounded-full border-4 border-[#8B5CF6] animate-ping opacity-40"></div>
                          )}
                          
                          <motion.div 
                            className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-[#8B5CF6]/40 shadow-2xl z-10"
                            animate={
                              isAnalyzing
                                ? { scale: [1, 1.02, 1], filter: "brightness(0.95)" }
                                : isSpeaking
                                ? { scale: [1, 1.05, 1.02, 1.04, 1], y: [0, -2, 1, -1, 0] }
                                : { y: [0, -1, 0] }
                            }
                            transition={{
                              duration: isAnalyzing ? 1.5 : isSpeaking ? 1.5 : 4,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            <img 
                              src={RECRUITERS.find(r => r.id === selectedRecruiterId)?.image} 
                              alt="Interviewer" 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover" 
                            />
                          </motion.div>

                          {/* Floating soundwave indicator below interviewer picture */}
                          {isSpeaking && (
                            <div className="flex justify-center items-end gap-1 mt-3 h-6 pointer-events-none">
                              {Array.from({ length: 6 }).map((_, waveIdx) => (
                                <motion.div
                                  key={waveIdx}
                                  className="w-1 bg-violet-400 rounded-full"
                                  animate={{ height: [6, Math.random() * 20 + 6, 6] }}
                                  transition={{ duration: 0.3 + Math.random() * 0.3, repeat: Infinity, ease: "easeInOut" }}
                                />
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Bottom interviewer info bar overlay */}
                        <div className="absolute bottom-3 left-3 right-3 z-10 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-xl border border-neutral-800 flex justify-between items-center">
                          <div className="text-left">
                            <p className="text-[10px] font-extrabold text-white">
                              {RECRUITERS.find(r => r.id === selectedRecruiterId)?.name}
                            </p>
                            <p className="text-[8px] text-neutral-400 font-medium truncate max-w-[130px] sm:max-w-[200px]">
                              {RECRUITERS.find(r => r.id === selectedRecruiterId)?.role}
                            </p>
                          </div>
                          <span className="text-[7px] font-bold text-violet-400 bg-violet-950/55 px-1.5 py-0.5 rounded border border-violet-900/30 font-mono">
                            INTERVIEWER
                          </span>
                        </div>
                      </div>

                      {/* Right Pane: Candidate Stream (You) */}
                      <div className="relative bg-neutral-900 border border-neutral-850 rounded-2xl overflow-hidden flex flex-col items-center justify-center p-6 shadow-inner group">
                        {/* Stream badge overlay */}
                        <div className="absolute top-3 left-3 z-20 bg-emerald-600 text-white font-black text-[8px] uppercase px-2 py-0.5 rounded-md flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                          LIVE
                        </div>

                        {cameraStream ? (
                          <div className="absolute inset-0 w-full h-full">
                            <video 
                              ref={videoRef} 
                              autoPlay 
                              playsInline 
                              muted 
                              className="w-full h-full object-cover transform -scale-x-100" 
                            />
                          </div>
                        ) : (
                          /* High-resolution Profile Picture Fallback so they always see their face side-by-side with Raj */
                          <div className="relative z-10 flex flex-col items-center justify-center text-center">
                            
                            {/* Animated sound pulse if microphone is active */}
                            {isListening && (
                              <>
                                <motion.div 
                                  className="absolute -inset-4 rounded-full border-2 border-emerald-500/30"
                                  animate={{ scale: [1, 1.3, 1.6], opacity: [0.6, 0.3, 0] }}
                                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                                />
                                <motion.div 
                                  className="absolute -inset-8 rounded-full border border-emerald-500/15"
                                  animate={{ scale: [1, 1.25, 1.5], opacity: [0.5, 0.2, 0] }}
                                  transition={{ duration: 1.5, delay: 0.4, repeat: Infinity, ease: "easeOut" }}
                                />
                              </>
                            )}

                            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-emerald-500/40 shadow-2xl z-10 bg-neutral-950 flex items-center justify-center">
                              {user?.avatarUrl ? (
                                <img 
                                  src={user.avatarUrl} 
                                  alt="Candidate Profile" 
                                  className="w-full h-full object-cover" 
                                />
                              ) : (
                                <img 
                                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200" 
                                  alt="Candidate Professional Fallback Picture" 
                                  className="w-full h-full object-cover" 
                                />
                              )}
                            </div>

                            {/* Camera request trigger / switcher helper */}
                            <button
                              onClick={startCamera}
                              className="mt-3.5 px-3 py-1.5 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-800/40 text-[9px] font-black text-emerald-400 hover:text-white transition-all cursor-pointer z-20 active:scale-95"
                            >
                              🎥 Activate Webcam Feed
                            </button>
                          </div>
                        )}

                        {/* Floating live mic transcription wave overlay */}
                        {isListening && (
                          <div className="absolute bottom-16 left-3 right-3 z-20 flex items-center gap-1.5 bg-red-600/95 backdrop-blur-md px-2.5 py-1 rounded-xl text-[8px] font-extrabold text-white uppercase tracking-widest border border-red-500 self-center max-w-max mx-auto shadow-lg animate-pulse">
                            <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                            <span>Mic Picking Up Voice</span>
                            <div className="flex gap-0.5 h-2.5 items-end ml-1">
                              {Array.from({ length: 4 }).map((_, uIdx) => (
                                <motion.div
                                  key={uIdx}
                                  className="w-0.5 bg-white rounded-full"
                                  animate={{ height: [3, Math.random() * 9 + 3, 3] }}
                                  transition={{ duration: 0.2 + Math.random() * 0.2, repeat: Infinity }}
                                />
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Bottom candidate info bar overlay */}
                        <div className="absolute bottom-3 left-3 right-3 z-10 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-xl border border-neutral-800 flex justify-between items-center">
                          <div className="text-left">
                            <p className="text-[10px] font-extrabold text-white">
                              {user?.name || "Beshoy"} (You)
                            </p>
                            <p className="text-[8px] text-neutral-400 font-medium">
                              Candidate Assessment
                            </p>
                          </div>
                          <span className="text-[7px] font-bold text-emerald-400 bg-emerald-950/55 px-1.5 py-0.5 rounded border border-emerald-900/30 font-mono">
                            CANDIDATE
                          </span>
                        </div>
                      </div>

                    </div>

                    {/* Dedicated glassmorphism subtitle text overlay underneath the feeds */}
                    <div className="bg-neutral-900/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-neutral-850 flex items-start gap-2.5 shadow-xl">
                      <div className="text-xs shrink-0 bg-violet-950/60 text-violet-400 w-5 h-5 rounded-lg flex items-center justify-center border border-violet-900/40 font-black font-mono">
                        CC
                      </div>
                      <div className="text-left flex-1 min-w-0">
                        <p className="text-[11px] font-extrabold text-[#8B5CF6] uppercase tracking-wider mb-0.5">
                          {sessionHistory[sessionHistory.length - 1]?.role === 'assistant' 
                            ? `${RECRUITERS.find(r => r.id === selectedRecruiterId)?.name} (Speaking)`
                            : `Listening to your voice...`}
                        </p>
                        <p className="text-xs text-neutral-200 font-medium leading-relaxed">
                          {sessionHistory[sessionHistory.length - 1]?.role === 'assistant' 
                            ? sessionHistory[sessionHistory.length - 1]?.text 
                            : `The micro-listening wave is active. Speak clearly into your mic, or toggle standard hands-free mode.`}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Active controls bar */}
                  <div className="flex flex-wrap items-center justify-between gap-4 bg-neutral-900/60 p-4 rounded-2xl border border-neutral-850">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setIsMuted(!isMuted)}
                          className={`p-3 rounded-xl border transition-all cursor-pointer ${
                            isMuted 
                              ? 'bg-red-950/30 border-red-900/40 text-red-400 hover:bg-red-950/50' 
                              : 'bg-neutral-950 border-neutral-850 text-neutral-400 hover:text-white'
                          }`}
                          title={isMuted ? "Unmute Voice Reading" : "Mute Recruiter Voice"}
                        >
                          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                        </button>

                        <button
                          onClick={() => {
                            const latestAsst = [...sessionHistory].reverse().find(m => m.role === 'assistant');
                            if (latestAsst) {
                              speakText(latestAsst.text);
                            } else {
                              const recruiter = RECRUITERS.find(r => r.id === selectedRecruiterId);
                              if (recruiter) speakText(recruiter.greetingText);
                            }
                          }}
                          className="p-3 rounded-xl border border-neutral-850 bg-neutral-950 text-neutral-400 hover:text-white transition-all cursor-pointer"
                          title="Repeat Recruiter's Question"
                        >
                          <RefreshCw className="w-4 h-4" />
                        </button>

                        <div className="text-xs text-neutral-400 font-medium">
                          {isMuted ? "Recruiter muted" : "Voice active"}
                        </div>
                      </div>

                      {/* Continuous Voice / Hands-Free mode */}
                      <div className="flex items-center gap-3 bg-neutral-950 border border-neutral-850 px-4 py-2.5 rounded-2xl">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setAutoVoiceMode(!autoVoiceMode)}
                            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                              autoVoiceMode ? 'bg-[#8B5CF6]' : 'bg-neutral-850'
                            }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                                autoVoiceMode ? 'translate-x-4' : 'translate-x-0'
                              }`}
                            />
                          </button>
                          <div className="flex flex-col text-left">
                            <span className="text-[10px] font-bold text-white uppercase tracking-wider flex items-center gap-1">
                              Hands-Free Mode 
                              {autoVoiceMode && <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />}
                            </span>
                            <span className="text-[9px] text-neutral-500 leading-none mt-0.5">Auto-listen when recruiter pauses</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleFinishInterview}
                      disabled={isGeneratingReport}
                      className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-red-900/20 cursor-pointer"
                    >
                      <PhoneOff className="w-4 h-4" />
                      {isGeneratingReport ? 'Compiling analysis...' : 'End interview & get performance report'}
                    </button>
                  </div>
                </div>

                {/* Right Column: Interaction Console (4 cols) */}
                <div className="lg:col-span-4 space-y-4">
                  
                  {/* AI Strategic Live Coach Card */}
                  <div className="p-5 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-violet-600/10 rounded-full blur-2xl pointer-events-none"></div>
                    
                    <div className="flex justify-between items-center border-b border-neutral-900 pb-2.5">
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
                        <h4 className="text-[10px] font-bold text-white uppercase tracking-wider">AI Live Tactical Guidance</h4>
                      </div>
                      <span className="text-[8px] font-bold text-green-400 bg-green-950/40 border border-green-900/40 px-2 py-0.5 rounded uppercase">Active</span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest block mb-1">Coach Strategy Tip</span>
                        <p className="text-neutral-300 text-xs leading-relaxed font-serif italic pl-1.5 border-l-2 border-[#8B5CF6]">
                          "{feedbackTip}"
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest block">Detected Skills Shown</span>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {detectedSkills.map((sk, sIdx) => (
                            <span 
                              key={sIdx} 
                              className="bg-violet-950/40 border border-violet-900/30 text-violet-400 text-[9px] font-semibold px-2 py-0.5 rounded-lg"
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Message & Input Controls */}
                  <div className="p-5 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4 flex flex-col justify-between h-[320px]">
                    
                    <div className="space-y-2 flex-1 flex flex-col min-h-0">
                      <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest block">Candidate Speech Console</span>
                      
                      {/* Live transcripts list */}
                      <div className="flex-1 overflow-y-auto space-y-2 pr-1.5 min-h-0 text-[11px] leading-relaxed scrollbar-thin scrollbar-thumb-neutral-800">
                        {sessionHistory.slice(-4).map((m, mIdx) => (
                          <div key={mIdx} className={`p-2.5 rounded-xl border ${
                            m.role === 'user' 
                              ? 'bg-[#8B5CF6]/15 border-violet-900/40 text-neutral-200 ml-4' 
                              : 'bg-neutral-950/40 border-neutral-900 text-neutral-400 mr-4'
                          }`}>
                            <p className="font-bold text-[9px] uppercase tracking-wider mb-0.5 text-neutral-400">
                              {m.role === 'user' ? 'You' : 'Recruiter'}
                            </p>
                            <p className="line-clamp-3">{m.text}</p>
                          </div>
                        ))}
                        {isAnalyzing && (
                          <div className="flex items-center gap-2 text-[10px] text-neutral-500 p-2">
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span>Interviewer is listening & formulating response...</span>
                          </div>
                        )}
                        <div ref={chatBottomRef} />
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-neutral-900">
                      {/* Live Speech Recognition Error / Sandbox Permission Warning */}
                      {speechError && (
                        <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-900/40 text-[10px] text-amber-300 leading-normal space-y-1">
                          <p className="font-bold flex items-center gap-1">
                            ⚠️ Microphone Sandbox Notice
                          </p>
                          <p className="text-neutral-400 leading-relaxed text-[9px]">
                            Secure preview environments block mic access inside iframes. 
                            <strong className="text-white block mt-1">💡 Solutions:</strong>
                            1. Open this app in a <strong className="text-violet-400">New Tab</strong> to enable real-time mic input.
                            2. Or use <strong className="text-violet-400">AI Draft</strong> below to simulate a high-fidelity verbal response.
                          </p>
                        </div>
                      )}

                      {/* Micro transcription live interim text feedback */}
                      {liveInterimText && (
                        <div className="p-2 bg-neutral-950 rounded-xl border border-neutral-900 text-[10px] text-neutral-400 font-medium italic animate-pulse">
                          🎙️ Live hearing: <span className="text-white">"{liveInterimText}"</span>
                        </div>
                      )}

                      <textarea
                        rows={2}
                        value={userSpeechInput}
                        onChange={e => setUserSpeechInput(e.target.value)}
                        placeholder="Type response here or tap mic to dictate live speech..."
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-neutral-300 resize-none focus:outline-none focus:border-[#8B5CF6]"
                      />

                      <div className="grid grid-cols-6 gap-2">
                        {/* Audio Dictate Mic button */}
                        <button
                          type="button"
                          onClick={() => startSpeechRecognition()}
                          className={`col-span-2 py-2 rounded-xl border flex items-center justify-center gap-1 text-[9px] font-bold transition-all cursor-pointer ${
                            isListening 
                              ? 'bg-red-600 border-red-500 text-white animate-pulse font-extrabold' 
                              : 'bg-neutral-950 border-neutral-850 text-neutral-400 hover:text-white hover:bg-neutral-900'
                          }`}
                        >
                          <Mic className="w-3 h-3" />
                          {isListening ? 'Listening...' : 'Speak'}
                        </button>

                        {/* AI Auto-Draft response */}
                        <button
                          type="button"
                          onClick={handleAutoDraftAnswer}
                          disabled={isAnalyzing || isDrafting}
                          className="col-span-2 py-2 rounded-xl bg-violet-950/40 border border-violet-900/40 text-violet-400 hover:text-white hover:bg-violet-900/50 disabled:opacity-50 text-[9px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                          title="Generate a perfect answer based on your resume"
                        >
                          {isDrafting ? (
                            <RefreshCw className="w-3 h-3 animate-spin" />
                          ) : (
                            <Sparkles className="w-3 h-3" />
                          )}
                          {isDrafting ? 'Drafting...' : 'AI Draft'}
                        </button>

                        <button
                          onClick={() => handleSendUserResponse()}
                          disabled={!userSpeechInput.trim() || isAnalyzing || isDrafting}
                          className="col-span-2 py-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7c4df2] disabled:opacity-50 text-white font-bold text-[9px] flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Send className="w-3 h-3" />
                          Send
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Scorecard State Page (Completed) */}
            {scorecard && (
              <div className="space-y-6 text-left max-w-4xl mx-auto">
                
                {/* Scorecard Hero Banner */}
                <div className="p-8 rounded-3xl bg-neutral-900/40 border border-neutral-900 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-[#8B5CF6]/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
                  
                  <div className="space-y-3 relative z-10 text-center md:text-left">
                    <span className="text-[10px] font-extrabold text-[#8B5CF6] uppercase tracking-widest bg-violet-950/40 border border-violet-900/40 px-3 py-1 rounded-full">Interview Loop Complete</span>
                    <h2 className="text-2xl font-bold tracking-tight text-white font-display">Performance Evaluation Report</h2>
                    <p className="text-neutral-400 text-xs sm:text-sm max-w-lg leading-relaxed">
                      {scorecard.summary}
                    </p>
                  </div>

                  {/* Score circle */}
                  <div className="relative shrink-0 flex items-center justify-center">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle cx="64" cy="64" r="54" stroke="#1c1917" strokeWidth="8" fill="transparent" />
                      <circle cx="64" cy="64" r="54" stroke="#8B5CF6" strokeWidth="8" fill="transparent" 
                        strokeDasharray={2 * Math.PI * 54}
                        strokeDashoffset={2 * Math.PI * 54 * (1 - scorecard.score / 100)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute text-center">
                      <span className="text-2xl font-extrabold text-white block">{scorecard.score}</span>
                      <span className="text-[9px] text-neutral-500 font-bold uppercase tracking-widest block leading-none">Overall Score</span>
                    </div>
                  </div>
                </div>

                {/* Star rating overview & retry */}
                <div className="flex justify-between items-center bg-neutral-900/60 p-4 rounded-2xl border border-neutral-850">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-yellow-500" />
                    <span className="text-xs text-neutral-400 font-semibold uppercase">Loop Rating:</span>
                    <div className="flex items-center gap-0.5 text-yellow-500 ml-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < scorecard.starRating ? 'fill-current' : 'text-neutral-800'}`} 
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setScorecard(null);
                      setInterviewActive(false);
                    }}
                    className="px-4 py-2 bg-[#8B5CF6] hover:bg-[#7c4df2] text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Start New Simulation Loop
                  </button>
                </div>

                {/* Strengths & Weaknesses block */}
                <div className="grid md:grid-cols-2 gap-6">
                  
                  {/* Key Strengths */}
                  <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
                    <div className="flex items-center gap-2 border-b border-neutral-900 pb-3">
                      <div className="w-7 h-7 bg-green-950/30 border border-green-900/40 rounded-lg flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                      </div>
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">Tactical Strengths Identified</h3>
                    </div>
                    <ul className="space-y-3">
                      {scorecard.strengths?.map((str: string, sIdx: number) => (
                        <li key={sIdx} className="text-xs text-neutral-300 flex items-start gap-2.5 leading-relaxed bg-neutral-950/40 p-3 rounded-xl border border-neutral-900">
                          <span className="text-[#8B5CF6] font-bold">✓</span>
                          <span>{str}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Areas for Growth */}
                  <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
                    <div className="flex items-center gap-2 border-b border-neutral-900 pb-3">
                      <div className="w-7 h-7 bg-yellow-950/30 border border-yellow-900/40 rounded-lg flex items-center justify-center">
                        <AlertCircle className="w-4 h-4 text-yellow-500" />
                      </div>
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">Key Growth Areas</h3>
                    </div>
                    <ul className="space-y-3">
                      {scorecard.weaknesses?.map((weak: string, wIdx: number) => (
                        <li key={wIdx} className="text-xs text-neutral-300 flex items-start gap-2.5 leading-relaxed bg-neutral-950/40 p-3 rounded-xl border border-neutral-900">
                          <span className="text-yellow-500 font-bold">!</span>
                          <span>{weak}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Key Strategic Tips */}
                <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
                  <div className="flex items-center gap-2 border-b border-neutral-900 pb-3">
                    <div className="w-7 h-7 bg-violet-950/30 border border-violet-900/40 rounded-lg flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-violet-400" />
                    </div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">Coach Delivery Recommendations</h3>
                  </div>
                  <ul className="space-y-2">
                    {scorecard.tips?.map((tp: string, tIdx: number) => (
                      <li key={tIdx} className="text-xs text-neutral-300 flex items-start gap-2.5 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] mt-2 shrink-0"></span>
                        <span>{tp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Session full transcript review */}
                <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-neutral-900 pb-3">Full Session Transcript Review</h3>
                  <div className="space-y-3 max-h-80 overflow-y-auto pr-2 text-xs leading-relaxed scrollbar-thin scrollbar-thumb-neutral-800">
                    {sessionHistory.map((m, mIdx) => (
                      <div key={mIdx} className={`p-3.5 rounded-xl border ${
                        m.role === 'user' 
                          ? 'bg-[#8B5CF6]/15 border-violet-900/40 ml-8' 
                          : 'bg-neutral-950/40 border-neutral-900 mr-8'
                      }`}>
                        <p className="font-bold text-[9px] uppercase tracking-wider mb-1 text-neutral-400">
                          {m.role === 'user' ? 'You (Candidate)' : 'Interviewer'}
                        </p>
                        <p className="text-neutral-300">{m.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Interview From Scratch Modal */}
      <AnimatePresence>
        {showScratchModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-3xl p-6 space-y-5 text-left shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#8B5CF6]" /> Create Interview From Scratch
                  </h3>
                  <p className="text-[10px] text-neutral-400">Generate a personalized 10-question bank optimized for your profile.</p>
                </div>
                <button
                  onClick={() => setShowScratchModal(false)}
                  className="p-1 rounded-lg hover:bg-neutral-850 text-neutral-400 hover:text-white text-xs"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-neutral-400">Job Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Senior Software Engineer"
                      value={scratchTitle}
                      onChange={e => setScratchTitle(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#8B5CF6]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-neutral-400">Company Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Microsoft"
                      value={scratchCompany}
                      onChange={e => setScratchCompany(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#8B5CF6]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-neutral-400">Industry *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Finance, Tech, Health"
                      value={scratchIndustry}
                      onChange={e => setScratchIndustry(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#8B5CF6]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-neutral-400">Experience Level *</label>
                    <select
                      value={scratchExperience}
                      onChange={e => setScratchExperience(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-neutral-400 focus:outline-none"
                    >
                      <option value="Entry-level">Entry-level</option>
                      <option value="Mid-level">Mid-level</option>
                      <option value="Senior-level">Senior-level</option>
                      <option value="Lead / Manager">Lead / Manager</option>
                      <option value="Executive / VP">Executive / VP</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-neutral-400">Job Description *</label>
                  <textarea
                    rows={2}
                    placeholder="Paste the core of the job description here..."
                    value={scratchDesc}
                    onChange={e => setScratchDesc(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#8B5CF6] resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-neutral-400">Key Duties & Responsibilities</label>
                  <textarea
                    rows={2}
                    placeholder="List core responsibilities of this specific role..."
                    value={scratchResponsibilities}
                    onChange={e => setScratchResponsibilities(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#8B5CF6] resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-neutral-400">Additional Context / Personal Prep Notes</label>
                  <input
                    type="text"
                    placeholder="e.g. Focus on high-concurrency, fast-paced startup experience..."
                    value={scratchAdditional}
                    onChange={e => setScratchAdditional(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowScratchModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-neutral-400 hover:text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateScratchInterview}
                  disabled={!scratchTitle || !scratchCompany || !scratchDesc}
                  className="bg-[#8B5CF6] hover:bg-[#7c4df2] text-white text-xs font-bold px-5 py-2 rounded-xl transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Generate Interview Experience
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

