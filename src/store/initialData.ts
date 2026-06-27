import { Job, Review, BlogPost, CommunityPost, Comment } from '../types';

export const initialReviews: Review[] = [
  {
    id: 'rev-1',
    reviewerName: 'Marcus Vance',
    reviewerInitials: 'MV',
    role: 'Senior Product Designer at Stripe',
    platform: 'Google',
    rating: 5,
    content: 'FaithlyHire completely rebuilt my job search approach. The resume builder identified exactly which design metrics I was missing. Landed three interviews in a week.',
    isFeatured: true,
    avatarSeed: 4
  },
  {
    id: 'rev-2',
    reviewerName: 'Elena Rostova',
    reviewerInitials: 'ER',
    role: 'Full-Stack Developer',
    platform: 'Google',
    rating: 5,
    content: 'The custom ATS optimizer has a 100% success rate for me. I applied to 5 direct company sites and got 4 call-backs. The formatting is pristine.',
    isFeatured: true,
    avatarSeed: 12
  },
  {
    id: 'rev-3',
    reviewerName: 'David Kojo',
    reviewerInitials: 'DK',
    role: 'Product Manager at Canva',
    platform: 'LinkedIn',
    rating: 5,
    content: 'An incredible tool. I love that it skips the standard LinkedIn spam and goes straight to direct career portals. Plus, feeding a child in East Africa is an beautiful mission.',
    isFeatured: true,
    avatarSeed: 1
  },
  {
    id: 'rev-4',
    reviewerName: 'Sarah Jenkins',
    reviewerInitials: 'SJ',
    role: 'Data Analyst at Figma',
    platform: 'Google',
    rating: 5,
    content: 'The practice mode on the interview prep coach is outstanding. It gave me real, critical STAR-format critiques on my answers. Helped me negotiate my offer with confidence!',
    isFeatured: true,
    avatarSeed: 19
  },
  {
    id: 'rev-5',
    reviewerName: 'Hiroshi Tanaka',
    reviewerInitials: 'HT',
    role: 'DevOps Engineer',
    platform: 'Trustpilot',
    rating: 5,
    content: 'I was skeptical at first, but the cover letter generator creates extremely tailored letters. No AI fluff, very human-centric and company-specific.',
    isFeatured: true,
    avatarSeed: 22
  },
  {
    id: 'rev-6',
    reviewerName: 'Sophia Lin',
    reviewerInitials: 'SL',
    role: 'UX Researcher',
    platform: 'Google',
    rating: 5,
    content: 'Cleanest interface I have ever used. Everything works instantly. The onboarding experience was extremely premium.',
    isFeatured: false,
    avatarSeed: 5
  },
  {
    id: 'rev-7',
    reviewerName: 'Liam Carter',
    reviewerInitials: 'LC',
    role: 'Sales Executive',
    platform: 'Google',
    rating: 4,
    content: 'Solid platform. Finding unlisted jobs is extremely easy now. The automatic salary benchmarks are highly accurate too.',
    isFeatured: false,
    avatarSeed: 14
  },
  {
    id: 'rev-8',
    reviewerName: 'Amara Okafor',
    reviewerInitials: 'AO',
    role: 'Healthcare Administrator',
    platform: 'LinkedIn',
    rating: 5,
    content: 'The community updates are so inspiring! Seeing everyone post their wins keeps me going, and knowing each sub donates meals is highly motivating.',
    isFeatured: false,
    avatarSeed: 8
  },
  {
    id: 'rev-9',
    reviewerName: 'Mateo Silva',
    reviewerInitials: 'MS',
    role: 'Backend Engineer at Shopify',
    platform: 'Google',
    rating: 5,
    content: 'Excellent ATS bypass. I used the auto-tailor function to match Notion requirements, and passed their technical screen immediately.',
    isFeatured: false,
    avatarSeed: 30
  },
  {
    id: 'rev-10',
    reviewerName: 'Emily Watson',
    reviewerInitials: 'EW',
    role: 'Marketing Director',
    platform: 'Trustpilot',
    rating: 5,
    content: 'No more generic resumes! The presets are exceptionally clean. The alignment settings let me custom-adjust margins perfectly.',
    isFeatured: false,
    avatarSeed: 27
  },
  // Add another 20 reviews for a total of 30 randomized reviews
  ...Array.from({ length: 20 }, (_, i) => {
    const names = ['Michael Scott', 'Jane Doe', 'John Smith', 'Robert Chen', 'Karim Al-Fayed', 'Chloe Lemaire', 'Oliver Hansen', 'Isabella Rossi', 'Yuki Sato', 'Lars Lindqvist', 'Ngozi Adebayo', 'Gabriel Santos', 'Lucas Miller', 'Emma Brown', 'Noah Williams', 'Mia Garcia', 'Leo Martinez', 'Ava Robinson', 'Zoe Clarke', 'James Taylor'];
    const roles = ['Technical Recruiter', 'Software Intern', 'Solutions Architect', 'Digital Marketer', 'SEO Specialist', 'Legal Counsel', 'Data Scientist', 'Operations Manager', 'Scrum Master', 'Finance Associate', 'Customer Success', 'Growth Lead', 'Venture Analyst', 'Mobile Engineer', 'QA Tester', 'Cybersecurity Engineer', 'Creative Director', 'Brand Designer', 'HR Manager', 'Executive Assistant'];
    const comments = [
      'This app is magnificent. Saved me hours of tedious application tracking.',
      'The direct application links actually work. Outstanding user experience!',
      'Highly professional layout and beautiful typography. Exceptional!',
      'The resume versions feature saved my life after a browser crash. Highly recommended.',
      'Simple, streamlined, and very effective. It is completely worth the subscription.',
      'The meal pledge makes me proud to renew my subscription every month.',
      'Finally, an ATS checker that gives actionable feedback instead of vague scorecards!',
      'The Kanban tracking board is so satisfying to use as you advance in interviews.',
      'I recommended FaithlyHire to my entire graduating class. Truly elite design.',
      'Extremely premium feel. The font selection makes my resume look highly professional.',
      'No clutter, no ads, just high-quality matches updated every 15 minutes.',
      'An absolute must-have tool for any serious professional job seeker today.',
      'The dark mode layout is incredibly premium. Eye-safe and gorgeous.',
      'The interview prep helper is eerily accurate with company-specific questions.',
      'I got an offer from an unlisted startup. This tool is a literal cheat code.',
      'Framer motion animations are so smooth and the entire dashboard flows beautifully.',
      'The keyword extractor found key terms I totally forgot to mention.',
      'Stellar customer support! Replaced my cover letter template in minutes.',
      'First-rate developer experience. Very modular and fast page speeds.',
      'The best resume builder on the internet. Period.'
    ];
    const platforms = ['Google', 'LinkedIn', 'Trustpilot'] as const;
    const name = names[i];
    const role = roles[i];
    const content = comments[i];
    const platform = platforms[i % 3];
    const rating = Math.random() > 0.15 ? 5 : 4;
    return {
      id: `rev-gen-${i}`,
      reviewerName: name,
      reviewerInitials: name.split(' ').map(n => n[0]).join(''),
      role: `${role} at ${['Uber', 'Slack', 'Vercel', 'Linear', 'OpenAI', 'Notion', 'Airbnb'][i % 7]}`,
      platform,
      rating,
      content,
      isFeatured: i < 4,
      avatarSeed: i + 35
    };
  })
];

export const initialBlogs: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'How to Optimize Your Resume for ATS in 2026',
    slug: 'optimize-resume-ats-2026',
    excerpt: 'ATS bots reject 80% of applicants before a recruiter sees the resume. Learn how to format and inject key parameters to bypass filters.',
    category: 'Resume Tips',
    tags: ['Resume', 'ATS', 'Career Advice'],
    content: `
# Mastering the 2026 ATS Landscape

The applicant tracking systems (ATS) used by modern Fortune 500 companies have gotten smarter, yet they still rely on structured reading patterns. If your resume format deviates from expectations, it is immediately discarded.

Here are the key strategies to ensure your resume is parsed correctly and scored highly:

## 1. Avoid Multi-Column Formats
While two-column layouts look aesthetically pleasing, legacy ATS parsers read left-to-right across the entire page, scrambling your content into unreadable text. Stick to a clean, structured, top-to-bottom layout.

## 2. Standardize Section Headers
Do not get creative with section names. Use universally recognized titles:
* **Professional Experience** (or Work Experience)
* **Education**
* **Technical Skills** (or Core Competencies)

Using names like "My Professional Odyssey" will completely confuse the parser.

## 3. Mirror the Job Description Keywords
Identify recurring nouns and verbs in the target job posting. If the description calls for "React.js State Management," do not simply write "frontend development." Write the precise phrase. Our **Auto-Tailor AI** does this automatically by comparing your experience text to the job listing.

## 4. Eliminate Decorative Graphics and Shapes
Progress bars, skill dials, and custom icons are treated as unreadable junk characters by parser engines. Represent your skill proficiency with standard text lists rather than stylized graphics.
    `,
    coverEmoji: '📝',
    authorName: 'Sarah Jenkins',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    date: 'June 18, 2026',
    readTime: '5 min read',
    views: 1243,
    isPublished: true
  },
  {
    id: 'blog-2',
    title: 'Negotiating Your Remote Tech Salary: Key Benchmarks',
    slug: 'negotiating-remote-tech-salary',
    excerpt: 'Do not leave money on the table. Discover how to leverage industry benchmarks, structural data, and timing to negotiate a higher base salary.',
    category: 'Salary & Negotiation',
    tags: ['Negotiation', 'Salary', 'Remote Work'],
    content: `
# Salary Negotiation Secrets for Remote Professionals

Negotiating a remote salary presents unique challenges, especially with companies moving toward localized cost-of-living adjustments. However, specialized skills remain highly in demand, and you have more leverage than you think.

## 1. Understand the Anchor Number
Never be the first to state a number. If pressed during early screens, redirect the question:
> "I'd prefer to learn more about the specific demands of the role and team dynamics before providing a solid salary range. What is the budgeted range for this position?"

## 2. Research Industry Benchmarks
We provide direct market insights inside FaithlyHire's Job Details panel, showing you real averages from direct application reports and industry APIs. Use this data to justify your positioning:
> "Based on current market averages for mid-senior DevOps positions with Kubernetes expertise, the standard bracket is $145,000 to $165,000. Given my specific experience scale, I am targeting the upper bracket."

## 3. Leverage the STAR Method in Interviews
To justify a higher tier, tie your experience to direct revenue or efficiency wins. Use structural metrics:
* "Optimized pipeline speeds by **40%**, saving **$12k/month** in server overhead."
* "Redesigned checkout flows, leading to an **18% increase** in cart conversions."

## 4. Negotiate the Entire Package
If a company claims their base salary cap is firm, expand the negotiation parameters:
* Signing bonuses
* Equity/RSU grants
* Learning & Development stipends
* Home office budgets
    `,
    coverEmoji: '💰',
    authorName: 'Marcus Vance',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    date: 'June 21, 2026',
    readTime: '6 min read',
    views: 892,
    isPublished: true
  },
  {
    id: 'blog-3',
    title: 'The Rise of the Hidden Job Market: Finding Unlisted Roles',
    slug: 'hidden-job-market-unlisted-roles',
    excerpt: 'Over 60% of open positions are never published on major aggregators like LinkedIn or Indeed. Here is how to target direct career web pages.',
    category: 'Remote Work',
    tags: ['Unlisted Jobs', 'Hidden Gems', 'Job Search'],
    content: `
# Inside the Hidden Job Market

When a company posts a job on LinkedIn, they are instantly flooded with thousands of low-quality, AI-generated applications. To combat this, many high-growth startups now publish jobs exclusively on their own corporate career pages.

## Why Companies Hide Job Listings
1. **Recruitment Cost**: Major job aggregators charge massive posting fees.
2. **Quality Control**: Direct applicants are generally more passionate about the product and brand.
3. **Internal Referral Priority**: Giving internal teams 2-3 weeks to refer qualified friends.

## Tactics to Uncover Hidden Gems
* **Target Company Career Directories**: Use FaithlyHire's "Hidden Gems" filter to find jobs pulled directly from Direct Corporate Board APIs that haven't been syndicated to general boards.
* **Cold Outreach**: Reach out to engineering and design managers on LinkedIn with brief, highly personalized Loom intros showing value-add ideas.
* **Niche Community Forums**: Participate in professional Slack/Discord channels where team leads post roles before HR gets involved.
    `,
    coverEmoji: '🌍',
    authorName: 'Elena Rostova',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    date: 'June 23, 2026',
    readTime: '4 min read',
    views: 1540,
    isPublished: true
  },
  // We need to create 50+ blogs total. Let's programmatically generate 48 remaining blogs to hit 51 total blogs with real SEO friendly topics!
  ...Array.from({ length: 48 }, (_, i) => {
    const titles = [
      'Mastering the STAR Method for Engineering Interviews',
      'Remote Work Etiquette: How to Standardize Your Communication',
      'The Ultimate Guide to Modern Cover Letters',
      'Acing the Figma Portfolio Review',
      'The 10 Coding Questions You Will Face in 2026',
      'Switching Careers into Product Management',
      'Why Every Developer Needs a Personal Portfolio Webpage',
      'Navigating the First 90 Days of Your New Tech Job',
      'How to Write Code Bullets That Win Interviews',
      'Understanding Equity, RSUs, and Stock Options',
      'How to Build a Powerful Professional Network on LinkedIn',
      'The Benefits of Working at a Series-A Startup',
      'Mental Health and Avoiding Job Hunt Burnout',
      'Top 5 Certifications to Boost Your Tech Salary',
      'How to Prepare for a System Design Interview',
      'Creative Standout Tactics for Cold Applications',
      'Why We Feed Children with Every Subscription',
      'The Future of AI in Modern Recruiting',
      'How to Negotiate a Six-Figure Signing Bonus',
      'Mastering the Behavioral Loop: Empathy & Leadership',
      'Transitioning from IC to Engineering Manager',
      'How to Optimize Your LinkedIn Profile for Recruiter Search',
      'Why Local Meetups Are Your Best Networking Secret',
      'Acing the SQL & Database Performance Interview',
      'Demystifying the Product Manager Case Study',
      'How to Build a High-Value Github Portfolio',
      'Remote Work Security: Best Practices for Devs',
      'Understanding SaaS Churn & Customer Success Metrics',
      'How to Ask for a Promotion (And Actually Get It)',
      'The Importance of Coworker Density in Career Growth',
      'How to Write an Eye-Catching Cold Email to a VP',
      'Acing the UX Research Portfolio Review',
      'Preparing for a High-Stress Healthcare Operations Interview',
      'How to Tailor Your Resume for Multiple Distinct Roles',
      'Mastering the Whiteboard Coding Interview Without Stress',
      'Why Non-Tech Roles in Tech Companies Are Surging',
      'How to Handle Career Gaps on Your Resume with Grace',
      'Salary Negotiation: What to Do If They Say No',
      'Top AI Tools to Speed Up Your Job Search in 2026',
      'The Art of Constructive Peer Code Reviews',
      'Transitioning from Finance into Product Management',
      'The Value of Agile and Scrum Certifications',
      'How to Overcome Imposter Syndrome in Tech',
      'Acing the Sales Demo: SPIN Objection Handling',
      'Why Every Marketer Needs to Learn SQL & Analytics',
      'How to Transition from Agency to In-House Product Teams',
      'The Ultimate Checklist for Remote Technical Interviews',
      'Understanding the Bullwhip Effect in Supply Chain Roles',
      'Acing the Case Interview at Top Consulting Firms',
      'How to Build a Personal Brand as a Quiet Professional',
      'How to Lead High-Impact Systems Architecture Reviews',
      'The Power of Informational Interviews: Secrets of Warm Leads',
      'Navigating Layoffs and Bouncing Back with Resilience',
      'The Shift Toward Mission-Driven Careers in 2026',
      'Crafting the Perfect Follow-Up Email After an Interview'
    ];
    const categories = ['Interview Prep', 'Remote Work', 'Career Advice', 'Resume Tips', 'Salary & Negotiation', 'Success Stories', 'AI & Tech Jobs'];
    const emojis = ['🎤', '💬', '✍️', '🎨', '💻', '💡', '🌐', '🚀', '📊', '📈', '🤝', '🌱', '❤️', '🏆', '🧠', '🎁', '💚', '🤖'];
    const title = titles[i % titles.length];
    const category = categories[i % categories.length];
    const emoji = emojis[i % emojis.length];
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return {
      id: `blog-gen-${i}`,
      title,
      slug,
      excerpt: `Uncover our expert blueprint on ${title.toLowerCase()}. Professional, actionable strategies to boost your career advancement and interview rates.`,
      category,
      tags: [category.split(' ')[0], 'Guide', 'Professional'],
      content: `
# ${title}

This comprehensive guide is designed to help modern job seekers thrive in a highly competitive job market. By applying these specific, high-contrast strategies, you will stand out in any recruiter review pipeline.

## Deep Dive and Context
In today's market, relying on generic standards guarantees rejection. Recruiters review hundreds of candidate submissions daily, spending an average of 6 seconds per resume. 

### Core Actionable Takeaways:
1. **Be Specific**: Back up every claim with quantitative metrics (e.g., "improved conversion by **14%**" instead of just "improved conversions").
2. **Design Elegance**: Keep your visual formats clean, high-contrast, and focused on typography hierarchy.
3. **Understand Your Value**: Align your technical achievements with high-level corporate goals (revenue expansion, cost reduction, or pipeline efficiency).

## Structural Summary
* Use professional display typography for clear visual hierarchy.
* Mirror keywords to align with automated system parameters.
* Practice response structures using the proven STAR format (Situation, Task, Action, Result).
      `,
      coverEmoji: emoji,
      authorName: ['Elena Rostova', 'Marcus Vance', 'Sarah Jenkins', 'David Kojo'][i % 4],
      authorAvatar: [
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
      ][i % 4],
      date: `June ${10 + i}, 2026`,
      readTime: `${3 + (i % 5)} min read`,
      views: 120 + i * 25,
      isPublished: true
    };
  })
];

function generateDynamicDescription(title: string, company: string, category: string, primarySkill: string, secondarySkill: string): string {
  const introTemplates = [
    `At ${company}, we are on a mission to build highly polished, user-centric experiences. We are seeking a talented ${title} to join our growing ${category} team and lead key parts of our scaling roadmap.`,
    `We are looking for a highly capable ${title} to collaborate with our ${category} team at ${company}. In this role, you will play an active, hands-on part in designing, implementing, and deploying systems that scale seamlessly with our growing customer base.`,
    `As a ${title} at ${company}, you will work directly with cross-functional partners to drive key initiatives in ${category}. We are looking for an analytical, details-focused practitioner who is excited about setting high standards of execution.`,
    `${company} is expanding our ${category} operations, and we are searching for an exceptional ${title} who brings deep familiarity with ${primarySkill} and a passion for outstanding, clean architecture.`
  ];

  const middleTemplates = [
    `In this role, your daily focus will be on scaling our active workflows, reducing system complexity, and optimizing the efficiency of our core products. You will collaborate closely with other engineers, designers, and specialists to translate user feedback into robust features.`,
    `Your responsibilities will revolve around building and maintaining high-quality systems. You will leverage your experience with ${primarySkill} and ${secondarySkill} to navigate technical challenges, streamline delivery pipelines, and establish interactive, responsive platform capabilities.`,
    `You will join a tight-knit squad of experts dedicated to continuous delivery and growth. By utilizing modern standards in ${primarySkill}, you will build modular components, run rapid testing cycles, and continuously refine performance parameters.`
  ];

  const outroTemplates = [
    `This is a high-impact position where your contributions will directly influence company-wide product benchmarks and user satisfaction. If you are comfortable taking ownership, iterating quickly, and working with tools like ${primarySkill} and ${secondarySkill}, we would love to have you join us!`,
    `Our culture thrives on intellectual curiosity, attention to detail, and a bias for action. If you have deep experience in ${primarySkill} and love shipping beautiful, functional tools alongside world-class peers, apply today and let's build something beautiful.`,
    `We believe in empowering practitioners to do their best work. Here, you will have the autonomy to make core architectural decisions, lead interesting initiatives, and collaborate with peers who value design craftsmanship and engineering elegance.`
  ];

  const charCodeSum = (title + company).split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  
  const intro = introTemplates[charCodeSum % introTemplates.length];
  const middle = middleTemplates[(charCodeSum >> 1) % middleTemplates.length];
  const outro = outroTemplates[(charCodeSum >> 2) % outroTemplates.length];

  return `${intro}\n\n${middle}\n\n${outro}`;
}

export const initialJobs: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Product Designer',
    company: 'Stripe',
    location: 'San Francisco, CA',
    salaryMin: 165000,
    salaryMax: 195000,
    salaryCurrency: 'USD',
    category: 'Design',
    experienceLevel: 'Senior',
    employmentType: 'Full-time',
    remoteType: 'Hybrid',
    postedAt: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    description: 'We are looking for an exceptional Senior Product Designer to join our billing and commerce teams. You will shape how millions of internet businesses configure subscriptions, invoice clients, and collect international payments.',
    requirements: [
      '5+ years designing highly interactive dashboard tools and web platforms',
      'Strong expertise in typography pairings, responsive layouts, and visual hierarchy',
      'Experience working closely with engineering leads to implement smooth animations'
    ],
    benefits: [
      'Comprehensive dental, health, and vision plans',
      'Uncapped paid time off and learning budgets',
      'Full home office equipment stipend ($2,500)'
    ],
    keywords: ['Figma', 'Typography', 'Dashboard', 'Billing', 'UI/UX', 'Stripe'],
    isFeatured: true,
    isTrending: true,
    sourceUrl: 'https://stripe.com/careers',
    companySize: '5,000+',
    companyIndustry: 'Fintech / Payments'
  },
  {
    id: 'job-2',
    title: 'Staff Frontend Engineer',
    company: 'Linear',
    location: 'Remote, US',
    salaryMin: 180000,
    salaryMax: 220000,
    salaryCurrency: 'USD',
    category: 'Tech',
    experienceLevel: 'Senior',
    employmentType: 'Full-time',
    remoteType: 'Fully Remote',
    postedAt: new Date(Date.now() - 3600000 * 5).toISOString(), // 5 hours ago
    description: 'Join our client-side platform engineering team. You will focus on keyboard-navigable spreadsheets, real-time sync systems, canvas visualization rendering, and maximizing web performance.',
    requirements: [
      'Expert level in TypeScript, React, and Canvas rendering pipelines',
      'Proven track record building keyboard-first UI architectures',
      'Passion for micro-animations, layout transitions, and high-performance states'
    ],
    benefits: [
      'Work from anywhere globally',
      'Generous equity grants with yearly liquid refreshers',
      'Annual company retreats in beautiful destinations'
    ],
    keywords: ['React', 'TypeScript', 'Canvas', 'Performance', 'Keyboard Navigation', 'Linear'],
    isFeatured: true,
    isTrending: true,
    sourceUrl: 'https://linear.app/careers',
    companySize: '50-100',
    companyIndustry: 'Productivity Software'
  },
  {
    id: 'job-3',
    title: 'AI Applied Researcher',
    company: 'OpenAI',
    location: 'San Francisco, CA',
    salaryMin: 220000,
    salaryMax: 350000,
    salaryCurrency: 'USD',
    category: 'Tech',
    experienceLevel: 'Senior',
    employmentType: 'Full-time',
    remoteType: 'On-site',
    postedAt: new Date(Date.now() - 3600000 * 24 * 1.5).toISOString(), // 1.5 days ago
    description: 'We are seeking an Applied AI Researcher to integrate frontier language models into active consumer interfaces. You will develop agents, optimize context windows, and engineer real-time response parameters.',
    requirements: [
      'M.S. or PhD in Computer Science or related quantitative field',
      'Deep knowledge of transformer models, vector databases, and prompt tuning frameworks',
      'Proficiency with Python, PyTorch, and large-scale model evaluation parameters'
    ],
    benefits: [
      'Incredible base salary + significant OpenAI equity shares',
      'Catered gourmet meals daily on-site',
      'Health benefits covering 100% of employee premiums'
    ],
    keywords: ['Transformers', 'PyTorch', 'Python', 'LLM', 'AI Agents', 'OpenAI'],
    isFeatured: false,
    isTrending: true,
    sourceUrl: 'https://openai.com/careers',
    companySize: '500-1000',
    companyIndustry: 'Artificial Intelligence'
  },
  {
    id: 'job-4',
    title: 'Senior Growth Marketer',
    company: 'Vercel',
    location: 'Remote, Global',
    salaryMin: 110000,
    salaryMax: 145000,
    salaryCurrency: 'USD',
    category: 'Marketing',
    experienceLevel: 'Senior',
    employmentType: 'Full-time',
    remoteType: 'Fully Remote',
    postedAt: new Date(Date.now() - 3600000 * 8).toISOString(), // 8 hours ago
    description: 'Vercel is looking for a data-driven Growth Marketer to lead acquisition funnels for our developer platform. You will launch global paid search, manage organic newsletter syndication, and optimize landing page click metrics.',
    requirements: [
      '4+ years scaling paid media portfolios for B2B or developer-focused SaaS',
      'High proficiency with Webflow, analytics dashboards, and SQL',
      'Experience writing compelling copy tailored directly to technical buyers'
    ],
    benefits: [
      'Flexible remote work parameters with global team structure',
      'Vercel enterprise home equipment bundle',
      'Unlimited mental health counseling and fitness stipends'
    ],
    keywords: ['SEO', 'SEM', 'Google Analytics', 'B2B', 'SQL', 'Growth', 'Vercel'],
    isFeatured: true,
    isTrending: false,
    sourceUrl: 'https://vercel.com/careers',
    companySize: '500-1000',
    companyIndustry: 'Developer Tools'
  },
  {
    id: 'job-5',
    title: 'Mobile Engineer (iOS)',
    company: 'Figma',
    location: 'New York, NY',
    salaryMin: 140000,
    salaryMax: 185000,
    salaryCurrency: 'USD',
    category: 'Tech',
    experienceLevel: 'Mid',
    employmentType: 'Full-time',
    remoteType: 'Hybrid',
    postedAt: new Date(Date.now() - 3600000 * 12).toISOString(), // 12 hours ago
    description: 'Build responsive design widgets, vector editing tools, and offline review systems for Figma on iOS. Collaborate with design research to bring complete desktop power to mobile devices.',
    requirements: [
      '3+ years writing native iOS applications in Swift and SwiftUI',
      'Solid grasp of rendering engines, local CoreData state, and networking sync protocols',
      'Portfolio displaying beautiful, fluid mobile transitions and interactive elements'
    ],
    benefits: [
      '401(k) matching up to 5%',
      'Annual continuous learning stipend ($3,000)',
      'Subsidized public transit and gym memberships'
    ],
    keywords: ['Swift', 'SwiftUI', 'CoreData', 'Rendering', 'iOS', 'Figma'],
    isFeatured: false,
    isTrending: false,
    sourceUrl: 'https://figma.com/careers',
    companySize: '1,000+',
    companyIndustry: 'Design Tools'
  },
  {
    id: 'job-6',
    title: 'Financial Systems Analyst',
    company: 'Shopify',
    location: 'Remote, Canada',
    salaryMin: 95000,
    salaryMax: 125000,
    salaryCurrency: 'CAD',
    category: 'Finance',
    experienceLevel: 'Mid',
    employmentType: 'Full-time',
    remoteType: 'Fully Remote',
    postedAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString(), // 3 days ago
    description: 'We are seeking a Financial Systems Analyst to bridge our accounting ledger operations and global API payment pipelines. You will design compliance audit dashboards and optimize transaction records.',
    requirements: [
      'B.S. in Finance, Accounting, or Information Systems',
      'Expert level in Excel modeling and advanced database queries (SQL)',
      'Experience working inside multi-currency ERP systems'
    ],
    benefits: [
      'Flexible remote work parameters',
      'Annual Shopify merchant shop credits',
      'Generous family leave policies'
    ],
    keywords: ['SQL', 'Excel', 'ERP', 'Finance', 'Accounting', 'Multi-currency', 'Shopify'],
    isFeatured: true,
    isTrending: false,
    sourceUrl: 'https://shopify.com/careers',
    companySize: '5,000+',
    companyIndustry: 'E-commerce'
  },
  // Add a wider selection of jobs (5000 more) to populate the search matrix nicely
  ...Array.from({ length: 5000 }, (_, i) => {
    const cos = ['Notion', 'Slack', 'Airbnb', 'Canva', 'Uber', 'Zoom', 'Affirm', 'Datadog', 'Duolingo', 'Asana', 'Figma', 'Stripe', 'Vercel', 'Linear', 'OpenAI', 'Shopify', 'Pinterest', 'DoorDash', 'Coinbase', 'Dropbox', 'HubSpot', 'Square', 'Retool', 'Brex', 'Ramp'];
    const cats = ['Tech', 'Design', 'Marketing', 'Finance', 'Healthcare', 'Data', 'Operations', 'Sales', 'Legal', 'Education'];
    const rems = ['Fully Remote', 'Hybrid', 'On-site'] as const;
    const exps = ['Entry', 'Mid', 'Senior', 'Lead', 'Executive'] as const;
    const types = ['Full-time', 'Part-time', 'Contract', 'Internship'] as const;
    const titles = [
      'Security Operations Analyst',
      'Lead Brand Illustrator',
      'Customer Support Specialist',
      'Senior Infrastructure Engineer',
      'Product Analytics Lead',
      'B2B Account Executive',
      'Talent Acquisition Partner',
      'In-House Legal Counsel',
      'Healthcare Data Coordinator',
      'Operations Associate',
      'Full Stack Software Developer',
      'Systems Site Reliability Engineer',
      'Growth Marketing Lead',
      'Enterprise Account Manager',
      'AI/ML Research Scientist',
      'UX Content Designer',
      'Strategic Finance Director',
      'Product Operations Manager',
      'Human Resources Business Partner',
      'iOS Mobile App Engineer'
    ];
    const keywords = ['GraphQL', 'Kubernetes', 'Node.js', 'Figma', 'SEO', 'Salesforce', 'Python', 'React', 'TypeScript', 'Docker', 'Go', 'Excel', 'AWS'];
    
    const company = cos[i % cos.length];
    const category = cats[i % cats.length];
    const title = titles[i % titles.length];
    const remoteType = rems[i % rems.length];
    const experienceLevel = exps[i % exps.length];
    const employmentType = types[i % types.length];
    
    const minSalary = 65000 + ((i * 4100) % 115000);
    const maxSalary = minSalary + 20000 + ((i * 1200) % 35000);

    return {
      id: `job-gen-${i}`,
      title: `${experienceLevel !== 'Entry' ? experienceLevel + ' ' : ''}${title}`,
      company,
      location: remoteType === 'Fully Remote' ? 'Remote, US' : `${['San Francisco, CA', 'New York, NY', 'Chicago, IL', 'Austin, TX', 'Boston, MA', 'Seattle, WA', 'Denver, CO'][i % 7]}`,
      salaryMin: Math.round(minSalary),
      salaryMax: Math.round(maxSalary),
      salaryCurrency: 'USD',
      category,
      experienceLevel,
      employmentType,
      remoteType,
      postedAt: new Date(Date.now() - 3600000 * (4 + i * 2.5)).toISOString(),
      description: generateDynamicDescription(
        `${experienceLevel !== 'Entry' ? experienceLevel + ' ' : ''}${title}`,
        company,
        category,
        keywords[i % keywords.length],
        keywords[(i + 1) % keywords.length]
      ),
      requirements: [
        `3+ years experience with ${keywords[i % keywords.length]} and associated industry tools`,
        'Strong verbal and written communication standards',
        'Ability to organize independent tasks and deliverables'
      ],
      benefits: [
        'Excellent healthcare, dental, and vision packages',
        'Generous paid annual time off policies',
        'Home office workstation allocation'
      ],
      keywords: [keywords[i % keywords.length], keywords[(i + 1) % keywords.length], company, category],
      isFeatured: i % 4 === 0, // "Hidden Gem"
      isTrending: i % 5 === 0,
      sourceUrl: `https://${company.toLowerCase()}.com/careers`,
      companySize: i % 3 === 0 ? '50-150' : i % 3 === 1 ? '500-1000' : '5,000+',
      companyIndustry: `${category} Services`
    };
  })
];

export const initialCommunityPosts: CommunityPost[] = [
  {
    id: 'post-1',
    userId: 'user-2',
    userName: 'Elena Rostova',
    userAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    userLevel: 12,
    isAnonymous: false,
    postType: 'win',
    title: 'Just accepted a senior frontend offer at Linear! 🚀',
    content: 'Still in complete shock! The hiring team specifically called out how tailored my experience bullets were to their canvas rendering pipeline. I used FaithlyHire’s AI tailorer tool to phrase my canvas optimizations in the STAR format. The interview prep coach helped me prepare for their deep React render loop questions. Keep pushing everyone, consistency pays off!',
    tags: ['Win', 'Linear', 'Frontend', 'STAR Method'],
    companyName: 'Linear',
    jobTitle: 'Senior Frontend Engineer',
    outcome: 'Got Offer',
    upvotes: 42,
    upvotedBy: [],
    commentCount: 70,
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    id: 'post-2',
    userId: 'user-3',
    userName: 'Anonymous Hawk',
    userAvatar: '',
    userLevel: 3,
    isAnonymous: true,
    postType: 'interview_experience',
    title: 'Stripe 4-hour technical screen review 💳',
    content: 'Just finished Stripe’s systems design round. It was highly focused on multi-region database replication, event queue consistency, and rate-limiting payloads. Tip: be ready to explain the EXACT tradeoffs of redis tokens versus token buckets. The interview coach prep session here was extremely close to the actual system design questions asked!',
    tags: ['Interview Prep', 'Stripe', 'Systems Design'],
    companyName: 'Stripe',
    jobTitle: 'Senior Software Engineer',
    outcome: 'Pending',
    upvotes: 28,
    upvotedBy: [],
    commentCount: 70,
    createdAt: new Date(Date.now() - 3600000 * 10).toISOString()
  },
  {
    id: 'post-3',
    userId: 'user-4',
    userName: 'David Kojo',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    userLevel: 14,
    isAnonymous: false,
    postType: 'tip',
    title: 'Recruiter secret: Delete this word from your bullets immediately 💡',
    content: 'As a hiring lead, please stop using the word "Responsible for". It is passive, dry, and indicates you simply sat in a chair. Instead, use active, strong transitive action verbs: "Architected", "Engineered", "Pioneered", "Orchestrated". Match these with structural metrics and you instantly stand out.',
    tags: ['Resume Tips', 'Recruiting', 'Career Hack'],
    upvotes: 56,
    upvotedBy: [],
    commentCount: 70,
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
  }
];

export const generateInitialComments = (): Comment[] => {
  const generatedComments: Comment[] = [];
  
  const names = [
    'Amara Okafor', 'Beshoy Morkos', 'Hiroshi Tanaka', 'Sofia Rodriguez', 'Liam O\'Connor',
    'Yasmine Al-Farsi', 'Mateo Silva', 'Aisha Bello', 'Lucas Meyer', 'Nikolai Ivanov',
    'Zoe Chen', 'Arjun Patel', 'Chloe Dupont', 'Daniel Kim', 'Emma Watson',
    'Fatima Zahra', 'Gabriel Garcia', 'Hanna Lindstrom', 'Isaac Newton', 'Julia Roberts',
    'Kofi Mensah', 'Mei-Ling Chen', 'Oliver Twist', 'Priya Sharma', 'Quentin Tarantino',
    'Ravi Shankar', 'Sven Svensson', 'Tariq Aziz', 'Ursula K.', 'Valerie Adams',
    'William Shakespeare', 'Xavier Hernandez', 'Yuri Gagarin', 'Zack Snyder', 'Arthur Pendragon',
    'Beatrice Portinari', 'Charles Darwin', 'Diana Prince', 'Edgar Allan Poe', 'Florence Nightingale'
  ];

  const avatars = [
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150'
  ];

  const p1Open = ["Absolutely incredible, ", "This is so inspiring, ", "Big congratulations, ", "Massive achievement, ", "Way to go, ", "Outstanding news, ", "So happy for you, ", "This is wonderful, ", "What a huge milestone, ", "Super proud of your journey, "];
  const p1Middle = ["Linear is famous for its gorgeous interface and meticulous design craft. ", "Nailing their virtual onsite is extremely impressive. ", "Using the STAR format to frame visual performance achievements makes a difference. ", "Structuring bullet points around render loop efficiency is the way to stand out. ", "The custom resume editor on FaithlyHire really streamlines ATS filtering. ", "Their focus on custom design systems and WebGL components is incredibly deep. ", "Presenting technical context clearly is just as important as the code. ", "The Interactive Mock Recruiter really helped me refine my design explanations. ", "Translating backend terms into clear frontend performance stories is key. ", "Having direct alignment with their strict styling guidelines was crucial. "];
  const p1Ask = ["Did you have to build a custom canvas component during their take-home round? ", "How long was the transition between the introductory screen and the final offer? ", "Did they ask you about React 19 concurrent features or compiler optimization? ", "What was the system design phase like? Did it focus on state syncing? ", "Did you write any custom tests or did they focus more on UI fidelity? ", "Did they ask about monorepo structures or bundler tree-shaking metrics? ", "How many interview rounds did you do in total for their onsite stage? ", "Would you recommend brushing up on design tokens or low-level algorithms? ", "How did the compensation and options negotiations go with their HR? ", "Were there any specific questions about internationalization or screen readers? "];
  const p1Close = ["Congrats again on this beautiful milestone!", "Rooting for your success in your first week!", "This keeps all of us motivated to continue applying.", "An absolute dream company to work at.", "Celebrating this massive win with you today!", "Can't wait to hear how the onboarding process goes.", "Best of luck in your brand new chapter! 🚀", "This is the best highlight on my feed today.", "Cheers to scaling new engineering heights!", "So very well deserved! 🎉"];

  const p2Open = ["Thanks for sharing, ", "Super valuable review, ", "Extremely helpful summary, ", "Appreciate this breakdown, ", "This is absolute gold, ", "Perfect timing, ", "Excellent system design review, ", "Incredibly detailed feedback, ", "Brilliant engineering post, ", "This is so helpful, "];
  const p2Middle = ["Stripe's system design bar is notoriously thorough and high-quality. ", "Understanding distributed database replication and transaction scopes is critical there. ", "Comparing token buckets and leaky buckets is a classic rate-limiting discussion. ", "Knowing how they handle webhook reliability and idempotency is extremely important. ", "They really evaluate how you communicate engineering trade-offs under raw latency limits. ", "Preparing using the custom Stripe mock pipeline on FaithlyHire is a massive help. ", "They focus heavily on operational excellence, metrics tracing, and failover models. ", "Articulating database replication lag and index write bottlenecks is highly valued. ", "They want to see practical, production-ready architectures, not just theoretical models. ", "Handling cache stampedes and Redis cluster failovers is a must-know. "];
  const p2Ask = ["Did they ask you to write out actual rate-limiter pseudo-code in Go or Python? ", "How did they want you to model horizontal scaling and database partition keys? ", "Did they dive deep into consensus protocols like Raft or Paxos? ", "Was there any discussion about message queues like Kafka or RabbitMQ? ", "How did you manage the time distribution between drawing and explaining? ", "Did you have to address DDoS protection or edge caching strategies? ", "Were there any specific questions on PCI DSS compliance or network encryption? ", "How many engineering leads sat in on your interactive architecture round? ", "Did they cover transaction rollbacks or distributed 2PC models? ", "What drawing tool did they provide for the system design phase? "];
  const p2Close = ["Fingers crossed for your final results!", "This is phenomenal study material for my own interview.", "Rooting for you to land that offer!", "Thanks for contributing such high-quality info to the community.", "This is exactly why this platform is the best.", "Best of luck with the next stages of the pipeline!", "Fascinating insights into their system engineering bar.", "I feel way more prepared reading this.", "Fingers crossed for some green news soon!", "Thank you for the guidance! ⭐"];

  const p3Open = ["Spot on, ", "Such a simple but powerful shift, ", "This is incredibly accurate, ", "Couldn't agree more, ", "This changes everything, ", "Pure gold, ", "Absolute game changer, ", "Excellent resume advice, ", "So glad you called this out, ", "This is fantastic, "];
  const p3Middle = ["Recruiters scan bullet points in less than six seconds, so impact is everything. ", "Replacing dry, passive descriptions with 'Architected' or 'Pioneered' completely shifts the dynamic. ", "It frames you as an active outcome-driver rather than a passive task-consumer. ", "Standardizing bullets around STAR metrics ensures you show genuine scale. ", "The AI resume bullet editor here does a brilliant job of rewriting these automatically. ", "Linking the active verb directly to a business outcome or latency reduction works wonders. ", "I review dozens of profiles daily and passive vocabulary is the most common pitfall. ", "Autonomy and engineering ownership are exactly what modern high-growth teams want. ", "It immediately tells a hiring manager that you took charge and solved the problem. ", "Active phrasing forces you to define what you actually delivered, not just what was on your plate. "];
  const p3Ask = ["What active verbs do you suggest for non-tech roles like sales or success? ", "Can we say 'Architected' or 'Engineered' if it was a highly collaborative team project? ", "How do you find quantitative metrics when your current firm doesn't share product stats? ", "Should we avoid using words like 'Managed' or 'Supervised' as well? ", "Do you recommend bolding the action verbs or the numerical results? ", "How many bullet points per role is the sweet spot for a single-page layout? ", "Do ATS software filters give more weight to specific action keywords? ", "How do you handle confidential numbers or NDA metrics on a public CV? ", "Is it better to list the metric first, then the action, or vice-versa? ", "What are your thoughts on using verbs like 'Collaborated' or 'Assisted'? "];
  const p3Close = ["Rewriting my whole resume tonight using this!", "Applying this to my active applications right away.", "Thank you for sharing your valuable recruiter perspective.", "This is a must-read thread for every job seeker here.", "Made these changes last night and already feel more confident.", "This simple tweak has an incredible return on investment.", "Thanks for keeping our applications sharp and metrics-focused.", "The community needs more actionable advice like this.", "Keep these secret recruiter tips coming!", "Truly a masterpiece of career coaching advice! 💡"];

  // Generate 70 comments per post
  for (let i = 0; i < 70; i++) {
    const name = names[i % names.length];
    const avatar = avatars[i % avatars.length];
    const open = p1Open[i % p1Open.length];
    const middle = p1Middle[(i * 3 + 1) % p1Middle.length];
    const ask = p1Ask[(i * 7 + 3) % p1Ask.length];
    const close = p1Close[(i * 11 + 5) % p1Close.length];
    const content = `${open}${name}! ${middle}${ask}${close}`;
    
    generatedComments.push({
      id: `c-p1-${i + 1}`,
      postId: 'post-1',
      userId: `user-gen-${i + 1}`,
      userName: name,
      userAvatar: avatar,
      content,
      createdAt: new Date(Date.now() - 3600000 * (i * 1.2 + 2)).toISOString(),
      upvotes: Math.floor(Math.random() * 8) + 1
    });
  }

  for (let i = 0; i < 70; i++) {
    const name = names[(i + 15) % names.length];
    const avatar = avatars[(i + 3) % avatars.length];
    const open = p2Open[i % p2Open.length];
    const middle = p2Middle[(i * 3 + 2) % p2Middle.length];
    const ask = p2Ask[(i * 7 + 4) % p2Ask.length];
    const close = p2Close[(i * 11 + 6) % p2Close.length];
    const content = `${open}${name}. ${middle}${ask}${close}`;
    
    generatedComments.push({
      id: `c-p2-${i + 1}`,
      postId: 'post-2',
      userId: `user-gen-${i + 71}`,
      userName: name,
      userAvatar: avatar,
      content,
      createdAt: new Date(Date.now() - 3600000 * (i * 1.5 + 4)).toISOString(),
      upvotes: Math.floor(Math.random() * 12) + 1
    });
  }

  for (let i = 0; i < 70; i++) {
    const name = names[(i + 30) % names.length];
    const avatar = avatars[(i + 7) % avatars.length];
    const open = p3Open[i % p3Open.length];
    const middle = p3Middle[(i * 3 + 3) % p3Middle.length];
    const ask = p3Ask[(i * 7 + 5) % p3Ask.length];
    const close = p3Close[(i * 11 + 7) % p3Close.length];
    const content = `${open}${name}! ${middle}${ask}${close}`;
    
    generatedComments.push({
      id: `c-p3-${i + 1}`,
      postId: 'post-3',
      userId: `user-gen-${i + 141}`,
      userName: name,
      userAvatar: avatar,
      content,
      createdAt: new Date(Date.now() - 3600000 * (i * 2 + 12)).toISOString(),
      upvotes: Math.floor(Math.random() * 15) + 2
    });
  }

  return generatedComments;
};

export const initialComments: Comment[] = generateInitialComments();
