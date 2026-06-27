import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Profile, Job, Resume, ResumeVersion, Application, 
  CommunityPost, Comment, Review, BlogPost, ContactSubmission, 
  InterviewPrepSession 
} from '../types';
import { initialJobs, initialReviews, initialBlogs, initialCommunityPosts, initialComments } from './initialData';
import { 
  db, 
  auth, 
  handleFirestoreError, 
  OperationType 
} from '../firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut as fbSignOut, 
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  collection, 
  query, 
  where, 
  onSnapshot, 
  orderBy, 
  limit, 
  getDocs 
} from 'firebase/firestore';

interface AppContextProps {
  user: Profile | null;
  jobs: Job[];
  resumes: Resume[];
  activeResume: Resume | undefined;
  resumeVersions: ResumeVersion[];
  applications: Application[];
  posts: CommunityPost[];
  comments: Comment[];
  reviews: Review[];
  blogs: BlogPost[];
  contacts: ContactSubmission[];
  prepSessions: InterviewPrepSession[];
  
  likedJobs: string[];
  dislikedJobs: string[];
  savedJobs: string[];
  
  showConfetti: 'normal' | 'massive' | null;
  triggerConfetti: (type: 'normal' | 'massive') => void;
  
  // Auth Functions
  signUp: (email: string, name: string) => Promise<void>;
  signIn: (email: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  completeOnboarding: (goals: any, resumeText?: string) => Promise<void>;
  updateProfile: (data: Partial<Profile>) => Promise<void>;
  addXp: (amount: number, reason: string) => Promise<void>;
  
  // Resume Functions
  createResume: (title: string) => Promise<Resume>;
  saveResume: (resume: Resume, changesSummary?: string) => Promise<void>;
  deleteResume: (id: string) => Promise<void>;
  setPrimaryResume: (id: string) => Promise<void>;
  restoreResumeVersion: (version: ResumeVersion) => Promise<void>;
  
  // Application Functions
  addApplication: (jobId: string, status: Application['status']) => Promise<void>;
  updateApplicationStatus: (id: string, status: Application['status']) => Promise<void>;
  updateApplicationNotes: (id: string, notes: string) => Promise<void>;
  deleteApplication: (id: string) => Promise<void>;
  
  // Job Actions
  toggleSaveJob: (id: string) => void;
  likeJob: (id: string) => void;
  dislikeJob: (id: string) => void;
  addManualJob: (job: Omit<Job, 'id' | 'postedAt'>) => Promise<void>;
  
  // Community Functions
  createPost: (post: Omit<CommunityPost, 'id' | 'userId' | 'userName' | 'userAvatar' | 'userLevel' | 'upvotes' | 'upvotedBy' | 'commentCount' | 'createdAt'>) => Promise<void>;
  upvotePost: (id: string) => Promise<void>;
  addComment: (postId: string, content: string) => Promise<void>;
  
  // Reviews & Contacts
  addReview: (review: Omit<Review, 'id'>) => Promise<void>;
  addContactSubmission: (contact: Omit<ContactSubmission, 'id' | 'date' | 'resolved'>) => Promise<void>;
  resolveContact: (id: string) => Promise<void>;
  
  // Blog Functions
  createBlogPost: (post: Omit<BlogPost, 'id' | 'views' | 'date'>) => Promise<void>;
  updateBlogPost: (id: string, post: Partial<BlogPost>) => Promise<void>;
  deleteBlogPost: (id: string) => Promise<void>;
  incrementBlogViews: (id: string) => Promise<void>;
  
  // Prep Sessions
  savePrepSession: (session: InterviewPrepSession) => Promise<void>;
  
  // Theme Toggle
  toggleTheme: () => void;
  
  // AI Call helpers (client proxies to express backend server)
  aiExtractResume: (fileContent: string) => Promise<any>;
  aiImproveSummary: (currentSummary: string, jobContext?: string) => Promise<string>;
  aiEnhanceBullets: (bulletText: string, jobTitle?: string) => Promise<string>;
  aiAutoTailorResume: (resume: Resume, jobPosting: string) => Promise<{ tailored: Resume, changes: string[] }>;
  aiGenerateCoverLetter: (jobId: string, tone: string) => Promise<string>;
  aiGeneratePrepQuestions: (jobTitle: string, company: string, description: string) => Promise<any[]>;
  aiGradePrepAnswer: (question: string, answer: string) => Promise<{ feedback: string; starRating: number; suggestion: string }>;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

const DEFAULT_PROFILE = (email: string, name: string): Profile => ({
  id: `user-${Math.random().toString(36).substr(2, 9)}`,
  email,
  name,
  headline: 'Professional seeking opportunities',
  bio: 'Passionate about structural engineering and design.',
  location: 'San Francisco, CA',
  avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
  xp: 150,
  level: 1,
  subscription_tier: 'monthly_pro',
  onboarding_completed: false,
  onboarding_step: 1,
  badges: ['🚀 First Application'],
  theme: 'dark',
  show_in_leaderboard: true,
  allow_public_profile: true,
  created_at: new Date().toISOString()
});

const DEFAULT_RESUME = (userId: string, userEmail: string, userName: string): Resume => ({
  id: 'res-default',
  title: 'My Primary Resume',
  isPrimary: true,
  fullName: userName,
  location: 'San Francisco, CA',
  email: userEmail,
  phone: '123-456-7890',
  linkedinUrl: 'https://linkedin.com/in/janedoe',
  websiteUrl: 'https://janedoe.dev',
  summary: 'Experienced software practitioner skilled in front-end architectures and component performance optimization.',
  experience: [
    {
      id: 'exp-1',
      title: 'Senior Frontend Engineer',
      company: 'DesignFlow Inc.',
      location: 'Austin, TX',
      startDate: '08/2023',
      endDate: 'Present',
      current: true,
      description: '* Architected reusable web layouts using React and tailwind utility classes, cutting compile overhead by 24%.\n* Partnered with product metrics specialists to optimize state renders, boosting search retention rates by 18%.\n* Spearheaded transition to modular styling frameworks across internal dashboard portals.'
    }
  ],
  education: [
    {
      id: 'edu-1',
      school: 'Stanford University',
      degree: 'B.S. in Computer Science',
      location: 'Stanford, CA',
      startDate: '2019',
      endDate: '2023'
    }
  ],
  customSections: [],
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'State Management', 'REST APIs'],
  stylePreset: 'Modern',
  styleSettings: {
    alignment: 'left',
    contactLayout: 'single',
    accentColor: '#2563EB',
    font: 'Inter',
    fontSize: 'medium',
    margin: '0.8',
    lineSpacing: 'normal',
    headersCase: 'all-caps',
    showDividers: true,
    dateAlignment: 'right'
  },
  lastUpdated: new Date().toISOString()
});

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Profile | null>(() => {
    const cached = localStorage.getItem('fh_user');
    return cached ? JSON.parse(cached) : null;
  });

  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [resumeVersions, setResumeVersions] = useState<ResumeVersion[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [posts, setPosts] = useState<CommunityPost[]>(initialCommunityPosts);
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [blogs, setBlogs] = useState<BlogPost[]>(initialBlogs);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [prepSessions, setPrepSessions] = useState<InterviewPrepSession[]>([]);

  const [likedJobs, setLikedJobs] = useState<string[]>(() => {
    const cached = localStorage.getItem('fh_liked_jobs');
    return cached ? JSON.parse(cached) : [];
  });

  const [dislikedJobs, setDislikedJobs] = useState<string[]>(() => {
    const cached = localStorage.getItem('fh_disliked_jobs');
    return cached ? JSON.parse(cached) : [];
  });

  const [savedJobs, setSavedJobs] = useState<string[]>(() => {
    const cached = localStorage.getItem('fh_saved_jobs');
    return cached ? JSON.parse(cached) : ['job-1'];
  });

  const [showConfetti, setShowConfetti] = useState<'normal' | 'massive' | null>(null);

  // Sync state to LocalStorage as secondary local cache
  useEffect(() => {
    if (user) {
      localStorage.setItem('fh_user', JSON.stringify(user));
      const root = window.document.documentElement;
      if (user.theme === 'dark') {
        root.classList.add('dark');
        root.classList.remove('light-mode');
      } else {
        root.classList.remove('dark');
        root.classList.add('light-mode');
      }
    } else {
      localStorage.removeItem('fh_user');
    }
  }, [user]);

  useEffect(() => { try { localStorage.setItem('fh_liked_jobs', JSON.stringify(likedJobs)); } catch (e) { console.error(e); } }, [likedJobs]);
  useEffect(() => { try { localStorage.setItem('fh_disliked_jobs', JSON.stringify(dislikedJobs)); } catch (e) { console.error(e); } }, [dislikedJobs]);
  useEffect(() => { try { localStorage.setItem('fh_saved_jobs', JSON.stringify(savedJobs)); } catch (e) { console.error(e); } }, [savedJobs]);

  const toggleTheme = () => {
    if (user) {
      const nextTheme = user.theme === 'dark' ? 'light' : 'dark';
      updateProfile({ theme: nextTheme });
    } else {
      const root = window.document.documentElement;
      if (root.classList.contains('light-mode')) {
        root.classList.remove('light-mode');
        root.classList.add('dark');
      } else {
        root.classList.add('light-mode');
        root.classList.remove('dark');
      }
    }
  };

  const triggerConfetti = (type: 'normal' | 'massive') => {
    setShowConfetti(type);
    setTimeout(() => setShowConfetti(null), 4000);
  };

  // --- Real-Time Firestore Sync Listeners ---

  // 1. Listen to global seed data & trigger seed check
  useEffect(() => {
    const seedInitialDataIfEmpty = async () => {
      try {
        const jobsSnap = await getDocs(query(collection(db, 'jobs'), limit(1)));
        if (jobsSnap.empty) {
          for (const job of initialJobs) {
            await setDoc(doc(db, 'jobs', job.id), job);
          }
        }
        const reviewsSnap = await getDocs(query(collection(db, 'reviews'), limit(1)));
        if (reviewsSnap.empty) {
          for (const review of initialReviews) {
            await setDoc(doc(db, 'reviews', review.id), review);
          }
        }
        const blogsSnap = await getDocs(query(collection(db, 'blogs'), limit(1)));
        if (blogsSnap.empty) {
          for (const blog of initialBlogs) {
            await setDoc(doc(db, 'blogs', blog.id), blog);
          }
        }
        const postsSnap = await getDocs(query(collection(db, 'posts'), limit(1)));
        if (postsSnap.empty) {
          for (const post of initialCommunityPosts) {
            await setDoc(doc(db, 'posts', post.id), post);
          }
        }
        const commentsSnap = await getDocs(query(collection(db, 'comments'), limit(1)));
        if (commentsSnap.empty) {
          const subset = initialComments.slice(0, 30);
          for (const comment of subset) {
            await setDoc(doc(db, 'comments', comment.id), comment);
          }
        }
      } catch (err) {
        console.warn("Initial database seeding issue (falling back to preloaded data):", err);
      }
    };

    seedInitialDataIfEmpty();

    // Listen to global collections with error fallbacks
    const unsubJobs = onSnapshot(collection(db, 'jobs'), (snap) => {
      const list: Job[] = [];
      snap.forEach(d => list.push(d.data() as Job));
      if (list.length > 0) setJobs(list);
    }, (err) => {
      console.warn("Firestore jobs listener offline (running in local fallback):", err.message);
    });

    const unsubReviews = onSnapshot(collection(db, 'reviews'), (snap) => {
      const list: Review[] = [];
      snap.forEach(d => list.push(d.data() as Review));
      if (list.length > 0) setReviews(list);
    }, (err) => {
      console.warn("Firestore reviews listener offline (running in local fallback):", err.message);
    });

    const unsubBlogs = onSnapshot(collection(db, 'blogs'), (snap) => {
      const list: BlogPost[] = [];
      snap.forEach(d => list.push(d.data() as BlogPost));
      if (list.length > 0) setBlogs(list);
    }, (err) => {
      console.warn("Firestore blogs listener offline (running in local fallback):", err.message);
    });

    const unsubPosts = onSnapshot(query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(100)), (snap) => {
      const list: CommunityPost[] = [];
      snap.forEach(d => list.push(d.data() as CommunityPost));
      if (list.length > 0) setPosts(list);
    }, (err) => {
      console.warn("Firestore posts listener offline (running in local fallback):", err.message);
    });

    const unsubComments = onSnapshot(query(collection(db, 'comments'), orderBy('createdAt', 'desc'), limit(150)), (snap) => {
      const list: Comment[] = [];
      snap.forEach(d => list.push(d.data() as Comment));
      if (list.length > 0) setComments(list);
    }, (err) => {
      console.warn("Firestore comments listener offline (running in local fallback):", err.message);
    });

    return () => {
      unsubJobs();
      unsubReviews();
      unsubBlogs();
      unsubPosts();
      unsubComments();
    };
  }, []);

  // 2. Auth state observer & User specific data sync
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        // Fetch or listen to profile
        const userDocRef = doc(db, 'users', fbUser.uid);
        const unsubUser = onSnapshot(userDocRef, async (snap) => {
          if (snap.exists()) {
            setUser(snap.data() as Profile);
          } else {
            // Profile doesn't exist yet, wait for onboarding/signUp or create on the fly
            const defaultName = fbUser.displayName || fbUser.email?.split('@')[0] || 'User';
            const defaultProfile = {
              ...DEFAULT_PROFILE(fbUser.email || '', defaultName),
              id: fbUser.uid
            };
            try {
              await setDoc(userDocRef, defaultProfile);
              setUser(defaultProfile);
            } catch (err) {
              console.warn("Error creating default profile in Firestore (running in local mode):", err);
            }
          }
        }, (err) => {
          console.warn("User profile sync error:", err.message);
        });

        // Sync resumes
        const unsubResumes = onSnapshot(query(collection(db, 'resumes'), where('userId', '==', fbUser.uid)), async (snap) => {
          const list: Resume[] = [];
          snap.forEach(d => list.push(d.data() as Resume));
          
          if (list.length === 0) {
            // Seed a default resume for the user
            const initialRes = DEFAULT_RESUME(fbUser.uid, fbUser.email || 'user@example.com', fbUser.displayName || 'My Name');
            try {
              await setDoc(doc(db, 'resumes', initialRes.id), initialRes);
            } catch (err) {
              console.warn("Error seeding default resume:", err);
            }
          } else {
            setResumes(list);
          }
        }, (err) => {
          console.warn("Resumes sync offline:", err.message);
        });

        // Sync resume versions
        const unsubResumeVersions = onSnapshot(query(collection(db, 'resumeVersions'), where('userId', '==', fbUser.uid)), (snap) => {
          const list: ResumeVersion[] = [];
          snap.forEach(d => list.push(d.data() as ResumeVersion));
          setResumeVersions(list);
        }, (err) => {
          console.warn("Resume versions sync offline:", err.message);
        });

        // Sync applications
        const unsubApplications = onSnapshot(query(collection(db, 'applications'), where('userId', '==', fbUser.uid)), (snap) => {
          const list: Application[] = [];
          snap.forEach(d => list.push(d.data() as Application));
          setApplications(list);
        }, (err) => {
          console.warn("Applications sync offline:", err.message);
        });

        // Sync prep sessions
        const unsubPrepSessions = onSnapshot(query(collection(db, 'prepSessions'), where('userId', '==', fbUser.uid)), (snap) => {
          const list: InterviewPrepSession[] = [];
          snap.forEach(d => list.push(d.data() as InterviewPrepSession));
          setPrepSessions(list);
        }, (err) => {
          console.warn("Prep sessions sync offline:", err.message);
        });

        return () => {
          unsubUser();
          unsubResumes();
          unsubResumeVersions();
          unsubApplications();
          unsubPrepSessions();
        };
      } else {
        setUser(null);
        setResumes([]);
        setResumeVersions([]);
        setApplications([]);
        setPrepSessions([]);
      }
    });

    return () => unsubAuth();
  }, []);

  // --- Auth Actions ---

  const addXp = async (amount: number, reason: string) => {
    if (!user) return;
    const newXp = user.xp + amount;
    const currentLevel = user.level;
    const xpNeededForNext = currentLevel * 500;
    
    let newLevel = currentLevel;
    let finalXp = newXp;
    
    if (finalXp >= xpNeededForNext) {
      finalXp -= xpNeededForNext;
      newLevel += 1;
      triggerConfetti('normal');
    }
    
    let newBadges = [...user.badges];
    if (newLevel >= 5 && !newBadges.includes('🔥 On Fire')) {
      newBadges.push('🔥 On Fire');
    }
    
    const updatedUser = {
      ...user,
      xp: finalXp,
      level: newLevel,
      badges: newBadges
    };

    setUser(updatedUser);

    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'users', auth.currentUser.uid), updatedUser);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${auth.currentUser.uid}`);
      }
    }
  };

  const signUp = async (email: string, name: string) => {
    try {
      let fbUser;
      try {
        const cred = await createUserWithEmailAndPassword(auth, email, 'password123');
        fbUser = cred.user;
      } catch (err: any) {
        if (err.code === 'auth/email-already-in-use') {
          const cred = await signInWithEmailAndPassword(auth, email, 'password123');
          fbUser = cred.user;
        } else if (err.code === 'auth/operation-not-allowed') {
          console.warn("Email/password provider disabled. Falling back to anonymous sign-in...");
          const cred = await signInAnonymously(auth);
          fbUser = cred.user;
        } else {
          throw err;
        }
      }

      if (fbUser) {
        const profile = {
          ...DEFAULT_PROFILE(email, name),
          id: fbUser.uid,
        };
        try {
          await setDoc(doc(db, 'users', fbUser.uid), profile);
        } catch (dbErr) {
          console.warn("Firestore profile creation failed, using local profile:", dbErr);
        }
        setUser(profile);
        addXp(50, 'Registered Account');
      }
    } catch (err) {
      console.warn("Sign up auth failed, falling back to local simulation:", err);
      // Fallback to local profile
      const localId = `local-${Math.random().toString(36).substr(2, 9)}`;
      const profile = {
        ...DEFAULT_PROFILE(email, name),
        id: localId,
      };
      setUser(profile);
      addXp(50, 'Registered Account');
    }
  };

  const signIn = async (email: string) => {
    try {
      let fbUser;
      try {
        const cred = await signInWithEmailAndPassword(auth, email, 'password123');
        fbUser = cred.user;
      } catch (err: any) {
        if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
          const name = email.split('@')[0];
          try {
            const cred = await createUserWithEmailAndPassword(auth, email, 'password123');
            fbUser = cred.user;
          } catch (innerErr: any) {
            if (innerErr.code === 'auth/operation-not-allowed') {
              console.warn("Email/password provider disabled during register. Falling back to anonymous sign-in...");
              const cred = await signInAnonymously(auth);
              fbUser = cred.user;
            } else {
              throw innerErr;
            }
          }
          if (fbUser) {
            const profile = {
              ...DEFAULT_PROFILE(email, name.charAt(0).toUpperCase() + name.slice(1)),
              id: fbUser.uid,
            };
            try {
              await setDoc(doc(db, 'users', fbUser.uid), profile);
            } catch (dbErr) {
              console.warn("Firestore profile creation failed, using local profile:", dbErr);
            }
            setUser(profile);
            addXp(50, 'Registered Account');
            return;
          }
        } else if (err.code === 'auth/operation-not-allowed') {
          console.warn("Email/password provider disabled during sign-in. Falling back to anonymous sign-in...");
          const cred = await signInAnonymously(auth);
          fbUser = cred.user;
        } else {
          throw err;
        }
      }

      if (fbUser) {
        const userDocRef = doc(db, 'users', fbUser.uid);
        let userProfile: Profile | null = null;
        try {
          const userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            userProfile = userDocSnap.data() as Profile;
          }
        } catch (dbErr) {
          console.warn("Error getting Firestore user profile:", dbErr);
        }

        if (userProfile) {
          setUser(userProfile);
        } else {
          const name = email.split('@')[0];
          const profile = {
            ...DEFAULT_PROFILE(email, name.charAt(0).toUpperCase() + name.slice(1)),
            id: fbUser.uid,
          };
          try {
            await setDoc(userDocRef, profile);
          } catch (dbErr) {
            console.warn("Firestore profile creation failed, using local profile:", dbErr);
          }
          setUser(profile);
        }
        addXp(10, 'Daily Log In');
      }
    } catch (err) {
      console.warn("Sign in auth failed, falling back to local simulation:", err);
      // Fallback to local profile
      const localId = `local-${Math.random().toString(36).substr(2, 9)}`;
      const name = email.split('@')[0];
      const profile = {
        ...DEFAULT_PROFILE(email, name.charAt(0).toUpperCase() + name.slice(1)),
        id: localId,
      };
      setUser(profile);
      addXp(10, 'Daily Log In');
    }
  };

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const fbUser = result.user;
      if (fbUser) {
        const userDocRef = doc(db, 'users', fbUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setUser(userDoc.data() as Profile);
        } else {
          const name = fbUser.displayName || fbUser.email?.split('@')[0] || 'User';
          const email = fbUser.email || '';
          const newProfile: Profile = {
            ...DEFAULT_PROFILE(email, name),
            id: fbUser.uid,
            avatarUrl: fbUser.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
          };
          await setDoc(userDocRef, newProfile);
          setUser(newProfile);
          addXp(50, 'Registered Account');
        }
      }
    } catch (error) {
      console.error("Google Sign-In failed:", error);
    }
  };

  const signOut = async () => {
    try {
      await fbSignOut(auth);
      setUser(null);
    } catch (err) {
      console.error("Sign out failed in Firebase Auth:", err);
    }
  };

  const completeOnboarding = async (goals: any, resumeText?: string) => {
    if (!user) return;
    
    let updatedBadges = [...user.badges];
    if (resumeText && !updatedBadges.includes('📄 Resume Pro')) {
      updatedBadges.push('📄 Resume Pro');
    }
    
    const updated = {
      ...user,
      onboarding_completed: true,
      onboarding_step: 6,
      badges: updatedBadges,
      xp: user.xp + 50,
    };
    
    setUser(updated);

    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'users', auth.currentUser.uid), updated);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${auth.currentUser.uid}`);
      }
    }

    triggerConfetti('massive');
  };

  const updateProfile = async (data: Partial<Profile>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);

    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'users', auth.currentUser.uid), updated);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${auth.currentUser.uid}`);
      }
    }
  };

  // --- Resume Management ---

  const createResume = async (title: string): Promise<Resume> => {
    const currentUserId = auth.currentUser?.uid || user?.id || 'guest';
    const newResume: Resume = {
      id: `res-${Math.random().toString(36).substr(2, 9)}`,
      title,
      isPrimary: resumes.length === 0,
      fullName: user?.name || 'My Name',
      location: user?.location || 'San Francisco, CA',
      email: user?.email || 'my.email@example.com',
      phone: '',
      linkedinUrl: '',
      websiteUrl: '',
      summary: '',
      experience: [],
      education: [],
      customSections: [],
      skills: [],
      stylePreset: 'Modern',
      styleSettings: {
        alignment: 'left',
        contactLayout: 'single',
        accentColor: '#2563EB',
        font: 'Inter',
        fontSize: 'medium',
        margin: '0.8',
        lineSpacing: 'normal',
        headersCase: 'all-caps',
        showDividers: true,
        dateAlignment: 'right'
      },
      lastUpdated: new Date().toISOString()
    };
    
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'resumes', newResume.id), { ...newResume, userId: currentUserId });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `resumes/${newResume.id}`);
      }
    } else {
      setResumes([...resumes, newResume]);
    }

    return newResume;
  };

  const saveResume = async (updatedResume: Resume, changesSummary?: string) => {
    const oldResume = resumes.find(r => r.id === updatedResume.id);
    const updatedWithTime = { ...updatedResume, lastUpdated: new Date().toISOString() };
    const currentUserId = auth.currentUser?.uid || user?.id || 'guest';
    
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'resumes', updatedResume.id), { ...updatedWithTime, userId: currentUserId });
        
        if (oldResume && changesSummary) {
          const oldWordCount = oldResume.summary.split(/\s+/).length + 
                               oldResume.experience.reduce((acc, exp) => acc + exp.description.split(/\s+/).length, 0);
          const version: ResumeVersion = {
            id: `ver-${Math.random().toString(36).substr(2, 9)}`,
            resumeId: updatedResume.id,
            versionDate: new Date().toISOString(),
            wordCount: oldWordCount,
            changesSummary,
            contentSnapshot: JSON.parse(JSON.stringify(oldResume))
          };
          await setDoc(doc(db, 'resumeVersions', version.id), { ...version, userId: currentUserId });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `resumes/${updatedResume.id}`);
      }
    } else {
      if (oldResume && changesSummary) {
        const oldWordCount = oldResume.summary.split(/\s+/).length + 
                             oldResume.experience.reduce((acc, exp) => acc + exp.description.split(/\s+/).length, 0);
        const version: ResumeVersion = {
          id: `ver-${Math.random().toString(36).substr(2, 9)}`,
          resumeId: updatedResume.id,
          versionDate: new Date().toISOString(),
          wordCount: oldWordCount,
          changesSummary,
          contentSnapshot: JSON.parse(JSON.stringify(oldResume))
        };
        setResumeVersions([version, ...resumeVersions]);
      }
      setResumes(resumes.map(r => r.id === updatedResume.id ? updatedWithTime : r));
    }
  };

  const deleteResume = async (id: string) => {
    if (auth.currentUser) {
      try {
        await deleteDoc(doc(db, 'resumes', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `resumes/${id}`);
      }
    } else {
      setResumes(resumes.filter(r => r.id !== id));
      setResumeVersions(resumeVersions.filter(v => v.resumeId !== id));
    }
  };

  const setPrimaryResume = async (id: string) => {
    if (auth.currentUser) {
      try {
        const batchUpdates = resumes.map(async r => {
          await updateDoc(doc(db, 'resumes', r.id), { isPrimary: r.id === id });
        });
        await Promise.all(batchUpdates);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `resumes/${id}`);
      }
    } else {
      setResumes(resumes.map(r => ({ ...r, isPrimary: r.id === id })));
    }
  };

  const restoreResumeVersion = async (version: ResumeVersion) => {
    const restored = { ...version.contentSnapshot, lastUpdated: new Date().toISOString() };
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'resumes', version.resumeId), { ...restored, userId: auth.currentUser.uid });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `resumes/${version.resumeId}`);
      }
    } else {
      setResumes(resumes.map(r => r.id === version.resumeId ? restored : r));
    }
  };

  // --- Application Functions ---

  const addApplication = async (jobId: string, status: Application['status']) => {
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;
    
    const currentUserId = auth.currentUser?.uid || user?.id || 'guest';
    const newApp: Application = {
      id: `app-${Math.random().toString(36).substr(2, 9)}`,
      jobId,
      jobTitle: job.title,
      companyName: job.company,
      status,
      matchScore: Math.round(70 + Math.random() * 25),
      appliedDate: new Date().toISOString()
    };
    
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'applications', newApp.id), { ...newApp, userId: currentUserId });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `applications/${newApp.id}`);
      }
    } else {
      setApplications([...applications, newApp]);
    }

    addXp(25, 'Application logged');
  };

  const updateApplicationStatus = async (id: string, status: Application['status']) => {
    const oldApp = applications.find(a => a.id === id);
    if (!oldApp) return;
    
    if (status === 'Interview' && oldApp.status !== 'Interview') {
      addXp(100, 'Interview Confirmed');
      triggerConfetti('normal');
    } else if (status === 'Offer' && oldApp.status !== 'Offer') {
      addXp(200, 'Job Offer Received');
      triggerConfetti('massive');
    }
    
    if (auth.currentUser) {
      try {
        await updateDoc(doc(db, 'applications', id), { status });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `applications/${id}`);
      }
    } else {
      setApplications(applications.map(a => a.id === id ? { ...a, status } : a));
    }
  };

  const updateApplicationNotes = async (id: string, notes: string) => {
    if (auth.currentUser) {
      try {
        await updateDoc(doc(db, 'applications', id), { notes });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `applications/${id}`);
      }
    } else {
      setApplications(applications.map(a => a.id === id ? { ...a, notes } : a));
    }
  };

  const deleteApplication = async (id: string) => {
    if (auth.currentUser) {
      try {
        await deleteDoc(doc(db, 'applications', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `applications/${id}`);
      }
    } else {
      setApplications(applications.filter(a => a.id !== id));
    }
  };

  // --- Job Interactions ---

  const toggleSaveJob = (id: string) => {
    if (savedJobs.includes(id)) {
      setSavedJobs(savedJobs.filter(jId => jId !== id));
    } else {
      setSavedJobs([...savedJobs, id]);
    }
  };

  const likeJob = (id: string) => {
    if (!likedJobs.includes(id)) {
      setLikedJobs([...likedJobs, id]);
      setDislikedJobs(dislikedJobs.filter(jId => jId !== id));
    } else {
      setLikedJobs(likedJobs.filter(jId => jId !== id));
    }
  };

  const dislikeJob = (id: string) => {
    if (!dislikedJobs.includes(id)) {
      setDislikedJobs([...dislikedJobs, id]);
      setLikedJobs(likedJobs.filter(jId => jId !== id));
    } else {
      setDislikedJobs(dislikedJobs.filter(jId => jId !== id));
    }
  };

  const addManualJob = async (job: Omit<Job, 'id' | 'postedAt'>) => {
    const newJob: Job = {
      ...job,
      id: `job-${Math.random().toString(36).substr(2, 9)}`,
      postedAt: new Date().toISOString()
    };
    
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'jobs', newJob.id), newJob);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `jobs/${newJob.id}`);
      }
    } else {
      setJobs([newJob, ...jobs]);
    }
  };

  // --- Community Functions ---

  const createPost = async (post: any) => {
    const currentUserId = auth.currentUser?.uid || user?.id || 'anon';
    const newPost: CommunityPost = {
      ...post,
      id: `post-${Math.random().toString(36).substr(2, 9)}`,
      userId: currentUserId,
      userName: post.isAnonymous ? 'Anonymous Hawk' : (user?.name || 'User'),
      userAvatar: post.isAnonymous ? '' : (user?.avatarUrl || ''),
      userLevel: user?.level || 1,
      upvotes: 0,
      upvotedBy: [],
      commentCount: 0,
      createdAt: new Date().toISOString()
    };
    
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'posts', newPost.id), newPost);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `posts/${newPost.id}`);
      }
    } else {
      setPosts([newPost, ...posts]);
    }

    addXp(25, 'Community contribution');
  };

  const upvotePost = async (id: string) => {
    if (!user) return;
    const post = posts.find(p => p.id === id);
    if (!post) return;
    
    const isUpvoted = post.upvotedBy.includes(user.id);
    const upvotedBy = isUpvoted 
      ? post.upvotedBy.filter(uId => uId !== user.id)
      : [...post.upvotedBy, user.id];
    const upvotes = isUpvoted ? post.upvotes - 1 : post.upvotes + 1;
    
    if (auth.currentUser) {
      try {
        await updateDoc(doc(db, 'posts', id), { upvotes, upvotedBy });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `posts/${id}`);
      }
    } else {
      setPosts(posts.map(p => p.id === id ? { ...p, upvotes, upvotedBy } : p));
    }

    if (!isUpvoted && post.userId !== user.id) {
      addXp(5, 'Post upvoted');
    }
  };

  const addComment = async (postId: string, content: string) => {
    if (!user) return;
    const currentUserId = auth.currentUser?.uid || user.id;
    const newComment: Comment = {
      id: `comment-${Math.random().toString(36).substr(2, 9)}`,
      postId,
      userId: currentUserId,
      userName: user.name,
      userAvatar: user.avatarUrl,
      content,
      createdAt: new Date().toISOString(),
      upvotes: 0
    };
    
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'comments', newComment.id), newComment);
        const post = posts.find(p => p.id === postId);
        if (post) {
          await updateDoc(doc(db, 'posts', postId), { commentCount: post.commentCount + 1 });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `comments/${newComment.id}`);
      }
    } else {
      setComments([...comments, newComment]);
      setPosts(posts.map(p => p.id === postId ? { ...p, commentCount: p.commentCount + 1 } : p));
    }

    addXp(10, 'Comment posted');
  };

  // --- Reviews & Contacts ---

  const addReview = async (review: Omit<Review, 'id'>) => {
    const currentUserId = auth.currentUser?.uid || user?.id || 'anon';
    const newReview: Review = {
      ...review,
      id: `rev-${Math.random().toString(36).substr(2, 9)}`,
      userId: currentUserId,
      createdAt: new Date().toISOString()
    } as any;
    
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'reviews', newReview.id), newReview);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `reviews/${newReview.id}`);
      }
    } else {
      setReviews([newReview, ...reviews]);
    }
  };

  const addContactSubmission = async (contact: Omit<ContactSubmission, 'id' | 'date' | 'resolved'>) => {
    const newContact: ContactSubmission = {
      ...contact,
      id: `contact-${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toISOString(),
      resolved: false
    } as any;
    
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'contacts', newContact.id), newContact);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `contacts/${newContact.id}`);
      }
    } else {
      setContacts([newContact, ...contacts]);
    }
  };

  const resolveContact = async (id: string) => {
    if (auth.currentUser) {
      try {
        await updateDoc(doc(db, 'contacts', id), { resolved: true });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `contacts/${id}`);
      }
    } else {
      setContacts(contacts.map(c => c.id === id ? { ...c, resolved: true } : c));
    }
  };

  // --- Blog Management ---

  const createBlogPost = async (post: Omit<BlogPost, 'id' | 'views' | 'date'>) => {
    const newPost: BlogPost = {
      ...post,
      id: `blog-${Math.random().toString(36).substr(2, 9)}`,
      views: 0,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    } as any;
    
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'blogs', newPost.id), newPost);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `blogs/${newPost.id}`);
      }
    } else {
      setBlogs([newPost, ...blogs]);
    }
  };

  const updateBlogPost = async (id: string, updatedPost: Partial<BlogPost>) => {
    if (auth.currentUser) {
      try {
        await updateDoc(doc(db, 'blogs', id), updatedPost);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `blogs/${id}`);
      }
    } else {
      setBlogs(blogs.map(b => b.id === id ? { ...b, ...updatedPost } as BlogPost : b));
    }
  };

  const deleteBlogPost = async (id: string) => {
    if (auth.currentUser) {
      try {
        await deleteDoc(doc(db, 'blogs', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `blogs/${id}`);
      }
    } else {
      setBlogs(blogs.filter(b => b.id !== id));
    }
  };

  const incrementBlogViews = async (id: string) => {
    const blog = blogs.find(b => b.id === id);
    if (!blog) return;
    
    if (auth.currentUser) {
      try {
        await updateDoc(doc(db, 'blogs', id), { views: (blog.views || 0) + 1 });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `blogs/${id}`);
      }
    } else {
      setBlogs(blogs.map(b => b.id === id ? { ...b, views: (b.views || 0) + 1 } : b));
    }
  };

  // --- Interview Prep Sessions ---

  const savePrepSession = async (session: InterviewPrepSession) => {
    const currentUserId = auth.currentUser?.uid || user?.id || 'guest';
    
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'prepSessions', session.id), { ...session, userId: currentUserId });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `prepSessions/${session.id}`);
      }
    } else {
      setPrepSessions([session, ...prepSessions.filter(s => s.id !== session.id)]);
    }

    addXp(40, 'Interview prep finished');
  };

  // --- Backend AI Endpoints Callers ---
  const aiExtractResume = async (fileContent: string) => {
    const response = await fetch('/api/ai/resume-parse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeText: fileContent })
    });
    if (!response.ok) throw new Error('AI parse failed');
    return await response.json();
  };

  const aiImproveSummary = async (currentSummary: string, jobContext?: string) => {
    const response = await fetch('/api/ai/summary-improve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ summary: currentSummary, jobDescription: jobContext })
    });
    if (!response.ok) throw new Error('AI summary improve failed');
    const data = await response.json();
    return data.improved;
  };

  const aiEnhanceBullets = async (bulletText: string, jobTitle?: string) => {
    const response = await fetch('/api/ai/bullets-enhance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bullets: bulletText, jobTitle })
    });
    if (!response.ok) throw new Error('AI bullet enhancement failed');
    const data = await response.json();
    return data.enhanced;
  };

  const aiAutoTailorResume = async (resume: Resume, jobPosting: string) => {
    const response = await fetch('/api/ai/resume-tailor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resume, jobPosting })
    });
    if (!response.ok) throw new Error('AI tailor failed');
    const data = await response.json();
    return data;
  };

  const aiGenerateCoverLetter = async (jobId: string, tone: string) => {
    const job = jobs.find(j => j.id === jobId);
    const primaryResume = resumes.find(r => r.isPrimary) || resumes[0];
    const response = await fetch('/api/ai/cover-letter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ job, resume: primaryResume, tone })
    });
    if (!response.ok) throw new Error('AI cover letter generation failed');
    const data = await response.json();
    return data.letter;
  };

  const aiGeneratePrepQuestions = async (jobTitle: string, company: string, description: string) => {
    const response = await fetch('/api/ai/prep-questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobTitle, company, description })
    });
    if (!response.ok) throw new Error('AI questions failed');
    const data = await response.json();
    return data.questions;
  };

  const aiGradePrepAnswer = async (question: string, answer: string) => {
    const response = await fetch('/api/ai/grade-answer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, answer })
    });
    if (!response.ok) throw new Error('AI grading failed');
    return await response.json();
  };

  const activeResume = resumes.find(r => r.isPrimary) || resumes[0];

  return (
    <AppContext.Provider value={{
      user, jobs, resumes, activeResume, resumeVersions, applications, posts, comments, reviews, blogs, contacts, prepSessions,
      likedJobs, dislikedJobs, savedJobs, showConfetti, triggerConfetti,
      signUp, signIn, signInWithGoogle, signOut, completeOnboarding, updateProfile, addXp,
      toggleTheme,
      createResume, saveResume, deleteResume, setPrimaryResume, restoreResumeVersion,
      addApplication, updateApplicationStatus, updateApplicationNotes, deleteApplication,
      toggleSaveJob, likeJob, dislikeJob, addManualJob,
      createPost, upvotePost, addComment,
      addReview, addContactSubmission, resolveContact,
      createBlogPost, updateBlogPost, deleteBlogPost, incrementBlogViews,
      savePrepSession,
      aiExtractResume, aiImproveSummary, aiEnhanceBullets, aiAutoTailorResume, aiGenerateCoverLetter, aiGeneratePrepQuestions, aiGradePrepAnswer
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside an AppProvider');
  return context;
};
