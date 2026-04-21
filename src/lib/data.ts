export const PERSONAL = {
  name: "Prashant Dubey",
  firstName: "Prashant",
  role: "Full Stack Developer",
  roleAlt: "AI/ML Engineer",
  tagline: "I build systems that scale, models that think, and products that ship.",
  bio: `Third-year CSE student at Central University of Jharkhand — not waiting to graduate to build real things.
I engineer full-stack systems with Java & Spring Boot backends, React frontends, and AI pipelines that go beyond 
Jupyter notebooks. I think in distributed systems, design for failure, and ship features that matter.`,
  education: "B.Tech CSE (3rd Year) · Central University of Jharkhand",
  email: "prashantdubey@example.com",
  links: {
    github: "https://github.com/prashantdubeypng",
    linkedin: "https://linkedin.com/in/21prashant",
    kaggle: "https://www.kaggle.com/prashantdubey2107",
    leetcode: "https://leetcode.com/u/prashantdubeyPD/",
  },
  githubUsername: "prashantdubeypng",
  resumeUrl: "/resume.pdf",
};

export const TECH_STACK = {
  Languages: [
    { name: "Java",       icon: "Jv" },
    { name: "Python",     icon: "Py" },
    { name: "TypeScript", icon: "TS" },
    { name: "JavaScript", icon: "JS" },
    { name: "C/C++",      icon: "C+" },
    { name: "SQL",        icon: "SQ" },
  ],
  Backend: [
    { name: "Spring Boot",  icon: "SB" },
    { name: "Node.js",      icon: "No" },
    { name: "Express.js",   icon: "Ex" },
    { name: "REST APIs",    icon: "RE" },
    { name: "WebSocket",    icon: "WS" },
    { name: "WebRTC",       icon: "Rc" },
  ],
  Frontend: [
    { name: "React.js",    icon: "Rx" },
    { name: "Next.js",     icon: "Nx" },
    { name: "Tailwind CSS",icon: "Tw" },
    { name: "HTML/CSS",    icon: "H5" },
  ],
  "AI / ML": [
    { name: "PyTorch",     icon: "PT" },
    { name: "scikit-learn",icon: "SK" },
    { name: "Pandas",      icon: "Pd" },
    { name: "NumPy",       icon: "Np" },
    { name: "LangChain",   icon: "LC" },
    { name: "OpenCV",      icon: "CV" },
  ],
  Databases: [
    { name: "PostgreSQL",  icon: "PG" },
    { name: "MongoDB",     icon: "MG" },
    { name: "Redis",       icon: "Rd" },
    { name: "MySQL",       icon: "My" },
  ],
  DevOps: [
    { name: "Docker",          icon: "Do" },
    { name: "Kubernetes",      icon: "K8" },
    { name: "GitHub Actions",  icon: "GA" },
    { name: "Nginx",           icon: "Ng" },
    { name: "Linux",           icon: "Lx" },
  ],
};


export const HIGHLIGHTED_PROJECTS = [
  {
    id: "videoStreamingApp",
    name: "VideoStream Platform",
    repoName: "videoStreamingApp",
    description:
      "Production-grade video streaming backend built with Java & Spring Boot. Implements adaptive bitrate delivery, chunked uploads, distributed processing queue, and CDN-ready architecture. Handles concurrent streams with Redis-backed session management.",
    tags: ["Backend", "Systems", "Java"],
    tech: ["Java", "Spring Boot", "Redis", "PostgreSQL", "Docker"],
    featured: true,
    category: "backend",
    highlight: "Distributed Architecture",
  },
  {
    id: "metaverse",
    name: "Metaverse — Real-Time Space",
    repoName: "metaverse",
    description:
      "Real-time collaborative virtual space with WebRTC peer-to-peer video, WebSocket-powered spatial awareness, and physics-based avatar movement. Supports 50+ concurrent users per room with STUN/TURN server orchestration.",
    tags: ["Fullstack", "Real-time", "WebRTC"],
    tech: ["Node.js", "WebSocket", "WebRTC", "React", "Canvas API"],
    featured: true,
    category: "fullstack",
    highlight: "Real-time Systems",
  },
  {
    id: "NeuralNetworkfromscratch",
    name: "Neural Network from Scratch",
    repoName: "NeuralNetworkfromscratch",
    description:
      "Multi-layer neural network implemented with raw NumPy — no ML frameworks. Features forward/backward propagation, multiple activation functions, gradient descent variants, and batch normalization. Achieves 97%+ on MNIST.",
    tags: ["AI/ML", "Research", "Python"],
    tech: ["Python", "NumPy", "Mathematics", "Matplotlib"],
    featured: true,
    category: "ai",
    highlight: "ML Fundamentals",
  },
  {
    id: "captcha-less-bot-detection",
    name: "Captcha-less Bot Detection",
    repoName: "captcha-less-bot-detection",
    description:
      "ML-powered behavioral biometrics system that detects bots without friction. Analyzes mouse dynamics, keystroke patterns, and interaction entropy. Trained on synthetic + real behavioral datasets. 94% precision with <2% false-positive rate.",
    tags: ["AI/ML", "Security", "Backend"],
    tech: ["Python", "scikit-learn", "Flask", "JavaScript", "Redis"],
    featured: true,
    category: "ai",
    highlight: "Applied ML",
  },
  {
    id: "CSVAnalyzer",
    name: "CSV Analyzer — AI Data Agent",
    repoName: "CSVAnalyzer",
    description:
      "Natural language data analysis tool. Upload any CSV, ask questions in plain English, get automated insights, visualizations, and statistical summaries. Powered by LangChain + OpenAI with a custom data pipeline.",
    tags: ["AI/ML", "Fullstack", "LLM"],
    tech: ["Python", "LangChain", "Pandas", "React", "FastAPI"],
    featured: false,
    category: "ai",
    highlight: "LLM Agent",
  },
  {
    id: "synapse",
    name: "Synapse — AI Task Platform",
    repoName: "Synapse",
    description:
      "Production-ready AI task processing platform with async job queue, real-time status tracking, containerized microservices, and a GitOps deployment pipeline. Built with MERN stack, Python workers, Redis, and Argo CD.",
    tags: ["Fullstack", "DevOps", "AI/ML"],
    tech: ["Node.js", "React", "Python", "Redis", "Docker", "Kubernetes"],
    featured: false,
    category: "fullstack",
    highlight: "Platform Engineering",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Pull Shark × 2",
    description: "Opened pull requests that got merged — repeatedly",
    icon: "🦈",
    color: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/30",
  },
  {
    title: "YOLO",
    description: "Merged a pull request without a review — shipped it",
    icon: "🎯",
    color: "from-purple-500/20 to-pink-500/20",
    border: "border-purple-500/30",
  },
  {
    title: "Quickdraw",
    description: "Closed an issue or PR within 5 minutes of opening",
    icon: "⚡",
    color: "from-yellow-500/20 to-orange-500/20",
    border: "border-yellow-500/30",
  },
  {
    title: "Pair Extraordinaire",
    description: "Co-authored commits on merged pull requests",
    icon: "🤝",
    color: "from-green-500/20 to-teal-500/20",
    border: "border-green-500/30",
  },
];

export const EXPERIENCE = [
  {
    company: "PALANAM",
    role: "Full Stack Developer Intern",
    period: "2024",
    type: "Fintech",
    description:
      "Built and shipped features for a fintech platform — payment flows, transaction dashboards, and API integrations. Worked in an agile team, delivered under deadlines.",
    tech: ["React", "Node.js", "PostgreSQL", "REST APIs"],
    highlight: "Fintech / Startup",
  },
];

export const SYSTEM_DESIGN_SKILLS = [
  {
    title: "Rate Limiting",
    description: "Token bucket & sliding window algorithms with Redis. Implemented at API Gateway layer with per-user and per-route granularity.",
    icon: "🚦",
  },
  {
    title: "Distributed Systems",
    description: "Consistency models, CAP theorem trade-offs, event-driven architectures with message queues. Designed for horizontal scaling.",
    icon: "🌐",
  },
  {
    title: "Microservices",
    description: "Service decomposition, inter-service communication (gRPC/REST), circuit breakers, and distributed tracing patterns.",
    icon: "🔧",
  },
  {
    title: "Caching Strategy",
    description: "Multi-layer caching with Redis. Cache invalidation strategies, TTL management, and cache-aside patterns for high-throughput systems.",
    icon: "⚡",
  },
  {
    title: "System Design",
    description: "End-to-end architecture design — from load balancers to database sharding. Think in terms of bottlenecks, SLAs, and failure modes.",
    icon: "📐",
  },
  {
    title: "Real-time Systems",
    description: "WebSocket server design, WebRTC signaling architecture, and event streaming with pub/sub patterns at scale.",
    icon: "📡",
  },
];
