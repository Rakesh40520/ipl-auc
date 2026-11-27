import { Subject, PricingTier, Testimonial, Eli5Sample, CheatSheet } from '../types';

export const TOPPER_PROFILE = {
  name: "Rahul N",
  title: "Department Topper • CGPA 9.94 / 10.0",
  tagline: "Explaining complex engineering & computer science concepts in simple, intuitive first-principles.",
  degree: "B.Tech in Computer Science & Engineering (Final Year)",
  university: "National Institute of Technology",
  stats: {
    cgpa: "9.94",
    hoursMentored: "480+",
    studentsHelped: "310+",
    rating: "4.99",
    totalReviews: "142",
    passRate: "99.2%",
  },
  accolades: [
    "Dean's List of Academic Excellence (Semesters 1 through 7)",
    "Perfect 10.0 SGPA in DSA, Operating Systems, Networks, and DBMS",
    "ICPC Regionalist (Rank 38) & Candidate Master on Codeforces",
    "National Mathematics Olympiad State Gold Medalist",
    "Head Teaching Assistant for Undergraduate Algorithms Lab"
  ],
  bio: "Hey! I'm Rahul. During exams, almost everyone struggles with thick textbooks and confusing professor slides that make simple concepts look like rocket science. Over the past 3 years, I've tutored hundreds of juniors and batchmates by stripping away unnecessary jargon and using intuitive mental models, visual diagrams, and real-life analogies. When you understand the 'why' behind an algorithm or theorem, solving exam questions and clearing interviews becomes second nature."
};

export const SUBJECTS: Subject[] = [
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    category: 'cs',
    icon: 'Binary',
    badge: 'Most Requested',
    difficulty: 'Advanced',
    description: 'Master Dynamic Programming, Tree Traversals, Graph Algorithms (Dijkstra, Bellman-Ford), and Backtracking without panic.',
    keyConcepts: [
      'Dynamic Programming: Memoization vs Tabulation',
      'Graphs: BFS/DFS, Shortest Paths, Topological Sort',
      'Trees: BST, AVL rotations, Segment Trees & Fenwick',
      'Recursion & Backtracking (N-Queens, Subsets)',
      'Time & Space Complexity Proofs'
    ],
    recommendedDuration: '45 - 75 Mins',
    basePrice: 399,
    sessionsCompleted: 148
  },
  {
    id: 'os',
    name: 'Operating Systems',
    category: 'cs',
    icon: 'Cpu',
    badge: 'Exam Favorite',
    difficulty: 'Intermediate',
    description: 'Demystify Virtual Memory, CPU Scheduling, Process Synchronization, Semaphores, and Deadlock prevention.',
    keyConcepts: [
      'Virtual Memory & Page Replacement (FIFO, LRU, Optimal)',
      'Process Synchronization (Semaphores, Mutex, Monitors)',
      'Deadlocks & Banker’s Safety Algorithm',
      'CPU Scheduling Algorithms & Gantt Charts',
      'Disk Scheduling (LOOK, SCAN, C-SCAN)'
    ],
    recommendedDuration: '45 Mins',
    basePrice: 399,
    sessionsCompleted: 94
  },
  {
    id: 'cn',
    name: 'Computer Networks',
    category: 'cs',
    icon: 'Network',
    badge: 'High Scoring',
    difficulty: 'Intermediate',
    description: 'Crack Subnetting calculations, TCP/IP flow control, 3-way handshakes, routing protocols, and socket programming.',
    keyConcepts: [
      'Subnetting & CIDR Calculation (FLSM vs VLSM)',
      'TCP 3-Way Handshake & Connection Teardown',
      'Flow Control (Stop-and-Wait, Go-Back-N, Selective Repeat)',
      'Congestion Control (TCP Tahoe, Reno, AIMD)',
      'Routing Protocols (Dijkstra Link-State vs Bellman-Ford Distance Vector)'
    ],
    recommendedDuration: '45 Mins',
    basePrice: 349,
    sessionsCompleted: 78
  },
  {
    id: 'dbms',
    name: 'DBMS & Relational Theory',
    category: 'cs',
    icon: 'Database',
    badge: 'Placement Core',
    difficulty: 'Intermediate',
    description: 'Conquer Normalization forms (1NF through BCNF), Transaction ACID guarantees, Indexing, and tricky SQL joins.',
    keyConcepts: [
      'Normalization (1NF, 2NF, 3NF, BCNF Step-by-Step)',
      'Functional Dependencies & Minimal Cover',
      'Transactions & Concurrency (2PL, Serializability)',
      'B-Trees and B+ Trees Indexing Mechanics',
      'Complex SQL Queries (Window Functions, Correlated Subqueries)'
    ],
    recommendedDuration: '45 Mins',
    basePrice: 349,
    sessionsCompleted: 62
  },
  {
    id: 'math',
    name: 'Discrete Math & Engineering Math',
    category: 'math',
    icon: 'Sigma',
    badge: 'Toughest Pass Rate',
    difficulty: 'Hardcore',
    description: 'Finally understand Recurrence Relations, Propositional Logic, Combinatorics, Graph Theory, and Linear Algebra.',
    keyConcepts: [
      'Master Theorem & Recurrence Relations Solving',
      'Combinatorics (Pigeonhole Principle, Inclusion-Exclusion)',
      'Propositional & Predicate Logic Proofs',
      'Linear Algebra: Eigenvalues, Eigenvectors, Diagonalization',
      'Probability Distributions & Bayes Theorem'
    ],
    recommendedDuration: '45 - 75 Mins',
    basePrice: 399,
    sessionsCompleted: 56
  },
  {
    id: 'sysdesign',
    name: 'System Design & Web Tech',
    category: 'placement',
    icon: 'Server',
    badge: 'Interview Booster',
    difficulty: 'Advanced',
    description: 'Learn how modern scale systems work: Load Balancers, Redis Caching, Sharding, Message Queues, and WebSockets.',
    keyConcepts: [
      'Horizontal vs Vertical Scaling & Load Balancing',
      'Caching Patterns (Write-Through, Write-Back, Cache-Aside)',
      'CAP Theorem & Distributed Databases',
      'Message Queues (Kafka vs RabbitMQ in Practice)',
      'Designing Real-Time Chat or URL Shorteners'
    ],
    recommendedDuration: '60 - 75 Mins',
    basePrice: 499,
    sessionsCompleted: 44
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'doubt',
    name: 'Quick Doubt Buster',
    tagline: 'Fix that one stubborn concept or homework question',
    durationMinutes: 20,
    priceInr: 199,
    originalPriceInr: 349,
    features: [
      '1-on-1 private Google Meet session',
      'Focus on 1 specific topic, theorem, or bug',
      'Instant screen share & digital whiteboard',
      'Session summary voice note after call'
    ],
    bestFor: 'Night before submission or quick clarity check'
  },
  {
    id: 'deepdive',
    name: 'Concept Master',
    tagline: 'End-to-end breakdown of any core chapter from scratch',
    durationMinutes: 45,
    priceInr: 399,
    originalPriceInr: 699,
    popular: true,
    features: [
      '1-on-1 dedicated deep-dive session',
      'Intuitive first-principles mental models & analogies',
      'Step-by-step numerical/coding problem walk-through',
      'Rahul’s personal handwritten PDF notes included',
      'Post-session doubt follow-up on WhatsApp (24h)'
    ],
    bestFor: 'Mastering an entire chapter before midterms'
  },
  {
    id: 'blitz',
    name: 'Exam & Placement Blitz',
    tagline: 'Intensive battle-testing for semester exams or interviews',
    durationMinutes: 75,
    priceInr: 699,
    originalPriceInr: 1199,
    features: [
      '75 minutes comprehensive masterclass',
      'High-yield past year university questions solved live',
      'Secret trap questions & examiner marking insights',
      'Full curated formula & cheat-sheet bundle',
      'Full HD session recording provided'
    ],
    bestFor: 'Scoring an A/S grade or technical interview readiness'
  },
  {
    id: 'squad',
    name: 'Squad Group Session',
    tagline: 'Study together with up to 4 friends & split the bill',
    durationMinutes: 60,
    priceInr: 999,
    originalPriceInr: 1800,
    features: [
      'Group session for up to 4 students (only ~₹250 per person)',
      'Collaborative Q&A and interactive problem tackling',
      'Full syllabus review for your upcoming exam',
      'Shared digital whiteboard board export for all'
    ],
    bestFor: 'Hostel roommates & study squads before exams'
  }
];

export const ELI5_SAMPLES: Eli5Sample[] = [
  {
    id: 'eli5-vm',
    title: 'Virtual Memory & Paging',
    subject: 'Operating Systems',
    oneLiner: 'How your 8 GB RAM laptop runs a 30 GB game without crashing.',
    analogy: 'Imagine your study desk only fits 3 books at a time (RAM). But your shelf behind you has 100 books (Hard Drive). Paging is having an assistant who puts the 3 books you are reading right now on the desk. The second you need Chapter 4 of another book, they swap out an untouched book back to the shelf. The magic? You feel like you have all 100 books right in front of you.',
    technicalBreakdown: 'Virtual addresses are split into Page Numbers and Offsets. The MMU (Memory Management Unit) translates virtual pages to physical frames using the Page Table. If a required page is not in physical RAM, a Page Fault trap triggers the OS to swap it in from secondary storage via Page Replacement Algorithms (like LRU).',
    rahulTakeaway: 'In exams: Whenever asked about Belady’s anomaly, remember FIFO can paradoxically have MORE page faults when given MORE frames. LRU is stack-based, so it is strictly immune.'
  },
  {
    id: 'eli5-dp',
    title: 'Dynamic Programming',
    subject: 'Data Structures & Algorithms',
    oneLiner: 'Remembering what you already computed so you never repeat work.',
    analogy: 'Write "1 + 1 + 1 + 1 + 1" on a piece of paper. Ask someone what it equals. They say "5". Now write another "+ 1" at the end. Ask what it equals. They instantly say "6". How did they know so fast? Because they remembered the 5! They didn’t recount from scratch. That is Dynamic Programming.',
    technicalBreakdown: 'DP applies to problems with Optimal Substructure (the solution to the problem can be constructed from optimal solutions to subproblems) and Overlapping Subproblems (the same subproblems are solved repeatedly). We store subproblem answers in an array or hash map (Memoization for Top-Down, Tabulation for Bottom-Up).',
    rahulTakeaway: 'In coding rounds: If the brute-force recursion draws a tree with identical duplicate branches, write down the state parameters (e.g., index `i` and remaining weight `w`) and wrap with an array cache.'
  },
  {
    id: 'eli5-tcp',
    title: 'TCP 3-Way Handshake',
    subject: 'Computer Networks',
    oneLiner: 'Two people on walkie-talkies proving they can both speak and listen.',
    analogy: 'Walkie-talkie conversation: Rahul: "Hey Aditya, can you hear me?" (SYN). Aditya: "Yes Rahul, I hear you loud and clear. Can you hear me?" (SYN-ACK). Rahul: "Got you loud and clear! Let’s begin." (ACK). Now, both are 100% confident that both directions of communication work.',
    technicalBreakdown: '1. Client sends SYN (Sequence = X). 2. Server responds with SYN-ACK (Sequence = Y, Acknowledgment = X+1). 3. Client sends ACK (Sequence = X+1, Acknowledgment = Y+1). This synchronizes sequence numbers on both sides and allocates transmission buffers before data flows.',
    rahulTakeaway: 'Crucial exam trap: Why not a 2-way handshake? Because if the old delayed SYN packet arrives at the server, a 2-way handshake would falsely create half-open phantom connections, wasting server memory.'
  },
  {
    id: 'eli5-sem',
    title: 'Mutex vs Semaphore',
    subject: 'Operating Systems',
    oneLiner: 'The single restroom key vs the 5-car valet parking token.',
    analogy: 'A Mutex is a key to a single bathroom stall. Only the person who unlocked it can lock it and release it when done. A Counting Semaphore is a parking lot with 5 spots and an electronic sign. As cars enter, the count decrements. When it reaches 0, cars wait. Any exiting car signals the gate to increment the count.',
    technicalBreakdown: 'Mutex is a binary locking mechanism with ownership (only the lock owner thread can unlock). A Semaphore is a signaling mechanism with an integer counter (any thread can call `signal()` or `wait()`), making it suitable for Producer-Consumer problems and synchronizing tasks across threads.',
    rahulTakeaway: 'Quick memory hook: Mutex = "Mutual Exclusion" (only ONE at a time). Semaphore = "Signaling" (coordinating multiple tasks).'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Aditya Srivastava',
    college: 'VIT Vellore • CSE',
    subject: 'Operating Systems',
    gradeBefore: 'C Grade in Midterm',
    gradeAfter: 'S Grade (94%) in Endterm',
    review: 'I was completely lost in Virtual Memory, Inverted Page Tables, and Semaphores. Rahul explained the entire unit in a single 45-minute Concept Master session with his diagrams. I felt like a fog lifted from my brain. Scored 48/50 in the OS end semester exam!',
    rating: 5,
    date: '2 weeks ago',
    avatarSeed: 'Aditya'
  },
  {
    id: 'rev-2',
    name: 'Sneha Kulkarni',
    college: 'NIT Trichy • ECE',
    subject: 'Data Structures & Algorithms',
    gradeBefore: 'Failing DP Problems',
    gradeAfter: 'Cleared Microsoft Coding Round',
    review: 'Dynamic Programming used to give me panic attacks in online assessments. Rahul’s 0/1 Knapsack and state transition explanation is 100x better than any YouTube tutorial or professor lecture. Worth every single rupee.',
    rating: 5,
    date: '1 month ago',
    avatarSeed: 'Sneha'
  },
  {
    id: 'rev-3',
    name: 'Karthik Raja',
    college: 'SRM Institute • IT',
    subject: 'Computer Networks',
    gradeBefore: '0/10 in Subnetting Test',
    gradeAfter: '10/10 in CIDR & Routing Quiz',
    review: 'Booked the Quick Doubt Buster (20 mins) right before my subnetting lab viva. Rahul taught me the power-of-2 magic table in 8 minutes flat. The external examiner was stunned at how fast I calculated subnet masks in my head.',
    rating: 5,
    date: '3 weeks ago',
    avatarSeed: 'Karthik'
  },
  {
    id: 'rev-4',
    name: 'Pooja Nair',
    college: 'PES University • CS',
    subject: 'Discrete Mathematics',
    gradeBefore: 'Struggling with Proofs',
    gradeAfter: 'A Grade in Sem 3',
    review: 'Discrete math was the nightmare subject of our branch. Booked a Squad Masterclass with 3 classmates before the sem exam. Rahul walked us through recurrence relations and pigeonhole proofs so smoothly. We all passed with top marks!',
    rating: 5,
    date: 'Last month',
    avatarSeed: 'Pooja'
  }
];

export const CHEAT_SHEETS: CheatSheet[] = [
  {
    id: 'cs-dsa',
    title: 'The Ultimate DSA Pattern Cheat Sheet',
    subject: 'Data Structures & Algorithms',
    pages: 6,
    downloads: 1420,
    topics: ['Two Pointers', 'Sliding Window', 'Fast & Slow', 'DP Patterns', 'Graph Templates']
  },
  {
    id: 'cs-os',
    title: 'OS Formula & Concept Revision Matrix',
    subject: 'Operating Systems',
    pages: 4,
    downloads: 980,
    topics: ['Page Replacement Formulas', 'Scheduling Gantt Tricks', 'Banker’s Algorithm Steps', 'Semaphore Code Templates']
  },
  {
    id: 'cs-cn',
    title: 'Computer Networks Subnetting & Protocol Map',
    subject: 'Computer Networks',
    pages: 5,
    downloads: 1150,
    topics: ['CIDR Power-of-2 Quick Chart', 'TCP vs UDP Header Layout', 'Congestion Window Math', 'OSI Protocol Mapping']
  }
];

export const FAQS = [
  {
    q: 'How does the session happen?',
    a: 'Sessions take place 1-on-1 over Google Meet with full HD screen sharing and digital whiteboard drawing. As soon as your booking and payment are confirmed, a calendar invite with the meeting link is instantly generated on screen and sent to your WhatsApp and email.'
  },
  {
    q: 'What if I need to reschedule my session?',
    a: 'No problem at all! You can reschedule up to 2 hours before the scheduled time directly from your "My Bookings" dashboard with zero penalty or fees.'
  },
  {
    q: 'Can I bring my own assignment questions or slides?',
    a: 'Yes, absolutely! When booking, you can paste the exact question or drop a Google Drive link to your professor’s PPT/PDF. Rahul will review it and explain the core concept directly using your syllabus material.'
  },
  {
    q: 'Is there a refund policy if I am not satisfied?',
    a: '100% Satisfaction Guarantee. If Rahul fails to clearly explain your chosen concept during the session, you receive a full 100% refund on the spot—no questions asked.'
  },
  {
    q: 'Which payment methods are supported?',
    a: 'All Indian UPI apps (Google Pay, PhonePe, Paytm, BHIM via instant QR code), Debit/Credit Cards, and Net Banking.'
  }
];
