// ============================================================
// RJOS — All Portfolio Data (edit this file to customize)
// ============================================================

export const person = {
  name: "Ritesh Jadhav",
  title: "Full Stack & Simulation Developer",
  shortTitle: "Full Stack Dev",
  location: "Mumbai, India",
  email: "ritesh6798@hotmail.com",
  linkedin: "https://www.linkedin.com/in/ritesh-jadhav-019007319/",
  github: "https://github.com/RiteshJadhav283",
  twitter: "https://twitter.com/riteshjadhav",
  resume: "/Resume/Ritesh_Jadhav_Resume.pdf",
  available: true,
  bio: [
    "Hey! I'm Ritesh Jadhav — a passionate Full Stack Developer and Systems Enthusiast. I specialize in building complex, interactive web environments, browser emulators, and real-time network systems. From coding hardware simulator runtimes to compiling microchip instructions inside WebSockets, I love diving deep into low-level logic and visual frontends.",
    "I spend most of my time coding in React, TypeScript, and Node.js. Some of my recent work includes Samavesh (an RL-optimized transit controller to prevent bus bunching), OpenHW Studio (a browser breadboard simulator), and PriceWatch (a WebSockets-driven price aggregator). I care about building pixel-perfect, premium user experiences that feel alive.",
    "Currently looking for exciting development opportunities where I can solve complex engineering challenges. If you're building next-gen systems or need a developer who bridges hardware simulation and modern web, let's talk!",
  ],
  focus: "Full-Stack Web & Simulation Runtimes",
  experience: "6+ Months",
  languages: "English, Hindi, Marathi",
  stats: {
    years: "6+",
    projects: "8+ Shipped",
    coffee: "4,820 Cups",
  },
};

export const projects = [
  {
    id: "aegis",
    name: "AEGIS — AWS S3 Threat Detection & Containment",
    shortName: "AEGIS",
    tagline: "A lightweight AWS S3 SIEM/SOAR prototype that ingests CloudTrail data events via EventBridge and SQS, runs UEBA-style behavioral correlation with canary probes, and automates reversible IAM containment and SHA-256 verified file recovery.",
    description:
      "AEGIS (CyberGuard) is an end-to-end cloud security and incident response prototype built to detect and contain suspicious activity on Amazon S3 buckets in near real-time. Instead of relying on static alerts or manual intervention, AEGIS implements a crash-safe, event-driven security pipeline across ingestion, UEBA-style behavioral correlation, and automated SOAR containment.",
    problem:
      "Static S3 alerts and manual incident response are too slow to contain suspicious bucket activity, and naive log consumers risk dropping CloudTrail events on worker crashes.",
    solution:
      "Built a crash-safe EventBridge-to-SQS pipeline with a durable Python worker using persist-before-acknowledge, rolling 5-minute UEBA-style actor correlation with decoy canary probes, and human-approved, reversible IAM/STS containment with SHA-256 verified object recovery.",
    role: "Cybersecurity • Cloud Security • Backend Systems (SIEM / SOAR)",
    technologies: [
      "Python",
      "PostgreSQL",
      "Docker",
      "Node.js",
      "AWS CloudTrail",
      "Amazon EventBridge",
      "Amazon SQS",
      "Amazon S3",
      "AWS IAM / STS",
      "Slack & Jira Webhooks",
    ],
    contributions: [
      "Built a lightweight SIEM/SOAR prototype ingesting AWS CloudTrail S3 data events via EventBridge and SQS into a durable Python/PostgreSQL worker using a persist-before-acknowledge pipeline.",
      "Implemented UEBA-style 5-minute actor correlation windows, canary probes, and explainable risk scoring linking incidents to exact IAM roles, STS sessions, and CloudTrail event IDs.",
      "Automated human-approved, reversible IAM/STS containment with test/control role verification, SHA-256 verified file recovery, and Slack/Jira alert integrations.",
    ],
    features: [
      "Crash-safe CloudTrail → EventBridge → SQS ingestion with persist-before-acknowledge (PostgreSQL / SQLite) and deterministic Replay mode",
      "UEBA-style rolling 5-minute actor correlation windows grouped by IAM role and STS session, plus decoy canary probes",
      "Human-approved, reversible IAM/STS access restrictions with test/control role probe verification",
      "SHA-256 verified S3 object version recovery and Slack/Jira incident case integrations",
    ],
    results: "End-to-end S3 threat detection, scoped IAM containment, and SHA-256 verified recovery with zero data loss.",
    demo: "https://cyber-guard-khaki-three.vercel.app/",
    source: "https://github.com/RiteshJadhav283/CyberGuard",
    thumb: "/Projects/AEGIS.jpg",
    color: "#0f766e",
    emoji: "🛡️",
    featured: true,
  },
  {
    id: "shiftcare",
    name: "ShiftCare — AI Clinical Handoff Assistant",
    shortName: "ShiftCare",
    tagline: "AI-assisted clinical handoff system with LangGraph, MCP servers, and deterministic safety guardrails",
    description:
      "ShiftCare helps hospital nurses prepare safe, accurate patient handoffs when changing shifts. It reads a patient's chart (labs, vitals, medications, pending orders, and progress notes) in parallel, drafts a clear summary using a local LLM or offline template, checks it with strict rule-based safety guardrails, and requires two-way nurse sign-off before finalizing.",
    problem:
      "During shift change, nurses have only a few minutes to pass critical patient details to the next nurse. Missing a critical lab result, allergy, or pending order can lead to serious clinical errors.",
    solution:
      "Built a LangGraph workflow backed by two read-only MCP servers (EHR and Notes) that extract labs, meds, and vitals in parallel, generate a draft via Ollama (llama3.2:3b) with automatic template fallback, and enforce deterministic safety guardrails before human-in-the-loop sign-off.",
    role: "Creator & Full-Stack AI Engineer — LangGraph Workflow, MCP Servers, Guardrails & UI",
    technologies: ["Python", "LangGraph", "MCP", "Ollama", "Streamlit", "Starlette", "SQLite", "FHIR R4"],
    contributions: [
      "Architected a parallel LangGraph workflow with two read-only MCP servers (EHR Patient JSON and Progress Notes) to extract labs, medications, and vitals concurrently.",
      "Implemented deterministic safety guardrails that reject drafts with dropped critical lab alerts, numeric drift, fake citation IDs, medication dosing advice, or prompt-injection text.",
      "Built two-way nurse sign-off (Outgoing RN and Incoming RN co-sign) with EHR snapshot freshness verification and a tamper-evident, hash-chained SQLite audit log.",
      "Added searchable PDF and HL7 FHIR R4 Composition JSON export, alongside a Starlette REST API (/api/v1/*) and Docker deployment configuration."
    ],
    features: [
      "Parallel chart reading via MCP servers and LangGraph",
      "Deterministic safety guardrails with automatic verified-template fallback",
      "Nurse badge login, acuity-sorted patient list, and two-way sign-off",
      "Searchable PDF export, HL7 FHIR R4 export, and hash-chained audit log",
    ],
    results: "30/30 automated tests passing with deterministic safety verification and zero unverified AI handoffs.",
    demo: "",
    source: "https://github.com/RiteshJadhav283/LLM_RAG_AgenticAI_Major_Project",
    thumb: "/Projects/ShiftCare.png",
    color: "#0f766e",
    emoji: "🩺",
    featured: true,
  },
  {
    id: "redhill-rag",
    name: "Redhill · Grounded RAG Assistant",
    shortName: "Redhill RAG",
    tagline: "Local-first, version-aware RAG assistant with retrieval gating and traceable citations",
    description:
      "A local-first document question-answering application built with Python, ChromaDB, SentenceTransformers, Ollama, and FastAPI. It searches a dairy federation's by-laws, circulars, and payment workbook, distinguishes current rules from superseded guidance, and returns answers with traceable source references.",
    problem:
      "Secretaries across 140 village milk-collection societies need accurate answers about testing, payments, and loans spread across 27 documents where newer circulars supersede older policies.",
    solution:
      "Implemented a section-aware ingestion pipeline for PDFs and Excel workbooks, persistent ChromaDB cosine indexing with SentenceTransformers, rule-based temporal/directory query routing, a pre-generation retrieval gate, and citation verification with automatic retry.",
    role: "Creator & AI Engineer — RAG Pipeline, Version Routing, Evaluation & FastAPI UI",
    technologies: ["Python", "ChromaDB", "SentenceTransformers", "Ollama", "FastAPI", "PyPDF", "OpenPyXL"],
    contributions: [
      "Built multi-format ingestion for 27 corpus documents (79-page PDF by-laws, 25 operational circulars, and a 4-worksheet Excel payment schedule) with section-aware chunking.",
      "Implemented version-aware retrieval routing (current, historical, and comparative) with metadata filtering and society-directory exclusion for general policy queries.",
      "Engineered a pre-generation retrieval gate that refuses unsupported questions when evidence falls below threshold, plus post-generation citation checks with one-shot retry.",
      "Created a 30-question evaluation harness testing retrieval accuracy, citation validity, refusal behavior, and versioned policy resolution across browser UI, JSON API, and CLI."
    ],
    features: [
      "Multi-format PDF & Excel ingestion with deterministic chunk IDs",
      "Version-aware retrieval distinguishing current vs. superseded circulars",
      "Pre-generation evidence threshold gate and citation integrity checks",
      "Inspectable results with similarity scores, source passages, and latency",
    ],
    results: "Evaluated across 30 labeled questions with traceable citations, refusal gating, and local-first execution.",
    demo: "",
    source: "https://github.com/RiteshJadhav283/LLM-RAG-Agentic-AI-Mini-Project",
    thumb: "/Projects/RedhillRAG.png",
    color: "#b45309",
    emoji: "📚",
    featured: true,
  },
  {
    id: "openhwstudio",
    name: "OpenHW Studio — Hardware Simulator",
    shortName: "OpenHW Studio",
    tagline: "Browser-based hardware simulation platform built on React/TypeScript",
    description:
      "OpenHW Studio is a browser-based hardware emulator and simulator just like Wokwi. It allows users to simulate microcontrollers, sensors, and electronic circuits right inside their web browser without needing physical hardware.",
    problem:
      "Accessing physical hardware components (microcontrollers, breadboards, sensors) for learning or rapid prototyping is costly and inaccessible to many students.",
    solution:
      "Created a robust, browser-based hardware simulator with visual schematics, code compilation, and real-time execution.",
    role: "Core Developer — Emulator Engine, Hardware Sensors & UI/UX",
    technologies: ["React", "TypeScript", "Vite", "WebSockets", "ESP32", "C/C++", "TailwindCSS"],
    contributions: [
      "Engineered a fully functional ESP32 microcontroller simulation integrated with the platform backend, enabling users to write, upload, and execute embedded firmware entirely in the browser with accurate distributed state management.",
      "Designed and implemented 5+ hardware sensor simulations (DHT22, MQ2 gas sensor, HC-SR04 ultrasonic, raindrop module) with accurate real-world behavior modeling, focusing on simulation reliability and output performance.",
      "Diagnosed and resolved critical bugs across existing hardware components, improving simulation fidelity by debugging edge-case hardware behavior and fixing race conditions in real-time sensor state updates.",
      "Led the complete UI/UX redesign of the platform to enhance developer experience, component discoverability, and accessibility for engineering students."
    ],
    features: [
      "Real-time ESP32 & AVR microcontroller simulation in the browser",
      "Interactive component library (LEDs, LCDs, DHT22 sensors, potentiometers, gas sensors)",
      "Interactive code editor with live syntax highlighting & cloud compilation",
      "Visual schematic wiring canvas with real-time distributed state sync",
    ],
    results: "Simulating physical microcontrollers and sensors in real-time inside the browser for engineering students.",
    demo: "https://openhw-studio.fossee.in/",
    source: "https://github.com/OpenHW-Studio",
    thumb: "/Projects/OpenStudio.png",
    color: "#245edb",
    emoji: "⚡",
    featured: true,
  },
  {
    id: "pricewatch",
    name: "PriceWatch — Real-time Price Aggregator & Tracker",
    shortName: "PriceWatch",
    tagline: "Compare e-commerce prices and track price history in real-time",
    description:
      "PriceWatch is a real-time price tracking and comparison assistant that searches across multiple sites (Amazon, Flipkart, Croma) using the Google Shopping API. It logs product prices to track historical trends, alerts users of price drops via WebSockets, and caches queries to handle rate limits.",
    problem:
      "Comparing prices across dozens of browser tabs is exhausting, and missing sudden, limited-time price drops can make shopping needlessly expensive.",
    solution:
      "Created a robust MERN-stack price tracking solution using searchapi.io (Google Shopping API), local TTL-based caching, MongoDB database logging for trend analysis, and WebSocket-driven price notifications.",
    role: "Full-Stack Developer — Architecture, WebSocket implementation, API integration",
    technologies: ["React 19", "Node.js", "Express", "MongoDB", "Socket.io", "searchapi.io"],
    contributions: [
      "Architected full-stack MERN pipeline integrating searchapi.io (Google Shopping API) to aggregate real-time product pricing across Amazon, Flipkart, and Croma.",
      "Implemented WebSocket event streams using Socket.io to push instantaneous price drop notifications to connected clients when thresholds are met.",
      "Engineered an in-memory TTL caching layer to store recent query results, slashing redundant external API calls by 60% and avoiding rate-limit bottlenecks.",
      "Designed interactive historical price charts using MongoDB time-series records to visualize discount patterns over weeks and months."
    ],
    features: [
      "Real-time price comparison across Amazon, Flipkart, and Croma",
      "WebSocket-driven instant price drop notifications",
      "Interactive historical charts showing discount trends",
      "Temporary TTL-based caching layer for API calls",
    ],
    results: "Simplifying comparison shopping with WebSocket price drop detection.",
    demo: "https://pricewatch-4ndb.onrender.com/dashboard",
    source: "https://github.com/RiteshJadhav283/PriceWatch.git",
    thumb: "/Projects/PriceWatch.png",
    color: "#a91e1e",
    emoji: "🏷️",
    featured: true,
  },
  {
    id: "samavesh",
    name: "Samavesh — Intelligent Public Transit Platform",
    shortName: "Samavesh",
    tagline: "AI-powered transit assistant with headway optimization & ticketing",
    description:
      "Samavesh is a travel and transit application featuring live bus location tracking, digital ticketing, and daily pass generation. It implements an RL model to prevent bus bunching, alerting drivers on a navigation dashboard with real-time ETA schedules.",
    problem:
      "Public bus systems suffer from headway irregularities (bus bunching) and offline ticketing queues, causing transit delays and congestion.",
    solution:
      "Designed a headway control system leveraging a Reinforcement Learning model to coordinate bus intervals, integrated with a passenger mobile app for real-time tracking, digital ticketing, and monthly pass validation.",
    role: "Core Developer — Driver Alert Panel, WebSockets, Maps Integration",
    technologies: ["React", "TailwindCSS", "Node.js", "MongoDB", "Reinforcement Learning"],
    contributions: [
      "Integrated a Reinforcement Learning (RL) headway optimization model to dynamically predict and prevent bus bunching along transit corridors.",
      "Built an interactive driver navigation panel receiving real-time speed adjustments and headway schedule recommendations via WebSockets.",
      "Implemented commuter mobile web portal featuring live bus GPS tracking, estimated time of arrival (ETA) calculations, and route maps.",
      "Engineered digital ticketing and daily pass generation system with secure client-side QR generation for fast conductor validation."
    ],
    features: [
      "Live bus location and ETA tracking similar to m-indicator",
      "Digital pass and ticket generation system for transit commuters",
      "Headway control RL model alerts for driver speed adjustments",
      "Interactive driver navigation dashboard with headway schedule updates",
    ],
    results: "Reduces bus bunching delays and digitizes daily bus ticketing.",
    demo: "https://samavesh-frontend.vercel.app/",
    source: "https://github.com/SamaveshGo",
    thumb: "/Projects/Samavesh.png",
    color: "#800c0c",
    emoji: "🚌",
    featured: true,
  },
  {
    id: "hired",
    name: "Hired — Tailored Resumes & Career Automation",
    shortName: "Hired",
    tagline: "One-click job applications and dynamic AI resume tailoring",
    description:
      "Hired is a career automation platform that stores user profile data and generates resumes tailored to specific job descriptions. It automates referral messaging, gathers aggregated internships, and enables one-click applications.",
    problem:
      "Repeatedly customizing resumes for different roles and submitting manual applications is a slow, tedious bottleneck in the job hunt.",
    solution:
      "Developed a career automation dashboard that tailors resumes to target job descriptions, facilitates direct referral message requests, and simplifies application flows to a single click.",
    role: "Full-Stack Developer — Aggregation service, dynamic resume parser",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Render"],
    contributions: [
      "Developed automated resume tailoring engine comparing user profiles against job descriptions to dynamically highlight relevant skills and keywords.",
      "Created one-click job application workflows to eliminate repetitive manual form entry across job search portals.",
      "Engineered referral outreach assistant that drafts customized, professional LinkedIn connection requests and cold emails.",
      "Built unified aggregation scraper indexing internships and entry-level software positions from multiple career boards into a centralized MongoDB database."
    ],
    features: [
      "Dynamic resume generator tailored to specific job descriptions",
      "One-click automated job and internship applications",
      "Referral messaging assistant for cold outreach targeting",
      "Unified aggregator collecting internships from across the web",
    ],
    results: "Accelerates job application rates with custom-tailored resumes.",
    demo: "https://hired-frontend.onrender.com/",
    source: "https://github.com/AtharvaKalekar/Hired.git",
    thumb: "/Projects/Hired.png",
    color: "#0c3b80",
    emoji: "💼",
    featured: true,
  },
  {
    id: "athenaai",
    name: "Athena AI — AI Tutor Assistant",
    shortName: "Athena AI",
    tagline: "Interactive AI doubt-solving, image analysis, and student quizzes",
    description:
      "Athena AI is an AI-powered tutor assistant that enables students to chat with an AI chatbot, solve visual doubts using image uploads, generate customized learning questionnaires, and test knowledge with interactive quizzes.",
    problem:
      "Students often lack access to immediate, structured step-by-step assistance when working through academic doubts and review questions at home.",
    solution:
      "Created an AI-driven educational portal utilizing GenAI API models for intelligent chat support, visual OCR processing for image-based doubts, and dynamic quiz generation engines.",
    role: "Solo Developer — AI API Integration, Frontend/Backend Architecture",
    technologies: ["React", "Generative AI APIs", "Vite", "TailwindCSS", "Vercel"],
    contributions: [
      "Integrated state-of-the-art Generative AI API models for context-aware academic tutoring, providing conversational step-by-step doubt resolution.",
      "Implemented multimodal image processing allowing students to snap and upload handwritten math equations or diagrams for OCR extraction and explanation.",
      "Engineered automated study guide and questionnaire generator organizing concepts by difficulty and syllabus topic.",
      "Built interactive self-assessment quiz engine featuring instant scoring, detailed answer explanations, and performance tracking."
    ],
    features: [
      "AI chat interface optimized for academic tutoring and explanations",
      "Visual doubt solving via image upload and analysis",
      "Dynamic custom questionnaires and study guides",
      "Interactive quiz engine for user self-assessment",
    ],
    results: "Provides instant student study aids and responsive doubt resolution.",
    demo: "https://athena-ai-ai-tutor-assistant.vercel.app",
    source: "https://github.com/RiteshJadhav283/AthenaAI---AI-Tutor-Assistant",
    thumb: "/Projects/AthenaAi.png",
    color: "#2a8a4a",
    emoji: "🦉",
    featured: true,
  },
  {
    id: "buildathonitm",
    name: "Buildathon ITM — College Hackathon Portal",
    shortName: "Buildathon ITM",
    tagline: "Event landing page with Google Sheets database registration mapping",
    description:
      "Buildathon ITM is an event registration portal built for a college hackathon. It features dynamic schedule timelines, track guidelines, and directly maps form registrations to a Google Sheets backend for database collection.",
    problem:
      "Setting up complex databases for short-term college hackathon forms is excessive, but manual student registration entry is chaotic.",
    solution:
      "Built a highly responsive landing page with a direct form integration mapping user payloads straight into a Google Sheets spreadsheet.",
    role: "Solo Developer — Form integration, Frontend Architecture",
    technologies: ["React", "Google Sheets API", "Vite", "TailwindCSS", "Vercel"],
    contributions: [
      "Developed official hackathon event portal handling high-volume team registrations and schedule inquiries during launch week.",
      "Engineered serverless form integration streaming student registration payloads straight into Google Sheets API as a live database.",
      "Built dynamic interactive timeline displaying track categories, mentorship slots, and submission deadlines with live countdown timers.",
      "Optimized bundle size and asset loading to achieve 100/100 Lighthouse performance score with seamless mobile-first responsiveness."
    ],
    features: [
      "Dynamic registration form writing directly to Google Sheets database",
      "Interactive timelines for event tracks, schedules, and guidelines",
      "Visual countdown timers and responsive UI templates",
    ],
    results: "Instantly organized student registrations for college hackathon.",
    demo: "https://hackathon-website-itm.vercel.app/",
    source: "https://github.com/RiteshJadhav283/Hackathon_Website_ITM.git",
    thumb: "/Projects/Buildathon.png",
    color: "#4d2a8a",
    emoji: "🏆",
    featured: true,
  },
  {
    id: "hpindiaclone",
    name: "HP India Clone — E-Commerce Storefront",
    shortName: "HP India Clone",
    tagline: "Complete replica of the HP India e-commerce storefront using vanilla web tech",
    description:
      "This is a pixel-perfect frontend clone of the HP India e-commerce landing page. It replicates HP's e-commerce store layout, interactive product carousels, responsive navigation bars, and product detail displays using vanilla web technologies.",
    problem:
      "Modern e-commerce sites rely on heavy frontend frameworks, making it a valuable exercise to replicate complex enterprise grid layouts and responsive menus using only raw vanilla CSS and JavaScript.",
    solution:
      "Implemented HP India's structural design using custom flexbox/grid containers, native hover animations, media queries for viewport scalability, and modular JavaScript utilities.",
    role: "Solo Developer — Semantic HTML, CSS Layouts, Interactive Components",
    technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    contributions: [
      "Constructed a pixel-perfect replica of HP India's e-commerce portal utilizing pure semantic HTML5, modern CSS3 (Flexbox & Grid), and modular JavaScript.",
      "Implemented complex interactive UI components: multi-tier mega navigation dropdowns, search overlay drawers, and animated product carousels without heavy frontend frameworks.",
      "Engineered responsive layout architectures scaling smoothly from mobile screens up to ultrawide 4K monitors with zero CSS frameworks.",
      "Optimized DOM rendering performance and image asset delivery to benchmark against enterprise e-commerce standards."
    ],
    features: [
      "Pixel-perfect replication of HP India's e-commerce landing page details",
      "Interactive, responsive navigation menus and search overlays",
      "Dynamic product image sliders and hover carousel layouts",
    ],
    results: "Replicates complex enterprise storefront templates with vanilla web tools.",
    demo: "https://hp-india-clone.vercel.app/",
    source: "https://github.com/RiteshJadhav283/HP-India-Clone.git",
    thumb: "/Projects/HP_India_clone.png",
    color: "#007dbd",
    emoji: "💻",
    featured: true,
  },
  {
    id: "arduinosimulator",
    name: "Arduino Simulator — Interactive Web Emulator",
    shortName: "Arduino Simulator",
    tagline: "Browser-based Arduino simulator using avr8js and Monaco Editor",
    description:
      "This is an interactive web-based Arduino emulator built for an internship technical assessment. It integrates Wokwi's compilation services with Microsoft's Monaco Editor in React, using the avr8js engine to simulate running assembly programs like blinking virtual LEDs.",
    problem:
      "Learning Arduino or running early-stage prototypes usually demands local dev frameworks or physical components.",
    solution:
      "Designed a compiler client using Wokwi APIs to generate hex binaries from Arduino sketches and simulated the output instructions using avr8js to drive virtual UI LEDs.",
    role: "Solo Developer — Compiler integration, emulator loop, editor shell",
    technologies: ["React", "avr8js", "Monaco Editor", "Wokwi API", "Render"],
    contributions: [
      "Engineered web-based Arduino emulator executing C/C++ sketches directly in the browser via avr8js virtual 8-bit AVR CPU.",
      "Integrated Wokwi cloud compilation API to compile Arduino source sketches into AVR hex binary streams in real-time.",
      "Embedded and customized Microsoft Monaco Editor with C++ syntax highlighting, autocomplete, and live error linting.",
      "Built visual interactive circuit breadboard rendering GPIO pin states and dynamic LED blinks driven by cycle-accurate AVR emulation."
    ],
    features: [
      "Dynamic sketch compilation using Wokwi backend services",
      "Real-time instruction emulation loops utilizing avr8js",
      "Embedded Monaco Editor complete with bracket highlight utilities",
      "Dynamic visual hardware board mockup featuring interactive LED outputs",
    ],
    results: "Simulates Arduino execution and LED blinks in the browser.",
    demo: "https://web-based-arduino-simulator.onrender.com/",
    source: "https://github.com/RiteshJadhav283/Web-Based-Arduino-Simulator.git",
    thumb: "/Projects/Arduino_Simulator.png",
    color: "#008184",
    emoji: "🔌",
    featured: true,
  },
];

export const experience = [
  {
    id: "fossee",
    company: "FOSSEE, IIT Bombay",
    shortCompany: "FOSSEE — IIT Bombay",
    role: "Software Development Intern",
    type: "Hybrid",
    dates: "Feb 2026 — Present",
    dateStart: "Feb 2026",
    current: true,
    location: "Mumbai, India",
    logo: "🔬",
    logoImg: "/Experience/FOSSEE.png",
    color: "#1f4fa8",
    description:
      "Contributing to OpenHW Studio, a free open-source browser-based microcontroller simulation platform handling concurrent multi-user sessions with real-time hardware state synchronization.",
    achievements: [
      "Engineered a fully functional ESP32 microcontroller simulation integrated with the platform backend, enabling users to write, upload, and execute embedded firmware entirely in the browser with accurate distributed state management.",
      "Designed and implemented 5+ hardware sensor simulations (DHT22, MQ2 gas sensor, HC-SR04 ultrasonic, raindrop module) with accurate real-world behavior modeling, focusing on simulation reliability and output performance.",
      "Diagnosed and resolved critical bugs across existing hardware components, improving simulation fidelity by debugging edge-case hardware behavior and fixing race conditions in real-time sensor state updates.",
      "Currently leading the complete UI/UX redesign of the platform to enhance developer experience, component discoverability, and accessibility for engineering students.",
    ],
    technologies: ["React", "TypeScript", "Vite", "WebSockets", "ESP32", "C/C++", "Python", "Node.js"],
  },
  {
    id: "coep",
    company: "COEP Technological University",
    shortCompany: "COEP Tech Uni — Virtual Math Labs",
    role: "Software Development Intern",
    type: "Remote",
    dates: "Sep 2025 — Jan 2026",
    dateStart: "Sep 2025",
    current: false,
    location: "Pune, India",
    logo: "🎓",
    logoImg: "/Experience/COEP_Tech_VIrtual_Labs.png",
    color: "#8a2be2",
    description:
      "Worked on the Virtual Math Labs project, engineering automated content generation pipelines and dynamic SVG rendering systems for SSC board exam question banks.",
    achievements: [
      "Engineered automated content generation pipelines using Java (Apache POI) and Python (OpenPyXL), producing 200+ unique SSC board exam questions per batch with parameterized variants via a scalable templating architecture.",
      "Implemented dynamic SVG rendering to programmatically generate geometric diagrams (angles, vectors, lines) adapting in real-time to randomized numerical parameters, with consistent performance across large batches.",
      "Designed randomization algorithms generating mathematically valid distractors with guaranteed non-collision against correct answers; integrated bilingual support (English & Marathi) via Unicode processing.",
    ],
    technologies: ["Java", "Apache POI", "Python", "OpenPyXL", "SVG", "Unicode", "Algorithms"],
  },
];


export const skills = {
  frontend: [
    { name: "React", icon: "⚛️", level: "Expert" },
    { name: "Next.js", icon: "▲", level: "Advanced" },
    { name: "TypeScript", icon: "🔷", level: "Advanced" },
    { name: "JavaScript (ES6+)", icon: "🟨", level: "Expert" },
    { name: "HTML5 & Semantic Web", icon: "🧱", level: "Expert" },
    { name: "CSS3 / Modern Styling", icon: "🎨", level: "Expert" },
    { name: "TailwindCSS", icon: "🌊", level: "Expert" },
    { name: "Redux Toolkit", icon: "🔮", level: "Advanced" },
    { name: "Vite", icon: "⚡", level: "Expert" },
    { name: "WebSockets (Client)", icon: "🔌", level: "Advanced" },
    { name: "Dynamic SVG Rendering", icon: "📐", level: "Advanced" },
    { name: "Responsive UI/UX Design", icon: "📱", level: "Expert" },
  ],
  backend: [
    { name: "Node.js", icon: "🟢", level: "Expert" },
    { name: "Express.js", icon: "🚂", level: "Expert" },
    { name: "RESTful API Design", icon: "🔌", level: "Expert" },
    { name: "WebSockets (Socket.io)", icon: "⚡", level: "Advanced" },
    { name: "Python", icon: "🐍", level: "Advanced" },
    { name: "C / C++", icon: "⚙️", level: "Proficient" },
    { name: "Java", icon: "☕", level: "Proficient" },
    { name: "GraphQL", icon: "◈", level: "Intermediate" },
    { name: "TTL In-Memory Caching", icon: "⏱️", level: "Advanced" },
    { name: "Distributed State Sync", icon: "🔄", level: "Advanced" },
  ],
  embedded: [
    { name: "ESP32 Microcontroller", icon: "🔲", level: "Advanced" },
    { name: "Arduino Architecture", icon: "🔌", level: "Advanced" },
    { name: "avr8js CPU Simulation", icon: "🎛️", level: "Advanced" },
    { name: "Hardware Sensor Modeling", icon: "🌡️", level: "Advanced" },
    { name: "Wokwi Cloud API", icon: "☁️", level: "Advanced" },
    { name: "GPIO & Serial Protocols", icon: "📡", level: "Advanced" },
    { name: "Monaco Code Editor", icon: "💻", level: "Advanced" },
    { name: "Embedded Firmware Dev", icon: "💾", level: "Proficient" },
  ],
  database: [
    { name: "MongoDB & Mongoose", icon: "🍃", level: "Expert" },
    { name: "PostgreSQL", icon: "🐘", level: "Advanced" },
    { name: "MySQL", icon: "🐬", level: "Advanced" },
    { name: "Redis", icon: "🔴", level: "Advanced" },
    { name: "Prisma ORM", icon: "◆", level: "Advanced" },
    { name: "Google Sheets API (DB)", icon: "📊", level: "Expert" },
    { name: "Database Indexing & TTL", icon: "🗄️", level: "Advanced" },
  ],
  aiml: [
    { name: "Reinforcement Learning (RL)", icon: "🧠", level: "Advanced" },
    { name: "Generative AI APIs (Gemini/OpenAI)", icon: "🤖", level: "Expert" },
    { name: "Multimodal OCR Processing", icon: "👁️", level: "Advanced" },
    { name: "Data Structures & Algorithms", icon: "🧮", level: "Advanced" },
    { name: "Headway Optimization Models", icon: "📈", level: "Advanced" },
  ],
  tools: [
    { name: "Git & Version Control", icon: "🌿", level: "Expert" },
    { name: "GitHub / CI Pipelines", icon: "🐙", level: "Expert" },
    { name: "Docker", icon: "🐳", level: "Proficient" },
    { name: "Linux / Shell Scripting", icon: "🐧", level: "Advanced" },
    { name: "Postman API Testing", icon: "📮", level: "Expert" },
    { name: "VS Code", icon: "💻", level: "Expert" },
    { name: "Vercel & Render Cloud", icon: "▲", level: "Expert" },
    { name: "Figma UI Prototyping", icon: "🎭", level: "Advanced" },
    { name: "Apache POI & OpenPyXL", icon: "📄", level: "Advanced" },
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
    `Available commands:\n\n  whoami       — Who is this developer?\n  about        — Developer bio\n  skills       — Technical skill modules\n  projects     — List all projects\n  experience   — Work history\n  contact      — Get in touch\n  coffee       — Important stats\n  sudo hire-me — The most important command\n  neofetch     — System specifications\n  matrix       — Digital code rain\n  cowsay [msg] — Let the cow speak\n  clear        — Clear terminal\n  help         — Show this help`,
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
  { id: "fileexplorer", label: "My Computer", icon: "fileexplorer" },
  { id: "mywork", label: "My Work", icon: "folder" },
  { id: "resume", label: "Resume.pdf", icon: "resume" },
  { id: "about", label: "About Me", icon: "user" },
  { id: "experience", label: "Experience", icon: "briefcase" },
  { id: "skills", label: "Skills", icon: "tools" },
  { id: "contact", label: "Contact", icon: "mail" },
  { id: "notes", label: "Notes", icon: "notes" },
  { id: "notepad", label: "rjPad", icon: "notepad" },
  { id: "paint", label: "rjPaint", icon: "paint" },
  { id: "mediaplayer", label: "rjAMP", icon: "mediaplayer" },
  { id: "terminal", label: "Terminal", icon: "terminal" },
  { id: "trash", label: "Recycle Bin", icon: "trash" },
];

export const startMenuItems = [
  { id: "fileexplorer", label: "My Computer", sub: "Browse files", icon: "fileexplorer" },
  { id: "mywork", label: "My Work", sub: "View Projects", icon: "folder" },
  { id: "resume", label: "Resume.pdf", sub: "Print / View PDF", icon: "resume" },
  { id: "about", label: "About Me", sub: "Who I Am", icon: "user" },
  { id: "experience", label: "Experience", sub: "Work History", icon: "briefcase" },
  { id: "skills", label: "Skills", sub: "Tech Stack", icon: "tools" },
  { id: "contact", label: "Contact", sub: "Get In Touch", icon: "mail" },
  { id: "notepad", label: "Notepad (rjPad)", sub: "Text Editor", icon: "notepad" },
  { id: "paint", label: "rjPaint", sub: "Drawing Brush", icon: "paint" },
  { id: "mediaplayer", label: "rjAMP Player", sub: "Audio Synth Player", icon: "mediaplayer" },
  { id: "terminal", label: "Terminal", sub: "Developer Mode", icon: "terminal" },
  { id: "settings", label: "Settings", sub: "Preferences", icon: "settings" },
];
