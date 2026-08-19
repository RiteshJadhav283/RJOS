// ============================================================
// RJOS — All Portfolio Data (edit this file to customize)
// ============================================================

export const person = {
  name: "Ritesh Jadhav",
  title: "Full Stack Developer",
  shortTitle: "Full Stack Dev",
  location: "Mumbai, India",
  email: "hello@riteshjadhav.dev",
  linkedin: "https://linkedin.com/in/riteshjadhav",
  github: "https://github.com/riteshjadhav",
  twitter: "https://twitter.com/riteshjadhav",
  resume: "#",
  available: true,
  bio: [
    "Hey there! I'm Ritesh — a full-stack developer who genuinely loves turning ideas into products people enjoy using. I care deeply about the craft: clean code, thoughtful UX, and systems that actually scale.",
    "I spend most of my time working with React, Node.js, and TypeScript — building everything from snappy interfaces to robust APIs. Outside work, you'll find me tinkering with side projects, reading about distributed systems, or trying to convince my coffee maker it's a performance bottleneck.",
    "Currently open to exciting opportunities. If you're building something interesting, let's talk.",
  ],
  focus: "Web Development",
  experience: "3+ Years",
  languages: "English, Hindi",
  stats: {
    years: "3+",
    projects: "20+",
    coffee: "∞",
  },
};

export const projects = [
  {
    id: "ecommerce",
    name: "ShopWave — E-Commerce Platform",
    shortName: "ShopWave",
    tagline: "A full-stack e-commerce platform with modern UX and secure payments",
    description:
      "ShopWave is a production-ready e-commerce platform built for small to medium businesses. It handles everything from product listings and inventory management to cart logic, checkout flows, and payment processing.",
    problem:
      "Small businesses were losing customers to clunky checkout flows and poor mobile experiences on existing platforms.",
    solution:
      "Built a streamlined shopping experience with one-click checkout, real-time inventory updates, and a mobile-first design that reduced cart abandonment by 30%.",
    role: "Solo Developer — Architecture, Frontend, Backend, DevOps",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe", "Redux", "Tailwind"],
    features: [
      "Product catalog with advanced filtering and search",
      "Real-time inventory management",
      "Stripe payment integration with webhooks",
      "Admin dashboard with analytics",
      "Order tracking and email notifications",
      "Mobile-responsive design",
    ],
    results: "30% reduction in cart abandonment. 2,000+ monthly active users.",
    demo: "#",
    source: "https://github.com/riteshjadhav/shopwave",
    thumb: null,
    color: "#1a3a5c",
    emoji: "🛒",
    featured: true,
  },
  {
    id: "taskflow",
    name: "TaskFlow — Project Manager",
    shortName: "TaskFlow",
    tagline: "A collaborative project management app with real-time sync",
    description:
      "TaskFlow is a Trello-inspired kanban board application with real-time collaboration, file attachments, and team management. Built for small development teams who need something faster and more focused than Jira.",
    problem:
      "Developer teams wanted a lightweight alternative to bloated project management tools without sacrificing collaboration features.",
    solution:
      "Built a real-time kanban board with WebSocket-powered live updates, drag-and-drop, and Markdown support for task descriptions.",
    role: "Lead Developer — Full Stack",
    technologies: ["React", "TypeScript", "Node.js", "Socket.io", "PostgreSQL", "Prisma"],
    features: [
      "Real-time drag-and-drop kanban boards",
      "Live cursor presence for collaborators",
      "Rich text task descriptions with Markdown",
      "File attachments and comments",
      "Activity logs and audit trail",
      "Slack-style notifications",
    ],
    results: "Used by 5 dev teams internally. Sub-100ms update latency.",
    demo: "#",
    source: "https://github.com/riteshjadhav/taskflow",
    thumb: null,
    color: "#2d1b69",
    emoji: "📋",
    featured: true,
  },
  {
    id: "weatherly",
    name: "Weatherly — Dashboard",
    shortName: "Weatherly",
    tagline: "A beautiful weather dashboard with 7-day forecasts and charts",
    description:
      "Weatherly is a weather dashboard that aggregates data from multiple weather APIs to give hyper-local forecasts. Features animated weather visualizations, historical data charts, and air quality monitoring.",
    problem:
      "Existing weather apps showed data but didn't explain it — users couldn't make decisions from raw numbers.",
    solution:
      "Visualized weather data as intuitive charts, trend indicators, and natural-language summaries that actually answer 'should I carry an umbrella?'",
    role: "Solo Developer — Frontend + API Integration",
    technologies: ["React", "Chart.js", "OpenWeather API", "Node.js", "Redis"],
    features: [
      "7-day animated forecast",
      "Temperature trend charts with Chart.js",
      "Air quality index and UV monitoring",
      "Location search with autocomplete",
      "Weather alerts and notifications",
      "PWA — installable on mobile",
    ],
    results: "4.8★ average rating from 300+ beta testers.",
    demo: "#",
    source: "https://github.com/riteshjadhav/weatherly",
    thumb: null,
    color: "#0a3a5a",
    emoji: "🌤️",
    featured: true,
  },
  {
    id: "devnotes",
    name: "DevNotes — Knowledge Base",
    shortName: "DevNotes",
    tagline: "A Notion-inspired personal knowledge base for developers",
    description:
      "DevNotes is a personal knowledge management tool built specifically for developers. It supports code blocks with syntax highlighting, bi-directional page linking, and a local-first architecture.",
    problem: "Existing note apps don't handle code well, and cloud-first tools create privacy concerns.",
    solution:
      "Built a local-first note app with a block editor, SQLite storage, and optional encrypted cloud sync.",
    role: "Solo Developer",
    technologies: ["React", "TypeScript", "Electron", "SQLite", "CodeMirror"],
    features: [
      "Block-based editor (text, code, images)",
      "Syntax highlighting for 50+ languages",
      "Bi-directional page links and graph view",
      "Local-first with optional cloud sync",
      "Keyboard-driven interface",
    ],
    results: "Used personally every day. 150+ GitHub stars.",
    demo: "#",
    source: "https://github.com/riteshjadhav/devnotes",
    thumb: null,
    color: "#1a4a2a",
    emoji: "📝",
    featured: false,
  },
  {
    id: "api-forge",
    name: "APIForge — REST Client",
    shortName: "APIForge",
    tagline: "A browser-based API testing tool with team collaboration",
    description:
      "APIForge is a lightweight Postman alternative that runs entirely in the browser. It supports environment variables, request chaining, team workspaces, and automated test suites.",
    problem:
      "Postman became too heavy and started requiring accounts. Teams needed a fast, shareable, browser-native alternative.",
    solution:
      "Built a zero-install API client that stores everything in the browser with optional team sync via a lightweight backend.",
    role: "Solo Developer",
    technologies: ["React", "TypeScript", "IndexedDB", "Node.js", "Express"],
    features: [
      "Zero-install, browser-native",
      "Environment variables and variable chaining",
      "Request history and collections",
      "Automated test assertions",
      "Team workspace sharing",
    ],
    results: "500+ weekly active users. Featured on Product Hunt.",
    demo: "#",
    source: "https://github.com/riteshjadhav/apiforge",
    thumb: null,
    color: "#4a1a1a",
    emoji: "⚡",
    featured: false,
  },
];

export const experience = [
  {
    id: "current",
    company: "TechLaunch Startup",
    role: "Full Stack Developer",
    type: "Full-time",
    dates: "2025 — Present",
    dateStart: "Jan 2025",
    current: true,
    location: "Remote",
    description:
      "Building new products and helping startups bring their ideas to life. Leading frontend architecture decisions and shipping features end-to-end.",
    achievements: [
      "Architected a React component library used across 3 products",
      "Reduced API response times by 40% through caching and query optimization",
      "Led migration from JavaScript to TypeScript across the entire frontend",
      "Mentored 2 junior developers on React and Node.js best practices",
    ],
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS", "Docker"],
  },
  {
    id: "xyz",
    company: "XYZ Company",
    role: "Full Stack Developer",
    type: "Full-time",
    dates: "2024 — 2025",
    dateStart: "Mar 2024",
    current: false,
    location: "Mumbai, India",
    description:
      "Built responsive web applications. Worked on scalable microservices and collaborated with cross-functional teams.",
    achievements: [
      "Delivered 4 client projects on time with zero critical bugs post-launch",
      "Built a reusable form validation library that saved 20% dev time",
      "Integrated third-party payment gateways for 2 e-commerce clients",
      "Participated in code reviews and improved team code quality standards",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
  },
  {
    id: "abc",
    company: "ABC Labs",
    role: "Frontend Developer",
    type: "Full-time",
    dates: "2023 — 2024",
    dateStart: "Jun 2023",
    current: false,
    location: "Mumbai, India",
    description:
      "Built responsive and interactive web interfaces. Focused on accessibility, performance, and clean component design.",
    achievements: [
      "Improved Lighthouse performance score from 52 to 94",
      "Built accessible UI components compliant with WCAG 2.1 AA",
      "Created internal React component documentation site",
      "Reduced bundle size by 35% through code splitting",
    ],
    technologies: ["React", "CSS", "JavaScript", "Webpack", "Figma"],
  },
  {
    id: "freelance",
    company: "Freelance",
    role: "Web Developer",
    type: "Freelance",
    dates: "2022 — 2023",
    dateStart: "Jan 2022",
    current: false,
    location: "Remote",
    description:
      "Started my professional development journey. Learned, built, and shipped real products for clients.",
    achievements: [
      "Delivered 10+ client websites and web apps",
      "Built skills in HTML, CSS, JavaScript, and PHP",
      "Managed client communication and project scoping independently",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "WordPress"],
  },
];

export const skills = {
  frontend: [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "TypeScript", icon: "🔷" },
    { name: "JavaScript", icon: "🟨" },
    { name: "HTML5", icon: "🧱" },
    { name: "CSS3", icon: "🎨" },
    { name: "Redux", icon: "🔮" },
    { name: "Tailwind", icon: "🌊" },
  ],
  backend: [
    { name: "Node.js", icon: "🟢" },
    { name: "Express", icon: "🚂" },
    { name: "REST APIs", icon: "🔌" },
    { name: "GraphQL", icon: "◈" },
    { name: "Socket.io", icon: "⚡" },
    { name: "PHP", icon: "🐘" },
  ],
  database: [
    { name: "PostgreSQL", icon: "🐘" },
    { name: "MongoDB", icon: "🍃" },
    { name: "MySQL", icon: "🐬" },
    { name: "Redis", icon: "🔴" },
    { name: "Prisma", icon: "◆" },
  ],
  tools: [
    { name: "Git", icon: "🌿" },
    { name: "GitHub", icon: "🐙" },
    { name: "Docker", icon: "🐳" },
    { name: "VS Code", icon: "💻" },
    { name: "Figma", icon: "🎭" },
    { name: "AWS", icon: "☁️" },
    { name: "Linux", icon: "🐧" },
    { name: "Vite", icon: "⚡" },
  ],
};

export const terminalCommands = {
  whoami: () => `${person.name}\n${person.title}\n${person.location}`,
  about: () =>
    `${person.name} — ${person.title}\n\n${person.bio[0]}`,
  skills: () =>
    `LOADED MODULES:\n\nFRONTEND  ${skills.frontend.map((s) => s.name).join(", ")}\nBACKEND   ${skills.backend.map((s) => s.name).join(", ")}\nDATABASE  ${skills.database.map((s) => s.name).join(", ")}\nTOOLS     ${skills.tools.map((s) => s.name).join(", ")}`,
  projects: () =>
    `${projects.length} projects found:\n\n${projects.map((p, i) => `  [${i + 1}] ${p.shortName} — ${p.tagline}`).join("\n")}`,
  experience: () =>
    experience
      .map((e) => `${e.dates.padEnd(15)} ${e.role} @ ${e.company}`)
      .join("\n"),
  contact: () =>
    `Get in touch:\n\n  Email     ${person.email}\n  LinkedIn  ${person.linkedin}\n  GitHub    ${person.github}`,
  coffee: () => `☕ Coffee consumed: ${person.stats.coffee}\n\nFuel levels: OPTIMAL\nCode quality: EXPONENTIAL`,
  "sudo hire-me": () =>
    `[sudo] password for visitor: ••••••••\n\nPermission granted. ✓\nOpening contact form...\n\nLet's build something amazing together! 🚀`,
  help: () =>
    `Available commands:\n\n  whoami       — Who is this developer?\n  about        — Developer bio\n  skills       — Technical skill modules\n  projects     — List all projects\n  experience   — Work history\n  contact      — Get in touch\n  coffee       — Important stats\n  sudo hire-me — The most important command\n  clear        — Clear terminal\n  help         — Show this help`,
  clear: () => "__CLEAR__",
};

export const notes = [
  {
    title: "Why I build things",
    date: "Aug 2026",
    content: [
      "I've always believed the best software is invisible. You use it, and it just works.",
      "That's the standard I hold myself to. Not 'does it ship?' but 'does it feel right?'",
      "The gap between working code and great code is where the craft lives.",
    ],
  },
  {
    title: "On learning in public",
    date: "Jul 2026",
    content: [
      "Every senior developer I've admired has one thing in common: they were never embarrassed to not know something.",
      "Sharing what you're learning — including the mistakes — is a superpower.",
    ],
  },
  {
    title: "Tech I'm excited about",
    date: "Jun 2026",
    content: [
      "• React Server Components are going to change how we think about data fetching.",
      "• Bun as a runtime is genuinely impressive.",
      "• The AI tooling space is moving faster than I can keep up — and that's exciting.",
    ],
  },
];

export const desktopIcons = [
  { id: "mywork", label: "My Work", icon: "folder" },
  { id: "about", label: "About Me", icon: "user" },
  { id: "experience", label: "Experience", icon: "briefcase" },
  { id: "skills", label: "Skills", icon: "tools" },
  { id: "contact", label: "Contact", icon: "mail" },
  { id: "notes", label: "Notes", icon: "notes" },
  { id: "terminal", label: "Terminal", icon: "terminal" },
  { id: "trash", label: "Recycle Bin", icon: "trash" },
];

export const startMenuItems = [
  { id: "mywork", label: "My Work", sub: "View Projects", icon: "folder" },
  { id: "about", label: "About Me", sub: "Who I Am", icon: "user" },
  { id: "experience", label: "Experience", sub: "Work History", icon: "briefcase" },
  { id: "skills", label: "Skills", sub: "Tech Stack", icon: "tools" },
  { id: "contact", label: "Contact", sub: "Get In Touch", icon: "mail" },
  { id: "terminal", label: "Terminal", sub: "Developer Mode", icon: "terminal" },
  { id: "settings", label: "Settings", sub: "Preferences", icon: "settings" },
];
