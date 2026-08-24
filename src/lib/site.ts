export const site = {
  name: "Ayush Kumar",
  initials: "AK",
  headline: "Software Engineer — Backend & Cloud",
  statement: "Building reliable systems, scalable APIs, and cloud-powered products.",
  summary:
    "Software engineer focused on backend systems, cloud infrastructure, APIs and full-stack applications.",
  availability: "Open to Software Engineering Opportunities",
  email: "techayushsde@gmail.com",
  resumePath: "/Ayush_Kumar_Resume.pdf",
  url: "https://ayush-portfolio-flame.vercel.app",
  location: "India",
  education: {
    degree: "Bachelor's Degree in Computer Science and Engineering",
    school: "Motilal Nehru National Institute of Technology, Allahabad",
    cgpa: "8.68",
    graduation: "2026",
  },
  social: {
    github: "https://github.com/Ayush-1Kumar",
    githubHandle: "Ayush-1Kumar",
    linkedin: "https://www.linkedin.com/in/ayush-kumar-243005271",
    linkedinHandle: "ayush-kumar-243005271",
  },
} as const;

export const navItems = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "achievements", label: "Achievements", href: "/#achievements" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export const metrics = [
  { value: 600, suffix: "+", label: "LeetCode Problems" },
  { value: 8.68, decimals: 2, suffix: "", label: "CGPA" },
  { value: 70, suffix: "%", label: "Manual Reconciliation Reduced" },
  { value: 500, suffix: "+", label: "Appointments Handled" },
  { value: 20, suffix: "+", label: "REST APIs" },
  { value: 98.3, decimals: 1, suffix: "", label: "LeetCode Percentile" },
] as const;

export const experience = {
  role: "Software Engineer Intern",
  company: "Prosperr.io",
  team: "Super Saver Team — Payments automation, reporting pipelines and internal platform tooling.",
  dates: "Jan 2026 — Jun 2026",
  cards: [
    {
      id: "payments",
      title: "Payments Automation",
      kicker: "HDFC SmartHub",
      impact: "Reduced manual reconciliation effort by 70%.",
      detail:
        "Built automated discounted-payment workflows with approval-based processing and HDFC SmartHub integration. Added accurate transaction tracking and partial-payment support.",
    },
    {
      id: "aws",
      title: "AWS Pipelines",
      kicker: "S3 → Textract",
      impact: "S3 → Textract → structured salary data",
      detail:
        "Refactored AWS Step Functions orchestration and built a salary-slip pipeline that pulls documents from Amazon S3, extracts structured fields with AWS Textract, and removes a manual data-entry step from the tax workflow.",
    },
    {
      id: "platform",
      title: "Internal Platform",
      kicker: "CSR Dashboard",
      impact: "Built CSR dashboard for relationship managers.",
      detail:
        "Built a CSR dashboard connected to the RM–Client system so relationship managers have a single view of client status and better account-handoff visibility.",
    },
    {
      id: "database",
      title: "Database Systems",
      kicker: "User & Family Tagging",
      impact: "Restructured user relationships and tagging.",
      detail:
        "Migrated and restructured database records behind User Tagging for Tax and Wealth Management, fixing broken relationship mappings. Implemented Family Tagging in CMS to link related user accounts.",
    },
    {
      id: "api",
      title: "API Integration",
      kicker: "Acefone + HDFC",
      impact: "Integrated HDFC SmartHub and Acefone.",
      detail:
        "Integrated Acefone API for click-to-call, reducing the time advisors spent switching between CRM and dialler, alongside HDFC SmartHub payment processing.",
    },
  ],
} as const;

export const projects = [
  {
    slug: "medico",
    name: "Medico",
    subtitle: "Doctor Appointment & Payment Platform",
    dates: "May 2025 — Jun 2025",
    blurb:
      "Role-based appointment and payments backend designed for reliable booking, scheduling, and transaction state.",
    featured: true,
    tech: ["Node.js", "Express.js", "MongoDB", "Razorpay"],
    highlights: ["500+ appointments", "20+ REST APIs", "RBAC", "Razorpay", "MongoDB", "Node.js"],
    github: "https://github.com/Ayush-1Kumar/Medico",
    live: "https://medico-self.vercel.app",
    problem:
      "Appointment booking and payment workflows require reliable backend logic.",
    solution:
      "Role-based REST backend with authentication, scheduling and payment integration.",
    technicalHighlights: [
      "RBAC",
      "Authentication",
      "Authorization",
      "20+ APIs",
      "Appointment scheduling",
      "Payment verification",
      "Duplicate transaction prevention",
      "Clean separation of concerns",
    ],
    details: [
      "Designed a scalable REST backend with role-based access control for patients, doctors and admins.",
      "Handled 500+ appointments with secure authentication and authorization.",
      "Implemented 20+ REST APIs covering booking, scheduling, profile management and payment workflows.",
      "Used clean separation of concerns and designed for low-latency responses.",
      "Integrated Razorpay with server-side payment signature verification.",
      "Prevented duplicate or orphaned bookings and maintained consistent transaction state.",
    ],
  },
  {
    slug: "crowdcraft",
    name: "CrowdCraft",
    subtitle: "Real-time Social Media Platform",
    dates: "Dec 2023 — Jan 2024",
    blurb:
      "Social application backend with an interactive feed, friend-request flows, and low-latency bidirectional chat.",
    featured: false,
    tech: ["Node.js", "Express.js", "MongoDB", "Socket.io"],
    highlights: [
      "Real-time chat",
      "Socket.io",
      "REST APIs",
      "Authentication",
      "MongoDB",
      "Node.js",
    ],
    github: undefined,
    live: undefined,
    problem:
      "Social products need concurrent-safe APIs plus real-time messaging that stays consistent across active sessions.",
    solution:
      "Optimized Node.js/Express backend with MongoDB, authenticated REST APIs, and Socket.io bidirectional messaging.",
    technicalHighlights: [
      "Bidirectional messaging",
      "Real-time chat",
      "Friend requests",
      "Post feed",
      "Authentication",
      "Request validation",
      "Structured error handling",
    ],
    details: [
      "Built an interactive post feed with real-time chat and friend-request flows.",
      "Optimized a Node.js, Express.js and MongoDB backend with concurrent-load considerations.",
      "Integrated Socket.io for bidirectional messaging and low-latency delivery across active sessions.",
      "Implemented REST APIs with request validation, authentication and structured error handling.",
    ],
  },
] as const;

export type Project = (typeof projects)[number];

export const skillGroups = [
  {
    id: "01",
    title: "Languages",
    items: [
      { name: "C", usedFor: "Systems coursework and low-level problem solving" },
      { name: "C++", usedFor: "Data structures, algorithms, and competitive programming" },
      { name: "Java", usedFor: "Object-oriented backend development" },
      { name: "Python", usedFor: "Scripting and general-purpose engineering" },
      { name: "JavaScript", usedFor: "Backend services and full-stack applications" },
      { name: "SQL", usedFor: "Relational queries and data modeling" },
    ],
  },
  {
    id: "02",
    title: "Backend",
    items: [
      { name: "Node.js", usedFor: "Production APIs and service backends" },
      { name: "Express.js", usedFor: "REST API layer and request handling" },
      { name: "Spring Boot", usedFor: "Java backend framework" },
      { name: "REST APIs", usedFor: "Booking, payments, CRM and platform workflows" },
      { name: "Socket.io", usedFor: "Real-time bidirectional communication" },
      { name: "Authentication", usedFor: "Secure session and identity flows" },
      { name: "RBAC", usedFor: "Patient, doctor and admin access control" },
    ],
  },
  {
    id: "03",
    title: "Cloud",
    items: [
      { name: "AWS Lambda", usedFor: "Serverless compute" },
      { name: "AWS EC2", usedFor: "Cloud compute" },
      { name: "AWS S3", usedFor: "Document and object storage" },
      { name: "AWS Step Functions", usedFor: "Workflow orchestration" },
      { name: "AWS Textract", usedFor: "Structured document extraction" },
    ],
  },
  {
    id: "04",
    title: "Databases",
    items: [
      { name: "MongoDB", usedFor: "Document persistence for APIs and social data" },
      { name: "MySQL", usedFor: "Relational data and structured records" },
    ],
  },
  {
    id: "05",
    title: "Frontend",
    items: [{ name: "React", usedFor: "Dashboards and full-stack web interfaces" }],
  },
  {
    id: "06",
    title: "Tools",
    items: [
      { name: "Git", usedFor: "Version control" },
      { name: "GitHub", usedFor: "Source hosting and collaboration" },
      { name: "Postman", usedFor: "API exploration and verification" },
      { name: "Razorpay", usedFor: "Payment processing" },
    ],
  },
  {
    id: "07",
    title: "CS Fundamentals",
    items: [
      { name: "Data Structures and Algorithms", usedFor: "Problem solving and interview-ready engineering" },
      { name: "Database Management Systems", usedFor: "Schema design and data integrity" },
      { name: "Object Oriented Programming", usedFor: "Maintainable service design" },
      { name: "Operating Systems", usedFor: "Concurrency and systems thinking" },
      { name: "Computer Networks", usedFor: "APIs, latency and communication protocols" },
    ],
  },
] as const;

export const problemSolving = {
  leetcode: {
    total: "600+",
    medium: 360,
    hard: 96,
    percentile: "98.3",
    hardPercentile: "96.5",
  },
  codechef: {
    stars: "3★",
    rating: 1768,
  },
  codeforces: {
    rating: 1362,
    contest: "Educational Codeforces Round 176",
    year: "2025",
    rank: 1663,
  },
} as const;

export const achievements = [
  {
    year: "2026",
    title: "Software Engineer Intern — Prosperr.io",
    detail: "Payments automation, AWS pipelines, and internal platform tooling.",
  },
  {
    year: "2025",
    title: "Educational Codeforces Round 176 — Rank 1663",
    detail: "Competitive programming contest rank.",
  },
  {
    year: "2024",
    title: "Dev or Die — 3rd Position",
    detail: "Avishkar'24, MNNIT Allahabad.",
  },
  {
    year: "2024",
    title: "MathRush — Rank 7 / 100+",
    detail: "Led team at MathRush'24, MNNIT Avishkar.",
  },
  {
    year: "2019",
    title: "NTSE Stage-II + Scholarship",
    detail: "NTSE Stage-II qualification and NTSE Scholarship.",
  },
] as const;

export const howIBuild = [
  { id: "01", title: "Understand the problem", text: "Clarify constraints, users, and the failure cases that matter." },
  { id: "02", title: "Design the system", text: "Map services, data flow, and the contracts between APIs." },
  { id: "03", title: "Build reliable APIs", text: "Ship clear endpoints with auth, validation, and predictable errors." },
  { id: "04", title: "Validate edge cases", text: "Protect payments, mappings, and concurrent paths before they break." },
  { id: "05", title: "Measure impact", text: "Prefer outcomes such as reduced manual work or consistent state." },
  { id: "06", title: "Improve continuously", text: "Refactor orchestration, data models, and handoff surfaces." },
] as const;

export const about = {
  lead: "I build backend systems, APIs and cloud-powered applications.",
  interests: [
    "Backend engineering",
    "Distributed systems",
    "Cloud infrastructure",
    "Databases",
    "APIs",
    "Problem solving",
  ],
} as const;
