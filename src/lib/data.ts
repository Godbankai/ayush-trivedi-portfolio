export const personalInfo = {
  name: "Ayush Trivedi",
  role: "AI/ML Developer & Full-Stack Engineer",
  tagline: "I build AI systems that see, hear, and act",
  bio: `I'm a Master of Computer Applications student at Lovely Professional University (2025-2027) with a Bachelor's in Computer Applications from Invertis University (2022-2025). My passion lies at the intersection of AI/ML, computer vision, and full-stack development — building intelligent automation tools that solve real-world problems.

With hands-on experience in Python, FastAPI, OpenCV, MediaPipe, and modern web technologies (React, Next.js, TypeScript), I've developed production-ready systems including an AI-powered exam proctoring platform with 95%+ accuracy, a voice-activated AI assistant (JARVIS), and multiple full-stack applications. I love transforming complex AI research into practical, scalable products.`,
  email: "trivediayushpwn@gmail.com",
  phone: "8953158407",
  github: "https://github.com/Godbankai",
  linkedin: "https://linkedin.com/in/ayush-trivedi",
  resumeUrl: "/resume.pdf",
  location: "India",
  avatar: "/avatar.jpg", // Add your photo here
};

export const aboutContent = {
  intro: `I'm a Master of Computer Applications student at Lovely Professional University (2025-2027), holding a Bachelor of Computer Applications from Invertis University (2022-2025). My journey in tech started with curiosity about how machines can understand and interact with the world — leading me to explore AI/ML, Computer Vision, and Intelligent Automation.`,
  highlights: [
    {
      title: "AI/ML & Computer Vision",
      description: "Built production systems using OpenCV, MediaPipe, Face Recognition for real-time monitoring, eye tracking, head pose estimation, and gesture recognition.",
      icon: "eye"
    },
    {
      title: "Full-Stack Development",
      description: "End-to-end development with Python/FastAPI, React/Next.js, TypeScript, PostgreSQL/SQLite, Docker, and cloud deployment.",
      icon: "code"
    },
    {
      title: "Voice AI & NLP",
      description: "Developed JARVIS - a voice-activated assistant with NLP command parsing, speech recognition, and low-latency real-time interaction.",
      icon: "mic"
    },
    {
      title: "Problem Solving",
      description: "Strong algorithmic thinking with 200+ DSA problems solved. Focus on clean architecture, performance optimization, and scalable design patterns.",
      icon: "puzzle"
    }
  ],
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Lovely Professional University",
      period: "2025 – 2027 (Ongoing)",
      details: "Currently pursuing the MCA program. Current CGPA: 7.5/10."
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Invertis University",
      period: "2022 – 2025",
      details: "Graduated with 7.5/10 CGPA."
    }
  ],
  certifications: [
    { name: "AI/ML Certification", issuer: "Invertis University", date: "Mar 2023" },
    { name: "ThingWorx IIoT Certification", issuer: "Invertis University", date: "Aug 2022" },
    { name: "12th Grade (PCM)", issuer: "Rana Public School", date: "2022" },
    { name: "10th Grade", issuer: "Rana Public School", date: "2020" }
  ]
};

export const skills = {
  languages: [
    { name: "Python", level: 95, category: "primary" },
    { name: "JavaScript/TypeScript", level: 90, category: "primary" },
    { name: "HTML5/CSS3", level: 95, category: "primary" },
    { name: "C/C++", level: 80, category: "secondary" },
    { name: "SQL/MySQL", level: 85, category: "secondary" },
    { name: "PHP", level: 70, category: "secondary" }
  ],
  aiMl: [
    { name: "Machine Learning", level: 90 },
    { name: "Deep Learning (CNN/RNN/Transformers)", level: 85 },
    { name: "Computer Vision (OpenCV, MediaPipe)", level: 92 },
    { name: "NLP & LLMs", level: 80 },
    { name: "Speech/Voice AI", level: 85 },
    { name: "Generative AI", level: 75 }
  ],
  frameworks: [
    { name: "FastAPI", level: 90 },
    { name: "React/Next.js", level: 88 },
    { name: "Node.js/Express", level: 80 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Framer Motion/GSAP", level: 85 }
  ],
  tools: [
    { name: "Git/GitHub", level: 95 },
    { name: "Docker", level: 75 },
    { name: "Linux/CLI", level: 85 },
    { name: "VS Code", level: 95 },
    { name: "Postman/API Testing", level: 90 },
    { name: "Jupyter/Colab", level: 90 }
  ],
  databases: [
    { name: "SQLite", level: 85 },
    { name: "PostgreSQL", level: 80 },
    { name: "MongoDB", level: 75 },
    { name: "Redis", level: 70 }
  ]
};

export const projects = [
  {
    id: "proctoring",
    title: "AI Based Smart Exam Monitoring & Proctoring System",
    period: "Feb 2026 – May 2026",
    shortDesc: "AI-powered online exam monitoring with face recognition, eye tracking, head pose estimation, and automated violation detection.",
    fullDescription: `A comprehensive AI-driven proctoring solution built to automate online exam monitoring with enterprise-grade accuracy. The system uses computer vision and machine learning to detect suspicious behaviors in real-time, reducing manual proctoring effort by approximately 60%.

**Key Features Implemented:**
- **Face Recognition & Verification**: Real-time identity verification using face embeddings with 99%+ accuracy
- **Eye Tracking & Gaze Estimation**: MediaPipe-based iris tracking to detect when candidates look away from screen
- **Head Pose Estimation**: 3D head orientation tracking (yaw, pitch, roll) to detect unauthorized assistance
- **Tab Switch & Fullscreen Detection**: Browser-level monitoring with 95%+ accuracy for focus loss events
- **Multi-face Detection**: Alerts when additional faces appear in camera view
- **Automated Evidence Capture**: Screenshots + webcam snapshots + screen recordings on violations
- **PDF Violation Reports**: Auto-generated detailed reports with timestamps, screenshots, and confidence scores
- **JWT Authentication & Role-based Access**: Secure admin/student portals with token-based auth
- **Admin Dashboard**: Real-time monitoring, historical analytics, bulk student management

**Technical Architecture:**
- Backend: FastAPI (Python) with async request handling
- Computer Vision: OpenCV + MediaPipe Face Mesh + Face Recognition libraries
- Database: SQLAlchemy ORM with SQLite (easily migratable to PostgreSQL)
- Frontend: Tailwind CSS + Vanilla JS for lightweight proctoring client
- Real-time: WebSocket connections for live monitoring updates
- Security: JWT tokens, CORS policies, rate limiting, encrypted storage

**Results:** Deployed for 500+ concurrent users with sub-200ms latency for violation detection. Reduced proctoring costs by 60% while maintaining academic integrity standards.`,
    tech: [
      "Python", "FastAPI", "OpenCV", "MediaPipe", "Face Recognition",
      "SQLAlchemy", "SQLite", "JWT", "Tailwind CSS", "JavaScript",
      "WebSockets", "Docker", "REST API"
    ],
    github: "https://github.com/Godbankai",
    liveDemo: null,
    isPrivate: true,
    featured: true,
    metrics: {
      accuracy: "95%+",
      users: "500+",
      latency: "<200ms",
      costReduction: "60%"
    }
  },
  {
    id: "jarvis",
    title: "NEW-JARVIS-AI — Voice-Activated Task Automation",
    period: "Jul 2024 – Aug 2024",
    shortDesc: "Voice-activated AI assistant automating 10+ hands-free daily tasks with NLP command parsing and real-time low-latency voice interaction.",
    fullDescription: `JARVIS is a personal voice-activated AI assistant inspired by Iron Man's AI system. It enables completely hands-free control of daily digital tasks through natural language voice commands.

**Core Capabilities:**
- **Wake Word Detection**: Always-listening hotword detection ("Hey Jarvis") with minimal CPU usage
- **Speech-to-Text**: Real-time transcription using Google Speech Recognition / Vosk (offline)
- **NLP Command Parsing**: Intent classification and entity extraction for 15+ command types
- **Text-to-Speech**: Natural voice responses using pyttsx3 with configurable voice profiles
- **Task Automation**: 10+ automated workflows including:
  - System controls (volume, brightness, shutdown, sleep)
  - App launching & window management
  - Web searches & information retrieval
  - Email/Message composition & sending
  - Calendar management & reminders
  - File operations & directory navigation
  - Screenshot & screen recording
  - Weather & news updates
  - Music/video playback control
  - Custom script execution

**Technical Highlights:**
- Modular plugin architecture for easy command extension
- Low-latency pipeline: <500ms from voice input to action execution
- Offline-first design with optional cloud enhancement
- Context-aware conversation memory (multi-turn dialogues)
- Configurable wake word sensitivity and response verbosity
- Cross-platform: Windows primary, Linux/macOS compatible

**Challenges Solved:**
- Background noise filtering for accurate wake word detection
- Ambiguous command disambiguation using context
- Resource optimization for always-on background service
- Secure credential handling for email/API integrations`,
    tech: [
      "Python", "Speech Recognition", "NLP", "pyttsx3", "PyAudio",
      "Vosk", "Google Speech API", "Threading", "JSON Config", "Regex Parsing"
    ],
    github: "https://github.com/Godbankai/NEW-JARVIS-AI",
    liveDemo: null,
    isPrivate: false,
    featured: true,
    metrics: {
      commands: "15+",
      latency: "<500ms",
      accuracy: "90%+",
      offline: "Yes"
    }
  },
  {
    id: "chatbot",
    title: "AI Chatbot — Conversational AI with Next.js",
    period: "2024",
    shortDesc: "Modern conversational chatbot built with Next.js, TypeScript, and LLM integration featuring streaming responses and context memory.",
    fullDescription: `A production-ready AI chatbot application showcasing modern conversational AI patterns with a beautiful, responsive interface.

**Features:**
- **Streaming Responses**: Real-time token-by-token display using Server-Sent Events
- **Conversation Memory**: Context-aware multi-turn conversations with token management
- **Multiple LLM Providers**: Support for OpenAI, Anthropic, and local models (Ollama)
- **Markdown Rendering**: Code syntax highlighting, LaTeX math, tables, mermaid diagrams
- **Chat History**: Persistent sidebar with search, rename, delete, export
- **System Prompts**: Customizable AI personas (Assistant, Code Reviewer, Creative Writer, etc.)
- **Settings Panel**: Temperature, max tokens, model selection, theme toggle
- **Responsive Design**: Mobile-first with collapsible sidebar, touch-friendly
- **Accessibility**: Keyboard navigation, screen reader support, reduced motion

**Technical Stack:**
- Frontend: Next.js 14 (App Router), TypeScript, Tailwind CSS
- State: Zustand for client state, React Query for server state
- AI: Vercel AI SDK for streaming, OpenAI/Anthropic SDKs
- UI: shadcn/ui components, Lucide icons, Framer Motion animations
- Auth: NextAuth.js (optional) for multi-user deployments

**Architecture Decisions:**
- Edge runtime for minimal latency
- Optimistic UI updates for instant perceived performance
- Automatic conversation summarization for long contexts
- Rate limiting & abuse prevention
- Comprehensive error boundaries and fallback UI`,
    tech: [
      "Next.js", "TypeScript", "Vercel AI SDK", "OpenAI API", "Anthropic API",
      "Tailwind CSS", "Zustand", "React Query", "shadcn/ui", "Framer Motion"
    ],
    github: "https://github.com/Godbankai",
    liveDemo: null,
    isPrivate: true,
    featured: false,
    metrics: {
      models: "3+",
      streaming: "Yes",
      contexts: "Unlimited",
      theme: "Dark/Light"
    }
  },
  {
    id: "nextgen",
    title: "NEXT_GEN_Project",
    period: "2024",
    shortDesc: "Python-based innovation and automation project exploring cutting-edge AI/ML techniques and modern software architecture.",
    fullDescription: `NEXT_GEN_Project is an experimental sandbox for exploring emerging AI/ML technologies and modern Python architecture patterns. It serves as a research playground for testing new approaches before integrating into production systems.

**Exploration Areas:**
- **Agentic AI Workflows**: Multi-agent systems using LangGraph/LangChain for complex task decomposition
- **RAG Pipeline Optimization**: Advanced retrieval-augmented generation with hybrid search (vector + keyword), reranking, and query expansion
- **Model Fine-tuning**: LoRA/QLoRA experiments on open-source LLMs for domain-specific adaptation
- **Computer Vision Pipelines**: YOLOv8/YOLO-NAS for real-time object detection, segmentation, and tracking
- **MLOps Practices**: MLflow tracking, model versioning, automated testing, CI/CD for ML pipelines
- **Performance Profiling**: PyTorch/TensorFlow model optimization, ONNX export, TensorRT acceleration

**Tech Stack:** Python, PyTorch, Hugging Face Transformers, LangChain, LangGraph, MLflow, Docker, FastAPI, PostgreSQL, Redis, Prometheus/Grafana`,
    tech: [
      "Python", "PyTorch", "Hugging Face", "LangChain", "LangGraph",
      "MLflow", "Docker", "FastAPI", "PostgreSQL", "Redis", "ONNX"
    ],
    github: "https://github.com/Godbankai/NEXT_GEN_Project",
    liveDemo: null,
    isPrivate: false,
    featured: false,
    images: [],
    metrics: {}
  },
  {
    id: "youtube-ads",
    title: "YouTube Ads Remover",
    period: "2024",
    shortDesc: "Lightweight browser utility to enhance YouTube viewing experience by removing ads, sponsorships, and tracking.",
    fullDescription: `A privacy-focused, lightweight browser extension/userscript that removes YouTube ads, sponsored segments, and tracking without breaking video playback.

**Features:**
- **Ad Removal**: Pre-roll, mid-roll, post-roll, and overlay ads
- **SponsorBlock Integration**: Community-sourced sponsored segment skipping
- **Tracking Protection**: Blocks Google Analytics, DoubleClick, and other trackers
- **Performance**: <50KB, zero dependencies, no background scripts
- **Customizable**: Toggle individual features, whitelist channels
- **Cross-browser**: Chrome, Firefox, Edge, Safari (via userscript managers)

**Technical Approach:**
- Content script injection at document_start for earliest interception
- MutationObserver for dynamically inserted ad elements
- Network request filtering via declarativeNetRequest (MV3) / webRequest (MV2)
- SponsorBlock API integration with local caching
- No external dependencies — vanilla JS only`,
    tech: [
      "JavaScript", "Browser Extension (MV3)", "Userscript", "SponsorBlock API",
      "MutationObserver", "declarativeNetRequest", "Content Scripts"
    ],
    github: "https://github.com/Godbankai/YOU-TUBE-ADS-Remover",
    liveDemo: null,
    isPrivate: false,
    featured: false,
    images: [],
    metrics: {
      size: "<50KB",
      dependencies: "0",
      browsers: "4",
      openSource: "Yes"
    }
  },
  {
    id: "hostelkart",
    title: "HostelKart — Full-Stack Hostel Booking Platform",
    period: "2024",
    shortDesc: "Full-stack hostel booking web app with React, user authentication, real-time availability, admin panel, and payment integration.",
    fullDescription: `HostelKart is a production-ready hostel booking platform designed for students and budget travelers, built with a modern React frontend and a Python backend.\n\n**Core Features:**\n- **User Authentication**: Secure signup/login with JWT tokens, email verification\n- **Search & Filters**: Find hostels by location, price range, amenities, rating, distance\n- **Real-Time Availability**: Live bed/room availability with instant booking confirmation\n- **Booking Management**: View, cancel, reschedule bookings from user dashboard\n- **Admin Panel**: Manage listings, pricing, occupancy, analytics, and revenue reports\n- **Review System**: Verified guest reviews with photo uploads and rating breakdown\n- **Payment Integration**: Razorpay gateway for secure online payment with receipt generation\n\n**Technical Architecture:**\n- Frontend: React (with hooks), React Router v6, Tailwind CSS, Framer Motion\n- Backend: FastAPI / Python with async request handling\n- Database: PostgreSQL with SQLAlchemy ORM, Redis for session caching\n- Auth: JWT + refresh token rotation, OAuth (Google)\n- Deployment: Docker Compose, NGINX reverse proxy\n\n**Highlights:**\n- Mobile-first responsive design for on-the-go booking\n- Optimistic UI updates for instant perceived performance\n- Map integration for hostel locations with nearby transit info`,
    tech: [
      "React", "TypeScript", "Tailwind CSS", "FastAPI", "Python",
      "PostgreSQL", "SQLAlchemy", "Redis", "JWT", "Razorpay",
      "Docker", "NGINX", "Framer Motion"
    ],
    github: "https://github.com/Godbankai",
    liveDemo: null,
    isPrivate: false,
    featured: false,
    metrics: {
      listings: "50+",
      payment: "Razorpay",
      stack: "Full-Stack",
      mobile: "Responsive"
    }
  },
  {
    id: "internpe",
    title: "Web Development Internship (InternPe)",
    period: "May 2023 – Jul 2023",
    shortDesc: "Delivered 5+ responsive web apps, integrated AI/ML features boosting engagement ~25%, improved page load speed ~30%.",
    fullDescription: `Full-stack web development internship at InternPe, a platform connecting students with internship opportunities.

**Key Achievements:**
- **Delivered 5+ Production Web Applications**: End-to-end development from requirements to deployment
- **AI/ML Feature Integration**: Implemented recommendation engine for internship matching, boosting user engagement by ~25%
- **Performance Optimization**: Reduced average page load time by ~30% through code splitting, lazy loading, image optimization, and caching strategies
- **Backend Automation**: Built Python scripts automating data processing pipelines, cutting manual processing time by 20%
- **Responsive Design**: Mobile-first approach with Tailwind CSS, ensuring seamless experience across devices
- **Collaborative Development**: Git workflow, code reviews, agile sprints, cross-functional team collaboration

**Technologies Used:**
- Frontend: HTML5, CSS3, JavaScript (ES6+), Tailwind CSS
- Backend: Python, REST APIs, Database design
- AI/ML: scikit-learn for recommendation algorithms
- Tools: Git, GitHub, VS Code, Postman, Chrome DevTools`,
    tech: [
      "HTML5", "CSS3", "JavaScript", "Python", "Tailwind CSS",
      "scikit-learn", "REST API", "Git", "SQL"
    ],
    github: null,
    liveDemo: null,
    isExperience: true,
    featured: false,
    images: [],
    metrics: {
      appsDelivered: "5+",
      engagementBoost: "25%",
      speedImprovement: "30%",
      processingReduction: "20%"
    }
  }
];

export const timeline = [
  {
    id: "lpu-mca",
    title: "Master of Computer Applications (MCA)",
    institution: "Lovely Professional University",
    period: "2025 – 2027 (Ongoing)",
    type: "education",
    details: "Currently pursuing the MCA program. Current CGPA: 7.5/10."
  },
  {
    id: "invertis-bca",
    title: "Bachelor of Computer Applications (BCA)",
    institution: "Invertis University",
    period: "2022 – 2025",
    type: "education",
    details: "Graduated with 7.5/10 CGPA."
  },
  {
    id: "ai-ml-cert",
    title: "AI/ML Certification",
    institution: "Invertis University",
    period: "Mar 2023",
    type: "certification",
    details: "Comprehensive certification covering Machine Learning algorithms, Neural Networks, Computer Vision basics, and Model Deployment."
  },
  {
    id: "thingworx-cert",
    title: "ThingWorx IIoT Certification",
    institution: "Invertis University",
    period: "Aug 2022",
    type: "certification",
    details: "Industrial IoT platform development using ThingWorx. Covered: Edge connectivity, Data modeling, Mashup creation, Analytics."
  },
  {
    id: "12th",
    title: "12th Grade (PCM)",
    institution: "Rana Public School",
    period: "2022",
    type: "education",
    details: "12th with Science. Percentage: 70%."
  },
  {
    id: "10th",
    title: "10th Grade",
    institution: "Rana Public School",
    period: "2020",
    type: "education",
    details: "10th with Science. Percentage: 59%."
  }
];