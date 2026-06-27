export interface Profile {
  id: string;
  email: string;
  name: string;
  headline: string;
  bio: string;
  location: string;
  avatarUrl: string;
  linkedinUrl?: string;
  websiteUrl?: string;
  xp: number;
  level: number;
  subscription_tier: 'free' | 'monthly_pro' | 'admin';
  onboarding_completed: boolean;
  onboarding_step: number;
  badges: string[]; // List of badge IDs
  theme: 'light' | 'dark';
  show_in_leaderboard: boolean;
  allow_public_profile: boolean;
  created_at: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency: string;
  category: string;
  experienceLevel: 'Entry' | 'Mid' | 'Senior' | 'Lead' | 'Executive';
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  remoteType: 'Fully Remote' | 'Hybrid' | 'On-site';
  postedAt: string;
  description: string;
  requirements: string[];
  benefits: string[];
  keywords: string[];
  isFeatured: boolean; // "Hidden Gem"
  isTrending: boolean;
  sourceUrl: string;
  companySize?: string;
  companyIndustry?: string;
}

export interface Resume {
  id: string;
  title: string;
  isPrimary: boolean;
  fullName: string;
  location: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  websiteUrl: string;
  summary: string;
  experience: WorkExperience[];
  education: Education[];
  customSections: CustomSection[];
  skills: string[];
  stylePreset: 'Modern' | 'Executive' | 'Creative' | 'Minimal' | 'Classic' | 'Bold';
  styleSettings: StyleSettings;
  lastUpdated: string;
}

export interface WorkExperience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string; // MM/YYYY
  endDate: string; // MM/YYYY or "Present"
  current: boolean;
  description: string; // Markdown/bullets
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
}

export interface CustomSection {
  id: string;
  name: string;
  items: {
    id: string;
    title: string;
    subtitle?: string;
    date?: string;
    description?: string;
  }[];
}

export interface StyleSettings {
  alignment: 'left' | 'center';
  contactLayout: 'single' | 'multi';
  accentColor: string;
  font: string;
  fontSize: 'small' | 'medium' | 'large';
  margin: '0.4' | '0.6' | '0.8' | '1.0';
  lineSpacing: 'compact' | 'normal' | 'large';
  headersCase: 'normal' | 'all-caps' | 'small-caps';
  showDividers: boolean;
  dateAlignment: 'left' | 'right';
}

export interface ResumeVersion {
  id: string;
  resumeId: string;
  versionDate: string;
  wordCount: number;
  changesSummary: string;
  contentSnapshot: Resume;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  status: 'Saved' | 'Applied' | 'Interview' | 'Offer' | 'Rejected';
  matchScore: number;
  appliedDate: string;
  coverLetterText?: string;
  notes?: string;
  interviewDate?: string;
}

export interface CommunityPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userLevel: number;
  isAnonymous: boolean;
  postType: 'win' | 'question' | 'tip' | 'interview_experience' | 'general';
  title: string;
  content: string;
  tags: string[];
  companyName?: string;
  jobTitle?: string;
  outcome?: 'Got Interview' | 'Got Offer' | 'Rejected' | 'Pending';
  upvotes: number;
  upvotedBy: string[]; // User IDs
  commentCount: number;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
  upvotes: number;
}

export interface Review {
  id: string;
  reviewerName: string;
  reviewerInitials: string;
  role: string;
  platform: 'Google' | 'LinkedIn' | 'Trustpilot';
  rating: number;
  content: string;
  isFeatured: boolean;
  avatarSeed?: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  tags: string[];
  content: string; // Markdown
  coverEmoji: string;
  authorName: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  views: number;
  isPublished: boolean;
}

export interface ContactSubmission {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  topic: string;
  message: string;
  date: string;
  resolved: boolean;
}

export interface InterviewPrepSession {
  id: string;
  jobTitle: string;
  company: string;
  jobDescription: string;
  questions: {
    id: string;
    question: string;
    tip: string;
    userAnswer?: string;
    feedback?: string;
  }[];
  date: string;
}
