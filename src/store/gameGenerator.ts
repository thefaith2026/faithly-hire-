export interface Lesson {
  title: string;
  content: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

export interface CaseChallenge {
  situation: string;
  choices: { text: string; xp: number; feedback: string }[];
}

export interface GameLevel {
  id: number;
  name: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  lesson: Lesson;
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
  challenge: CaseChallenge;
}

// 15 Comprehensive Tracks targeting everyone!
export const GENERATED_TRACKS: Record<string, { icon: string; tagline: string; primaryColor: string }> = {
  'Product Design': {
    icon: '🎨',
    tagline: 'Fitts’s Law, visual hierarchy, spatial systems, and UI heuristics.',
    primaryColor: '#EC4899'
  },
  'Frontend Engineering': {
    icon: '⚛️',
    tagline: 'Component memoization, browser engines, bundle optimization, and micro-frontends.',
    primaryColor: '#3B82F6'
  },
  'Backend Engineering': {
    icon: '⚙️',
    tagline: 'Distributed databases, message queues, indexing schemas, and cache architectures.',
    primaryColor: '#10B981'
  },
  'AI & Machine Learning': {
    icon: '🧠',
    tagline: 'Neural layer tuning, vector stores, transformer weights, and prompt tokenization.',
    primaryColor: '#8B5CF6'
  },
  'Product Management': {
    icon: '📋',
    tagline: 'Agile sprints, market sizing, ICE prioritizing, and feature lifecycle planning.',
    primaryColor: '#F59E0B'
  },
  'Growth Marketing': {
    icon: '📈',
    tagline: 'Funnel attribution, LTV:CAC metrics, viral coefficients, and programmatic ads.',
    primaryColor: '#EF4444'
  },
  'Enterprise Sales': {
    icon: '💼',
    tagline: 'High-ticket SaaS sales, SPIN questioning, dealing with executive decision makers.',
    primaryColor: '#06B6D4'
  },
  'Customer Success': {
    icon: '🤝',
    tagline: 'Net Promoter Scores (NPS), churn reduction, onboarding pathways, and retention metrics.',
    primaryColor: '#14B8A6'
  },
  'Human Resources': {
    icon: '👥',
    tagline: 'Conflict mitigation, option vesting schedules, payroll cycles, and performance reviews.',
    primaryColor: '#EC4899'
  },
  'Finance & VC': {
    icon: '💰',
    tagline: 'Cap tables, dilution schedules, EBITDA ratios, and runway calculations.',
    primaryColor: '#10B981'
  },
  'DevOps & Cloud': {
    icon: '☁️',
    tagline: 'Kubernetes pods, edge routing, IAM configurations, and CDN caching rules.',
    primaryColor: '#6366F1'
  },
  'Cybersecurity': {
    icon: '🛡️',
    tagline: 'Zero-trust networks, SQL injection prevention, salt hashing, and penetration scopes.',
    primaryColor: '#EF4444'
  },
  'Data Science': {
    icon: '📊',
    tagline: 'Regression models, p-value calculations, feature weights, and statistical bias.',
    primaryColor: '#8B5CF6'
  },
  'Healthcare Tech': {
    icon: '🏥',
    tagline: 'HIPAA guidelines, clinical data interoperability, HL7 messages, and health tech workflows.',
    primaryColor: '#14B8A6'
  },
  'Operations & Logistics': {
    icon: '📦',
    tagline: 'Theory of constraints, bottleneck optimization, supply chains, and inventory lead time.',
    primaryColor: '#F59E0B'
  },
  'Mobile App Development': {
    icon: '📱',
    tagline: 'SwiftUI, Jetpack Compose, state lifecycle, memory leaks, and native platform bridges.',
    primaryColor: '#EC4899'
  },
  'Game Development & Graphics': {
    icon: '🎮',
    tagline: 'Physically based rendering, vertex shaders, collision hulls, and game loop timing.',
    primaryColor: '#EF4444'
  },
  'Hardware & IoT Systems': {
    icon: '🔌',
    tagline: 'Firmware cycles, I2C/SPI buses, analog signals, duty cycles, and real-time kernels.',
    primaryColor: '#F59E0B'
  },
  'SaaS Entrepreneurship': {
    icon: '🚀',
    tagline: 'Product-market fit, bootstrapped marketing, pricing tiers, and retention funnels.',
    primaryColor: '#10B981'
  },
  'Web3 & Blockchain': {
    icon: '🌐',
    tagline: 'Smart contracts, consensus nodes, zero-knowledge proofs, and public-key cryptography.',
    primaryColor: '#06B6D4'
  }
};

// Generates an endless list of distinct, robust levels using procedural templates!
export function generateProceduralLevel(track: string, levelNum: number): GameLevel {
  const difficulties: ('Beginner' | 'Intermediate' | 'Advanced')[] = ['Beginner', 'Intermediate', 'Advanced'];
  const difficulty = levelNum <= 3 ? difficulties[0] : levelNum <= 6 ? difficulties[1] : difficulties[2];

  // Pick content based on deterministic seeds derived from track + levelNum
  const seed = (track.charCodeAt(0) + track.charCodeAt(track.length - 1) + levelNum) % 4;

  let name = '';
  let lesson: Lesson = { title: '', content: '' };
  let flashcards: Flashcard[] = [];
  let quiz: QuizQuestion[] = [];
  let challenge: CaseChallenge = { situation: '', choices: [] };

  switch (track) {
    case 'Product Design':
      if (seed === 0) {
        name = `Fitts's Law in Spatial Systems (Lv. ${levelNum})`;
        lesson = {
          title: 'Target Size & Radial UI Physics',
          content: `Fitts's Law states that the time required to rapidly move to a target area is a function of the ratio between the distance to the target and the width of the target. To make desktop applications feel native and fast, critical click triggers (like saving or closing) should be situated in corner boundaries (infinite size) or given minimum click regions of 44x44 pixels on touch screens.`
        };
        flashcards = [
          { front: 'What does Fitts’s Law measure?', back: 'The relationship between target distance, size, and human movement speeds.' },
          { front: 'What is the recommended touch target size?', back: 'At least 44x44 CSS pixels (or 48x48dp on Android/iOS).' },
          { front: 'Why are screen corners considered "infinite target size"?', back: 'Because a cursor cannot overshoot the boundary, making them extremely easy to click.' }
        ];
        quiz = [
          {
            question: 'According to Fitts\'s Law, which of the following actions decreases target selection time?',
            options: ['Decreasing target size', 'Increasing the physical distance to target', 'Increasing target size and reducing distance', 'Removing active color contrast'],
            correctIdx: 2,
            explanation: 'Making target areas wider and moving them closer to the user\'s pointer dramatically speeds up interaction.'
          }
        ];
        challenge = {
          situation: `A user testing session reveals that your new mobile navigation is missed 24% of the time, resulting in frustrated swipe gestures. How do you resolve this?`,
          choices: [
            { text: 'Increase target bounding padding to 48px and add haptic feedback.', xp: 45, feedback: 'Brilliant! Expanding the active touch target satisfies Fitts\'s Law perfectly without cluttering the layout.' },
            { text: 'Reduce the button scale so they fit nicely into the margins.', xp: 10, feedback: 'Incorrect. Shrinking targets makes them harder to tap and aggravates user frustration.' },
            { text: 'Add an overlay tutorial forcing users to learn where to click.', xp: 15, feedback: 'Poor design pattern. UI should be self-evident, not forced via tutorials.' }
          ]
        };
      } else {
        name = `Visual Rhythm & Scale (Lv. ${levelNum})`;
        lesson = {
          title: 'The Fibonacci Typography Pattern',
          content: `Visual hierarchy organizes content visually so that users understand importance. Standard modular typesetting scales (such as 1.25x or 1.5x) create noticeable contrast between headings and subtexts. Combining this with high color contrast (white text on a neutral-900 background) establishes premium editorial elegance.`
        };
        flashcards = [
          { front: 'What is a modular typography scale?', back: 'A set of proportional font sizes calculated using a mathematical ratio to maintain visual rhythm.' },
          { front: 'What is the primary role of whitespace in UX?', back: 'To reduce cognitive load and organize elements without physical dividers.' }
        ];
        quiz = [
          {
            question: 'What happens when all headings and paragraph texts are set to similar line-heights and sizes?',
            options: ['The design gains elegance', 'The interface lacks visual hierarchy and increases reading friction', 'Users read 40% faster', 'The page loads 200ms faster'],
            correctIdx: 1,
            explanation: 'Noticeable size differences are required for the human eye to parse structures instantly.'
          }
        ];
        challenge = {
          situation: `A product team claims the landing page feels "sterile and crowded." There are 8 different divider lines cutting up the content. What is your redesign proposal?`,
          choices: [
            { text: 'Remove the physical border dividers and replace them with generous, proportional whitespace padding.', xp: 50, feedback: 'Masterful! Negative space serves as a far cleaner divider, creating a spacious and modern aesthetic.' },
            { text: 'Thicken the border dividers to 3px and color them bright orange.', xp: 5, feedback: 'No, this adds even more visual noise and cheapens the workspace.' },
            { text: 'Convert all cards into a single block to save screen space.', xp: 15, feedback: 'Consolidating everything increases cognitive load and ruins clarity.' }
          ]
        };
      }
      break;

    case 'Frontend Engineering':
      if (seed === 0) {
        name = `Optimizing Component Re-renders (Lv. ${levelNum})`;
        lesson = {
          title: 'State Colocation & Memoization Heuristics',
          content: `React triggers re-renders recursively down a tree whenever state changes. If a top-level parent houses high-frequency state (like scroll offsets or search inputs), every child re-evaluates. You can optimize performance by collocating state in subtrees or wrapping heavy components with React.memo() with customized property comparators.`
        };
        flashcards = [
          { front: 'What does React.memo do?', back: 'Performs a shallow prop comparison to skip rendering if inputs have not modified.' },
          { front: 'What is state colocation?', back: 'Moving state as close to where it is used as possible to limit re-render scope.' },
          { front: 'What are the dangers of inline object definitions in dependencies?', back: 'They recreate on every render, invalidating shallow equality checks.' }
        ];
        quiz = [
          {
            question: 'Which Hook should you use to preserve functional reference identity across renders?',
            options: ['useEffect', 'useMemo', 'useCallback', 'useContext'],
            correctIdx: 2,
            explanation: 'useCallback returns a memoized version of the callback that only modifies if dependencies change.'
          }
        ];
        challenge = {
          situation: `Your dashboard search field is extremely laggy on low-end phones because typing re-renders an interactive chart with 1,000 data nodes. What do you do?`,
          choices: [
            { text: 'Debounce the input search state and memoize the data chart component.', xp: 45, feedback: 'Excellent! Delaying state updates and skipping chart re-evaluation preserves CPU frames.' },
            { text: 'Completely remove the search option to keep it simple.', xp: 5, feedback: 'Unacceptable compromise for active users.' },
            { text: 'Rewrite the whole application in vanilla JS inside a script tag.', xp: 15, feedback: 'Overkill that ruins codebase maintainability.' }
          ]
        };
      } else {
        name = `Advanced Bundle Auditing (Lv. ${levelNum})`;
        lesson = {
          title: 'Code Splitting and dynamic import()',
          content: `Large JavaScript bundles increase Time-to-Interactive (TTI) because the browser thread blocks during script execution. Code splitting divides monolithic scripts into small chunks. In React, you use React.lazy() alongside Suspense to download chunks only when the route or drawer is loaded.`
        };
        flashcards = [
          { front: 'What is dynamic import()?', back: 'An ES module expression that loads code files asynchronously on-demand.' },
          { front: 'What does TTI stand for?', back: 'Time To Interactive - the duration before a page becomes fully responsive to clicks.' }
        ];
        quiz = [
          {
            question: 'Which tool allows you to visualize bundle footprints and target bloated libraries?',
            options: ['PostCSS', 'Vite Bundle Visualizer / Webpack Analyzer', 'Jest', 'Docker Hub'],
            correctIdx: 1,
            explanation: 'Visualizers highlight exactly which packages occupy the most kilobytes in your final production build.'
          }
        ];
        challenge = {
          situation: `Your landing page takes 6.2 seconds to load because it bundles a massive PDF chart exporter that users only click once in a while. What is your optimization plan?`,
          choices: [
            { text: 'Implement dynamic import() so the PDF exporter loads only on button click.', xp: 50, feedback: 'Brilliant! Moving the heavy exporter to an async bundle saves massive load-time bandwidth.' },
            { text: 'Incorporate the code directly as an inline string inside the HTML file.', xp: 10, feedback: 'This increases HTML file size and blocks initial parses.' },
            { text: 'Compress your images slightly more to compensate.', xp: 20, feedback: 'This doesn\'t address the underlying root cause of blocking JS.' }
          ]
        };
      }
      break;

    case 'Backend Engineering':
      if (seed === 0) {
        name = `Database Query Optimization (Lv. ${levelNum})`;
        lesson = {
          title: 'Index Types & Query Cost Execution',
          content: `When a relational database queries a column without an index, it performs a full table scan (O(N) operations). Creating a B-Tree index speeds up query lookups to O(log N) operations. However, write speeds (INSERT/UPDATE) will decelerate slightly because the system must keep the tree nodes balanced on every change.`
        };
        flashcards = [
          { front: 'What is a full table scan?', back: 'A slow lookup where the database scans every single row in order to locate matches.' },
          { front: 'What is the standard index type?', back: 'B-Tree (Balanced Tree) index, great for range and exact matches.' },
          { front: 'Why do indexes slow down writes?', back: 'The DB engine must re-balance the tree structure on every write.' }
        ];
        quiz = [
          {
            question: 'Which SQL command displays the detailed execution plan of a slow-running query?',
            options: ['EXECUTE PLAN', 'SHOW QUERY', 'EXPLAIN ANALYZE', 'DEBUG SELECT'],
            correctIdx: 2,
            explanation: 'EXPLAIN ANALYZE shows the database optimizer\'s cost calculation and the exact execution time.'
          }
        ];
        challenge = {
          situation: `A vital user-history query takes 1.4 seconds because the "user_id" column on the "transactions" table lacks an index. The table has 4 million rows. How do you respond?`,
          choices: [
            { text: 'Run a migration to add a B-Tree index on "user_id" immediately.', xp: 45, feedback: 'Correct! This immediately cuts query times from seconds to single-digit milliseconds.' },
            { text: 'Truncate half the database table to make searches faster.', xp: 5, feedback: 'Terrifying proposal. Never delete user financial histories to fix speed issues.' },
            { text: 'Tell developers to write smaller raw SQL strings.', xp: 10, feedback: 'The length of the SQL string has no effect on database execution costs.' }
          ]
        };
      } else {
        name = `Message Queues & Eventual Consistency (Lv. ${levelNum})`;
        lesson = {
          title: 'Decoupling Systems with BullMQ & Redis',
          content: `In high-throughput microservices, synchronous HTTP API calls between systems can block threads and cause chain failures. Decoupling systems with a message queue (like RabbitMQ, Kafka, or BullMQ) lets systems communicate asynchronously. The producer registers a task in the queue, and background workers process it when ready.`
        };
        flashcards = [
          { front: 'What is eventual consistency?', back: 'A model where systems synchronize and become consistent over time, rather than instantly.' },
          { front: 'What is a message broker?', back: 'An intermediary software that routes and buffers asynchronous event payloads.' }
        ];
        quiz = [
          {
            question: 'What happens when a downstream service goes offline in a decoupled message-queue architecture?',
            options: ['The upstream server crashes immediately', 'Tasks are securely buffered in the queue and processed when the service recovers', 'The database table corrupts', 'All incoming user traffic is blocked'],
            correctIdx: 1,
            explanation: 'Message queues decouple service availability, protecting your main application during downstream outages.'
          }
        ];
        challenge = {
          situation: `Your order processing system is losing transactions whenever the payment gateway times out during peak black-friday sales. How do you resolve this?`,
          choices: [
            { text: 'Introduce a queue with automatic exponential backoff retries for failed payments.', xp: 50, feedback: 'Superb! Buffering orders and retrying payments gracefully prevents missing transactions.' },
            { text: 'Ask buyers to click "Pay" repeatedly until it works.', xp: 5, feedback: 'This increases server load and results in double-charges.' },
            { text: 'Increase the maximum timeout on your server to 5 minutes.', xp: 15, feedback: 'This holds client connections open, exhausting database pool resources.' }
          ]
        };
      }
      break;

    case 'AI & Machine Learning':
      name = `Hyperparameter Tuning (Lv. ${levelNum})`;
      lesson = {
        title: 'Learning Rates & Embedding Weights',
        content: `Training neural architectures depends on the Learning Rate. Set it too high, and the optimizer overshoots the global minimum; set it too low, and training takes forever or gets stuck in a local minimum. Incorporating embedding weights in vector indexes speeds up context matching for RAG-based search.`
      };
      flashcards = [
        { front: 'What is RAG in AI?', back: 'Retrieval-Augmented Generation - injecting relevant custom context into model prompts.' },
        { front: 'What does a vector store do?', back: 'Stores text strings as multi-dimensional mathematical coordinates representing semantic concepts.' }
      ];
      quiz = [
        {
          question: 'What is the role of temperature in generative model parameters?',
          options: ['Controls processor temperature', 'Regulates randomness/creativity of outputs', 'Speeds up matrix math operations', 'Limits input string sizes'],
          correctIdx: 1,
          explanation: 'Higher temperatures produce highly creative but less predictable outputs, while lower temperatures are highly deterministic.'
        }
      ];
      challenge = {
        situation: `Your company chatbot is fabricating fake pricing details for clients (hallucination). What is your primary fix?`,
        choices: [
          { text: 'Lower the model temperature parameters and implement strict RAG system prompt rules.', xp: 45, feedback: 'Perfect! Decreasing temperature and feeding exact, verified prices via RAG stops fabrication.' },
          { text: 'Fine-tune the entire LLM from scratch on your 10-page price sheet.', xp: 15, feedback: 'Massive expense that is completely unnecessary for simple price matching.' },
          { text: 'Add a disclaimer stating the chatbot is constantly lying.', xp: 10, feedback: 'Poor branding approach; users will stop interacting with the tool.' }
        ]
      };
      break;

    case 'Product Management':
      name = `ICE Prioritization Framework (Lv. ${levelNum})`;
      lesson = {
        title: 'Impact, Confidence, and Ease Score Metrics',
        content: `The ICE prioritizing method assists product managers in determining feature order. You score features from 1 to 10 on Impact, Confidence, and Ease. Multiply these three metrics (or average them) to find the feature priority score. This removes emotional bias from engineering roadmaps.`
      };
      flashcards = [
        { front: 'What does the ICE acronym represent?', back: 'Impact, Confidence, and Ease.' },
        { front: 'What is product velocity?', back: 'The speed at which a product team ships valuable features to users.' }
      ];
      quiz = [
        {
          question: 'If a proposed AI tool has Impact=9, Confidence=8, and Ease=3, what is its ICE multiplication score?',
          options: ['20', '216', '72', '124'],
          correctIdx: 1,
          explanation: '9 x 8 x 3 = 216 priority rating.'
        }
      ];
      challenge = {
        situation: `The marketing head demands a flashy feature, but the engineering lead wants to refactor the database. There is emotional friction. How do you prioritize?`,
        choices: [
          { text: 'Host a structured session to score both initiatives on the ICE index using raw customer metrics.', xp: 50, feedback: 'Masterful! Standardizing features on a clear mathematical scorecard resolves internal politics.' },
          { text: 'Implement the marketing feature first because they talk louder.', xp: 10, feedback: 'This leads to technical debt and structural system failures down the road.' },
          { text: 'Let the CEO make the final decision based on their gut feeling.', xp: 15, feedback: 'Bypassing product frameworks can lead to wasted engineering quarters.' }
        ]
      };
      break;

    case 'Growth Marketing':
      name = `LTV and Funnel Cohort Metrics (Lv. ${levelNum})`;
      lesson = {
        title: 'Viral Coefficients and Retention Loops',
        content: `The viral coefficient (K-factor) measures how many new users are attracted by a single current user. If K > 1, the product grows exponentially on its own. Growth marketers must track cohort curves to ensure retention flattens out, proving true product-market fit.`
      };
      flashcards = [
        { front: 'What is K-factor?', back: 'Viral coefficient. The number of active invites sent x the signup conversion rate.' },
        { front: 'What is cohort analysis?', back: 'Splitting users by sign-up dates to track how their behavior shifts over time.' }
      ];
      quiz = [
        {
          question: 'If K-factor is exactly 1.2, user growth will:',
          options: ['Decline steadily', 'Remain flat', 'Grow exponentially', 'Load 20% slower'],
          correctIdx: 2,
          explanation: 'A K-factor greater than 1.0 triggers an exponential viral loop.'
        }
      ];
      challenge = {
        situation: `A SaaS cohort chart shows that 92% of users drop off within the first 3 days. What is your reaction?`,
        choices: [
          { text: 'Audit and streamline the activation/onboarding step to guide users to the core "Aha!" moment faster.', xp: 50, feedback: 'Yes! Improving early activation halts dropoffs and restores cohort retention.' },
          { text: 'Spend $50,000 on ads to replace the lost users.', xp: 10, feedback: 'Pouring money into a leaky funnel is highly wasteful.' },
          { text: 'Increase subscription prices to cover the lost traffic.', xp: 5, feedback: 'This will only drive churn higher.' }
        ]
      };
      break;

    case 'Enterprise Sales':
      name = `Strategic Objection Handling (Lv. ${levelNum})`;
      lesson = {
        title: 'The SPIN Selling Methodology',
        content: `SPIN stands for Situation, Problem, Implication, and Need-payoff questions. High-ticket sales representatives avoid talking about features early. Instead, they ask implication questions to expand the prospect's pain point and guide them to calculate the cost of inaction themselves.`
      };
      flashcards = [
        { front: 'What does SPIN stand for?', back: 'Situation, Problem, Implication, and Need-payoff.' },
        { front: 'What is a discovery call?', back: 'The initial interview with a prospect to map their operational setup and confirm budget fit.' }
      ];
      quiz = [
        {
          question: 'Which SPIN question focuses on demonstrating the financial cost of leaving a problem unresolved?',
          options: ['Situation question', 'Problem question', 'Implication question', 'Need-payoff question'],
          correctIdx: 2,
          explanation: 'Implication questions tie problems directly to bottom-line financial impact.'
        }
      ];
      challenge = {
        situation: `The CTO of a prospect company states: "Your tool is excellent, but we do not have the budget for a $50k contract." How do you handle this objection?`,
        choices: [
          { text: 'Ask about the cost of their current manual data errors, demonstrating that inaction is costing them $200k/yr.', xp: 45, feedback: 'Splendid! Framing the objection around the cost of inaction re-establishes positive ROI.' },
          { text: 'Immediately offer a 50% discount to close the deal.', xp: 15, feedback: 'This cheapens the perceived value of your enterprise platform.' },
          { text: 'Thank them and end the call.', xp: 5, feedback: 'Unnecessarily giving up on a qualified enterprise deal.' }
        ]
      };
      break;

    case 'Customer Success':
      name = `SaaS Churn and Activation Paths (Lv. ${levelNum})`;
      lesson = {
        title: 'Expanding Revenue via Health Scores',
        content: `Customer Success managers analyze account usage logs to calculate a Customer Health Score. If an account's license usage drops 40%, they are high-risk. Proactive CS teams flag these early to prevent contract cancellations and identify expansion pathways.`
      };
      flashcards = [
        { front: 'What is expansion revenue?', back: 'Additional revenue generated from existing clients through upgrades or seat expansion.' },
        { front: 'What is Net Promoter Score (NPS)?', back: 'A metric measuring client loyalty, from -100 to 100.' }
      ];
      quiz = [
        {
          question: 'How is Net Churn calculated?',
          options: ['Total marketing CAC minus sales commission', '([Churn Revenue - Expansion Revenue] / Starting Revenue) * 100', 'Total active page clicks', 'Average customer ticket resolution speed'],
          correctIdx: 1,
          explanation: 'Net Churn factors in customer upgrades, meaning you can achieve negative net churn (growth from existing base).'
        }
      ];
      challenge = {
        situation: `A high-paying enterprise client has submitted 5 customer service tickets in 10 days regarding dashboard load errors. What is your move?`,
        choices: [
          { text: 'Coordinate with engineering to prioritize their fix, then host a call with their lead to outline the corrective steps.', xp: 50, feedback: 'Wonderful! Fast communication and operational transparency prevent churn on critical accounts.' },
          { text: 'Send them a generic $10 Amazon gift card as an apology.', xp: 10, feedback: 'Unprofessional; it fails to address their underlying business problem.' },
          { text: 'Ignore them; the issues will likely be patched during the next release cycle anyway.', xp: 5, feedback: 'Failing to respond to critical accounts triggers immediate churn.' }
        ]
      };
      break;

    case 'Human Resources':
      name = `Stock Vesting Mechanics (Lv. ${levelNum})`;
      lesson = {
        title: 'Vesting Cliff Schedules and Option Pools',
        content: `Standard employee stock option packages operate on a 4-year vesting schedule with a 1-year cliff. The cliff means if an employee departs or is terminated prior to their 12th month of employment, they receive 0% of their equity options. After the cliff, options vest proportionally each month.`
      };
      flashcards = [
        { front: 'What is a 1-year cliff?', back: 'The introductory 12-month period where no equity vests; leaving before this yields zero stock.' },
        { front: 'What does "vesting" mean?', back: 'The process of earning outright ownership of stock options over time.' }
      ];
      quiz = [
        {
          question: 'If an employee has a 4-year schedule with a 1-year cliff and leaves after 9 months, how much equity do they vest?',
          options: ['25%', '18.75%', '0%', '100%'],
          correctIdx: 2,
          explanation: 'Leaving before the 12-month cliff results in zero vested options.'
        }
      ];
      challenge = {
        situation: `An employee hired 10 months ago is failing to meet basic performance standards despite structured warnings. They are approaching their 1-year cliff. What is your guidance?`,
        choices: [
          { text: 'Terminate them now to protect the company equity pool before option vesting begins.', xp: 45, feedback: 'Correct. Terminating underperforming assets prior to cliff milestones is a standard fiduciary protection.' },
          { text: 'Let them slide past the cliff, then fire them in month 14.', xp: 10, feedback: 'Vesting starts after the cliff, resulting in equity dilution for a poor performer.' },
          { text: 'Promote them to motivate better behavior.', xp: 5, feedback: 'Rewarding poor behavior damages team morale and company culture.' }
        ]
      };
      break;

    case 'Finance & VC':
      name = `Corporate Capitalization & Dilution (Lv. ${levelNum})`;
      lesson = {
        title: 'Cap Tables & EBITDA Calculations',
        content: `Capitalization Tables (Cap Tables) outline equity ownership percentages, share counts, and values in a company. When raising venture rounds, dilution reduces founders' percentages. Founders must model dilution schedules to maintain control across Series rounds.`
      };
      flashcards = [
        { front: 'What is EBITDA?', back: 'Earnings Before Interest, Taxes, Depreciation, and Amortization. Measures raw profitability.' },
        { front: 'What is post-money valuation?', back: 'Pre-money valuation plus the fresh capital injected in the round.' }
      ];
      quiz = [
        {
          question: 'If a startup has a pre-money valuation of $12M and raises a $3M venture round, what is the post-money valuation?',
          options: ['$9M', '$15M', '$36M', '$12M'],
          correctIdx: 1,
          explanation: '$12M pre-money + $3M raised = $15M post-money valuation.'
        }
      ];
      challenge = {
        situation: `Your cash burn rate is $150k/month, and you have $600k in cash reserves left. You are negotiating a funding round but terms are tough. What do you do?`,
        choices: [
          { text: 'Cut non-essential SaaS tools and trim costs to extend runway to 6 months, giving you leverage in funding talks.', xp: 50, feedback: 'Excellent! Extending runway improves your bargaining position during VC negotiations.' },
          { text: 'Accept the very first dilutive term sheet offered in panic.', xp: 15, feedback: 'Accepting bad terms in a panic can lead to founders losing control of the company.' },
          { text: 'Double salaries for key engineers to raise morale.', xp: 5, feedback: 'This accelerates bankruptcy, burning through your remaining capital faster.' }
        ]
      };
      break;

    case 'DevOps & Cloud':
      name = `Kubernetes Pod Orchestration (Lv. ${levelNum})`;
      lesson = {
        title: 'Auto-scaling and Container Cluster Limits',
        content: `DevOps engineers configure Horizontal Pod Autoscalers (HPA) to replicate application containers based on metric thresholds (e.g., CPU load > 80%). Defining strict resource limits prevents memory leaks in single pods from exhausting node hardware.`
      };
      flashcards = [
        { front: 'What is an HPA?', back: 'Horizontal Pod Autoscaler. Automatically scales pod counts based on active resource usage.' },
        { front: 'What is a container memory limit?', back: 'The maximum RAM a container can utilize before the system kills it (OOMKilled).' }
      ];
      quiz = [
        {
          question: 'What does the abbreviation "OOM" stand for in container termination errors?',
          options: ['Out Of Memory', 'Operation Order Missing', 'Overloaded Oscillation Module', 'Object Outline Management'],
          correctIdx: 0,
          explanation: 'OOMKilled represents the kernel terminating a process because it exceeded its RAM quota.'
        }
      ];
      challenge = {
        situation: `An unexpected marketing surge causes your main web server pod to exhaust CPU, making the entire website unresponsive for 8 minutes. What is your fix?`,
        choices: [
          { text: 'Enable Horizontal Pod Autoscaling and define a CDN caching layer for static landing pages.', xp: 50, feedback: 'Splendid! Offloading static pages to a CDN and auto-scaling pods handles traffic surges seamlessly.' },
          { text: 'Add RAM manually on the physical server tonight.', xp: 15, feedback: 'Manual scaling is too slow and doesn\'t protect against real-time traffic spikes.' },
          { text: 'Ask users to wait patiently on a waiting page.', xp: 10, feedback: 'This results in high drop-off rates and frustrates users.' }
        ]
      };
      break;

    case 'Cybersecurity':
      name = `Preventing Injections & XSS (Lv. ${levelNum})`;
      lesson = {
        title: 'Input Sanitization & Salt Hashing Schemes',
        content: `Web applications must sanitize and parameterize all input fields to block SQL Injections. Cryptographic salt hashes (such as bcrypt) append unique randomized sequences to each password prior to hashing, stopping reverse-lookup attacks using lookup tables.`
      };
      flashcards = [
        { front: 'What is a salt in cryptography?', back: 'A unique random string appended to a password before hashing to prevent rainbow table attacks.' },
        { front: 'What does XSS stand for?', back: 'Cross-Site Scripting. Injecting malicious scripts into a trusted website.' }
      ];
      quiz = [
        {
          question: 'How do you reliably prevent SQL injection attacks in database queries?',
          options: ['Use string concatenation for inputs', 'Convert all inputs to uppercase', 'Use parameterized queries / prepared statements', 'Truncate user input sizes'],
          correctIdx: 2,
          explanation: 'Prepared statements separate SQL instructions from raw user input, making injection attacks impossible.'
        }
      ];
      challenge = {
        situation: `A user inputs a script tag into your feedback input, triggering alert boxes for other users who load the comments. What is your remediation?`,
        choices: [
          { text: 'Sanitize all comment inputs to escape HTML characters before rendering them in the DOM.', xp: 45, feedback: 'Excellent! Escaping HTML characters prevents the browser from executing inputs as scripts.' },
          { text: 'Ban the user\'s IP address and do nothing to the codebase.', xp: 15, feedback: 'This doesn\'t patch the security flaw; other hackers can exploit it.' },
          { text: 'Disable comments entirely.', xp: 10, feedback: 'Disabling a key feature is a poor compromise that hurts user engagement.' }
        ]
      };
      break;

    case 'Data Science':
      name = `Evaluating Regression Quality (Lv. ${levelNum})`;
      lesson = {
        title: 'Bias-Variance Dilemmas & R-squared Metrics',
        content: `R-squared measures the percentage of variance explained by a statistical model. Overfitting occurs when a model fits training data perfectly (low bias) but fails on unseen verification datasets (high variance). Data scientists resolve this through regularization.`
      };
      flashcards = [
        { front: 'What is overfitting?', back: 'When a model fits training data too closely, capturing noise and failing to generalize to new inputs.' },
        { front: 'What does R-squared measure?', back: 'The proportion of variance in the dependent variable that is predictable from the independent variables.' }
      ];
      quiz = [
        {
          question: 'What does a high variance indicate in model validation tests?',
          options: ['The model generalizes extremely well', 'The model is overfitted and capturing training noise', 'The training dataset has 0 rows', 'The model is too simple'],
          correctIdx: 1,
          explanation: 'High variance indicates the model is highly sensitive to the training dataset and fails on validation sets.'
        }
      ];
      challenge = {
        situation: `Your sales forecasting algorithm has a 99% accuracy on training histories, but when deployed, its prediction error is over 45%. What is your diagnostic?`,
        choices: [
          { text: 'The model is overfitted. Implement L2 regularization (Ridge) and gather validation data.', xp: 50, feedback: 'Brilliant! Regularization simplifies model weights, resolving overfitting and boosting generalization.' },
          { text: 'Retrain the model on the exact same dataset 50 more times.', xp: 5, feedback: 'This will only make the model more overfit.' },
          { text: 'Convert all variables to absolute floats.', xp: 15, feedback: 'This doesn\'t solve the underlying variance issue.' }
        ]
      };
      break;

    case 'Healthcare Tech':
      name = `HIPAA and Patient Data Compliance (Lv. ${levelNum})`;
      lesson = {
        title: 'PHI Security Rules and HL7 Encapsulation',
        content: `Healthcare applications handling Protected Health Information (PHI) must follow strict HIPAA security rules. Database records must be encrypted at rest and in transit, and access logs must be audited to track who views patient charts.`
      };
      flashcards = [
        { front: 'What does PHI stand for?', back: 'Protected Health Information. Any identifying patient health record.' },
        { front: 'What is HL7?', back: 'Health Level Seven. A standard protocol for exchanging clinical data between healthcare systems.' }
      ];
      quiz = [
        {
          question: 'Under HIPAA guidelines, which of the following is considered PHI?',
          options: ['Aggregate average height of a city', 'Patient name linked with an appointment date', 'Generic medical equipment price lists', 'Total clinic floor square-footage'],
          correctIdx: 1,
          explanation: 'Any clinical detail linked to identifying indicators (like names or birthdates) is classified as PHI.'
        }
      ];
      challenge = {
        situation: `A clinic manager requests that you email them a patient's lab results spreadsheet as a standard attachment over standard email. What is your response?`,
        choices: [
          { text: 'Politely refuse. Upload the file to a secure, encrypted patient portal and email them a secure login link instead.', xp: 45, feedback: 'Wonderful! Protecting PHI during transit is a primary HIPAA requirement; email attachments are unencrypted and non-compliant.' },
          { text: 'Send the spreadsheet over email immediately to keep the client happy.', xp: 10, feedback: 'This is a serious HIPAA breach that can result in massive corporate fines.' },
          { text: 'Send the file via a standard WhatsApp message.', xp: 5, feedback: 'WhatsApp is an unapproved, non-compliant channel for official medical records.' }
        ]
      };
      break;

    case 'Operations & Logistics':
      name = `Theory of Constraints (Lv. ${levelNum})`;
      lesson = {
        title: 'Bottleneck Management & Kanban Mechanics',
        content: `The Theory of Constraints identifies the weakest link (bottleneck) in any supply or production chain and focuses all optimization efforts there. In software, managing Work in Progress (WIP) limits in Kanban boards prevents developers from burning out.`
      };
      flashcards = [
        { front: 'What is a bottleneck?', back: 'The resource or process stage that has the lowest capacity, limiting overall throughput.' },
        { front: 'What is WIP limit?', back: 'Work In Progress limit. The maximum allowed active tasks in a Kanban column to prevent congestion.' }
      ];
      quiz = [
        {
          question: 'According to the Theory of Constraints, optimizing a non-bottleneck process stage will:',
          options: ['Increase total system throughput', 'Produce excess inventory and waste without boosting overall throughput', 'Halve operational costs', 'Make the bottleneck worse'],
          correctIdx: 1,
          explanation: 'Optimizing stages that aren\'t bottlenecks is wasteful because output is still limited by the primary bottleneck.'
        }
      ];
      challenge = {
        situation: `Your shipping department is packaging 400 orders/hr, but your warehouse can only pick 150 orders/hr. Orders are stacking up on the floor. How do you respond?`,
        choices: [
          { text: 'Shift resources from the shipping department to the picking warehouse to balance capacity.', xp: 45, feedback: 'Correct! Reallocating resources to the bottleneck increases overall system throughput.' },
          { text: 'Buy faster shipping trucks to speed up deliveries.', xp: 10, feedback: 'This is useless because the warehouse picker capacity remains the bottleneck.' },
          { text: 'Hire more executives to audit the picking warehouse.', xp: 15, feedback: 'This increases overhead without solving the physical labor bottleneck.' }
        ]
      };
      break;

    default:
      name = `Procedural Milestone (Lv. ${levelNum})`;
      lesson = {
        title: 'Concept Development Patterns',
        content: 'Understanding standard career frameworks helps you stand out in competitive job markets.'
      };
      flashcards = [
        { front: 'What is continuous improvement?', back: 'The ongoing effort to refine products, services, or skills over time.' }
      ];
      quiz = [
        {
          question: 'A systematic approach to learning:',
          options: ['Accelerates retention', 'Slows down progress', 'Should be avoided', 'Increases confusion'],
          correctIdx: 0,
          explanation: 'Structured, repeated learning cycles reinforce mental pathways and boost recall.'
        }
      ];
      challenge = {
        situation: 'A client demands a last-minute change that will delay a release. What is your move?',
        choices: [
          { text: 'Explain the schedule impact and negotiate a phase-2 rollout.', xp: 40, feedback: 'Excellent. Honest communication protects both scope and relationship.' },
          { text: 'Accept the change and make the team work through the weekend.', xp: 15, feedback: 'This burns out your team, increasing the risk of bugs.' }
        ]
      };
  }

  return {
    id: levelNum,
    name,
    difficulty,
    lesson,
    flashcards,
    quiz,
    challenge
  };
}
