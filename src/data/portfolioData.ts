export interface FlowNode {
  id: string;
  label: string;
}

export interface FlowGraphData {
  nodes: FlowNode[];
  edges: [string, string][];
  caption: string;
}

export interface Project {
  id: string;
  num: string;
  featured?: boolean;
  category: string;
  status: string;
  name: string;
  shortName: string;
  subtitle?: string;
  image: string;
  problem: string;
  description: string;
  highlights?: string[];
  decisions?: string[];
  tags: string[];
  github: string;
  demo?: string;
  flow?: FlowGraphData;
}

export interface EducationItem {
  id: string;
  side: 'left' | 'right';
  degree: string;
  institution: string;
  period: string;
  stage: string | null;
  cgpa: number | null;
  scoreLabel?: string;
  scoreValue?: string;
  highlights: string[];
  coursework: string[];
}

export type SkillEvidence = 'project' | 'coursework' | 'certification' | 'learning';

export interface SkillItem {
  name: string;
  usedIn: string[];
  evidence: SkillEvidence;
  highlight?: boolean;
}

export interface SkillCategory {
  id: number;
  label: string;
  title: string;
  desc: string;
  skills: SkillItem[];
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  description: string;
}

export interface PersonalInfo {
  name: string;
  firstNameLine: string;
  lastNameLine: string;
  greeting: string;
  title: string;
  email: string;
  github: string;
  githubUsername: string;
  linkedin: string;
  resumePath: string;
  heroImage: string;
  availability: string;
  timezone: string;
  bio: string;
  heroRoleLine: string;
  roles: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  footerSummary: string;
}

export interface SiteMeta {
  brandLeft: string;
  brandRight: string;
  monogram: string;
  year: number;
  canonical: string;
}

export const siteMeta: SiteMeta = {
  brandLeft: 'Portfolio — 2026',
  brandRight: 'AI Engineering',
  monogram: 'JSV',
  year: 2026,
  canonical: 'https://jayasrivardhansamgoju.github.io/',
};

export const personalInfo: PersonalInfo = {
  name: 'Jaya Sri Vardhan Samgoju',
  firstNameLine: 'Jaya Sri Vardhan',
  lastNameLine: 'Samgoju',
  greeting: "Hello, I'm",
  title: 'AI Engineer',
  email: 'srivardhansamgoju@gmail.com',
  github: 'https://github.com/JayaSriVardhanSamgoju',
  githubUsername: 'JayaSriVardhanSamgoju',
  linkedin: 'https://www.linkedin.com/in/jaya-sri-vardhan-samgoju/',
  resumePath: '/resume.pdf',
  heroImage: '/assets/hero_portrait.webp',
  availability: 'Open to AI/ML/GenAI internships · India',
  timezone: 'Asia/Kolkata',
  bio: 'Computer Science and Engineering undergraduate at RGUKT, Ongole. I build evidence-grounded RAG pipelines, controlled tool-calling LLM systems, and practical ML backends with Python, FastAPI, PostgreSQL, React, and Docker.',
  heroRoleLine: 'AI Engineer • GenAI & Agentic Systems',
  roles: ['AI Engineer', 'Data Scientist', 'ML Engineer', 'Agentic AI & LLM Systems'],
  ctaPrimary: 'View My Work',
  ctaSecondary: 'Resume (PDF)',
  footerSummary: 'B.Tech CSE, RGUKT Ongole · AI Engineering, RAG & ML Systems',
};

export const aboutContent = {
  index: '01',
  label: 'About',
  heading: 'Engineering intelligent systems with purpose',
  italicWord: 'purpose',
  intro:
    'B.Tech CSE undergraduate building grounded multi-agent AI systems, retrieval engines, and ML backends.',
  paragraphs: [
    'I am a Computer Science and Engineering undergraduate at RGUKT, Ongole (CGPA 9.1/10). My work spans full-stack web applications and applied machine learning pipelines from backend APIs through automated validation.',
    'On the backend I work with Python, FastAPI, PostgreSQL, Docker, and Server-Sent Events (SSE), paired with React, Next.js, and TypeScript on the frontend.',
    'Across SynoptiQ, IncidentLens, CloudPulse AI, Real-Time Industrial Equipment Failure Detection, and VisionixAI, I focus on hybrid retrieval (FAISS + BM25 + CrossEncoder reranking), deterministic RCA anchors, streaming anomaly detection, and grounding guardrails.',
  ],
};

export const projectsContent = {
  index: '02',
  label: 'Selected work',
  heading: 'Projects that solve real engineering problems',
  italicWord: 'engineering',
  intro:
    'Flagship agentic RAG and incident analysis platforms, alongside applied ML and computer vision systems built end to end.',
};

export const projectsData: Project[] = [
  {
    id: 'synoptiq',
    num: '01',
    featured: true,
    category: 'Agentic RAG',
    status: 'Completed',
    name: 'SynoptiQ — AI Document Intelligence with Agentic RAG',
    shortName: 'SynoptiQ',
    subtitle: 'AI Document Intelligence with Agentic RAG',
    image: '/assets/projects/SynoptiQ.webp',
    problem:
      'Single-prompt RAG pipelines break down on multi-step document queries, leak sensitive data without guardrails, and provide no verification or chunk-level citation traceability.',
    description:
      'Multi-agent Retrieval-Augmented Generation platform for uploading and querying PDF, DOCX, and TXT files. A LangGraph state machine coordinates Planner, Retriever, Synthesizer, and Verifier agents over hybrid retrieval (FAISS dense vectors, BM25 lexical search, and CrossEncoder ms-marco-MiniLM-L-6-v2 reranking), backed by FastAPI, input/output guardrails, JWT + RBAC auth, and SSE streaming to a Next.js 14 frontend.',
    highlights: [
      'LangGraph multi-agent workflow: Planner -> Retriever -> Synthesizer -> Verifier',
      'Three-stage hybrid retrieval: FAISS IndexFlatL2 dense search, BM25Okapi lexical search, and CrossEncoder reranking',
      'Rule-based input/output guardrails for prompt injection, jailbreak, and secret leakage filtering',
      'JWT + RBAC auth (Admin, Researcher, Viewer), chunk-ID citations, confidence scoring, and SSE streaming UI',
    ],
    decisions: [
      'Combined FAISS dense search with BM25 lexical retrieval and CrossEncoder reranking so exact technical terms and semantic queries both surface reliably',
      'Added a dedicated Verifier agent and output guardrail gate to validate groundedness before returning answers',
    ],
    tags: [
      'Python',
      'FastAPI',
      'LangGraph',
      'LangChain',
      'FAISS',
      'BM25',
      'CrossEncoder Reranking',
      'Groq',
      'Next.js 14',
      'TypeScript',
    ],
    github: 'https://github.com/JayaSriVardhanSamgoju/Agentic-Document-Intelligence-Engine',
    flow: {
      nodes: [
        { id: 'q', label: 'Query' },
        { id: 'ig', label: 'Input\nGuardrails' },
        { id: 'plan', label: 'Planner\nAgent' },
        { id: 'ret', label: 'FAISS + BM25\nRetrieval' },
        { id: 'rerank', label: 'CrossEncoder\nRerank' },
        { id: 'syn', label: 'Synthesizer\nAgent' },
        { id: 'ver', label: 'Verifier &\nOut Guardrails' },
      ],
      edges: [
        ['q', 'ig'],
        ['ig', 'plan'],
        ['plan', 'ret'],
        ['ret', 'rerank'],
        ['rerank', 'syn'],
        ['syn', 'ver'],
      ],
      caption: 'Verified directly from Agentic-Document-Intelligence-Engine README.',
    },
  },
  {
    id: 'incidentlens',
    num: '02',
    featured: true,
    category: 'Agentic Investigation',
    status: 'v1.7 · Active',
    name: 'IncidentLens — Evidence-Driven Incident Investigation Platform',
    shortName: 'IncidentLens',
    subtitle: 'Evidence-Driven RCA & Controlled Tool Calling Platform',
    image: '/assets/projects/incidentlens.webp',
    problem:
      'Unconstrained LLM incident assistants can hallucinate root causes, run unsafe queries, or loop indefinitely when inspecting logs, metrics, and deployments.',
    description:
      'Evidence-driven incident investigation platform combining deterministic Root Cause Analysis (RCA), semantic historical retrieval with local CPU SentenceTransformer embeddings (all-MiniLM-L6-v2), LLM-assisted synthesis, and Controlled Tool Calling (v1.7). A central read-only ToolRegistry exposes get_logs, get_metrics, get_deployments, get_incident, and search_historical_incidents inside strict async timeouts and a MAX_TOOL_STEPS = 4 boundary.',
    highlights: [
      'Typed read-only ToolRegistry + ToolExecutor with timeout, output-size limits, and sanitization',
      'Local CPU SentenceTransformer (all-MiniLM-L6-v2) historical incident retrieval with mock fallback',
      'InvestigationSynthesisValidator checking grounding, hallucination, and injection resistance',
      'PostgreSQL persistence via SQLAlchemy + deterministic synthetic telemetry scenarios',
    ],
    decisions: [
      'Separated deterministic RCA evidence scoring from LLM narrative synthesis so core findings remain reproducible',
      'Bounded autonomous tool calls at MAX_TOOL_STEPS = 4 with explicit Pydantic schemas instead of free-form code execution',
      'Included retrieval, LLM grounding, and tool-calling evaluation harnesses directly inside app/evaluation/',
    ],
    tags: [
      'FastAPI',
      'Python',
      'PostgreSQL',
      'SentenceTransformers',
      'Controlled Tool Calling',
      'Pydantic',
      'Pytest',
    ],
    github: 'https://github.com/JayaSriVardhanSamgoju/IncidentLens',
    flow: {
      nodes: [
        { id: 'inc', label: 'Incident' },
        { id: 'rca', label: 'Deterministic\nRCA' },
        { id: 'orch', label: 'Tool Orch.\n(MAX 4 steps)' },
        { id: 'tools', label: 'Read-Only\nTools' },
        { id: 'hist', label: 'MiniLM Hist.\nRetrieval' },
        { id: 'val', label: 'Synthesis &\nValidator' },
        { id: 'rep', label: 'Grounded\nReport' },
      ],
      edges: [
        ['inc', 'rca'],
        ['rca', 'orch'],
        ['orch', 'tools'],
        ['tools', 'hist'],
        ['hist', 'val'],
        ['val', 'rep'],
      ],
      caption: 'Verified directly from IncidentLens v1.7 README (app/tools/, app/llm/, app/services/).',
    },
  },
  {
    id: 'cloudpulse',
    num: '03',
    category: 'Predictive MLOps',
    status: 'Completed',
    name: 'CloudPulse AI — Predictive Infrastructure Autoscale & FinOps Engine',
    shortName: 'CloudPulse AI',
    image: '/assets/projects/cloudpulse.webp',
    problem:
      'Reactive CPU thresholds trigger instance spin-up minutes too late during traffic spikes, causing latency degradation or forcing teams to over-provision idle compute.',
    description:
      'Predictive capacity forecasting and FinOps simulation using XGBoost time-series models to anticipate CPU demand spikes before they degrade latency. Includes proactive scaling simulations, a FastAPI backend, React dashboard, and Docker setup.',
    highlights: [
      'XGBoost time-series forecasting on simulated infrastructure telemetry streams',
      'Proactive scaling policy simulation versus reactive CPU thresholds',
      'FastAPI serving layer paired with React monitoring dashboard and Docker packaging',
    ],
    tags: [
      'XGBoost',
      'Python',
      'Time-Series Forecasting',
      'FastAPI',
      'React',
      'Docker',
      'MLOps',
    ],
    github: 'https://github.com/JayaSriVardhanSamgoju/Cloud_FinOPs_Engine',
  },
  {
    id: 'industrial',
    num: '04',
    category: 'Streaming ML',
    status: 'Completed',
    name: 'Real-Time Industrial Equipment Failure Detection',
    shortName: 'Industrial Failure Detection',
    image: '/assets/projects/Real time intelligence.webp',
    problem:
      'Batch maintenance scripts detect abnormal sensor patterns too late to prevent unexpected industrial downtime.',
    description:
      'Streaming ML pipeline ingesting simulated sensor telemetry through Apache Kafka and flagging anomalies with Isolation Forest and adaptive thresholds. Pushes multi-level alerts to Streamlit, tracks drift via EvidentlyAI, and logs runs in MLflow.',
    highlights: [
      'Apache Kafka streaming ingestion of simulated sensor telemetry into FastAPI consumers',
      'Isolation Forest anomaly detection with adaptive thresholds and severity tiers',
      'EvidentlyAI drift monitoring and MLflow experiment tracking',
    ],
    tags: [
      'Apache Kafka',
      'Isolation Forest',
      'Streamlit',
      'FastAPI',
      'MLflow',
      'EvidentlyAI',
      'Scikit-learn',
      'Python',
    ],
    github:
      'https://github.com/JayaSriVardhanSamgoju/Real-Time-Industry-Equipment-Failure-Detection-System',
  },
  {
    id: 'visionixai',
    num: '05',
    category: 'Computer Vision',
    status: 'Completed',
    name: 'VisionixAI — Zone-Based Computer Vision Automation',
    shortName: 'VisionixAI',
    image: '/assets/projects/Visionix.webp',
    problem:
      'Physical motion sensors cannot map arbitrary room polygon zones or detect stationary human presence reliably.',
    description:
      'Computer vision platform combining a Python OpenCV and MediaPipe core with a Node.js CLI wrapper to map polygon zones in video feeds and emit ON/OFF automation triggers without physical sensors.',
    tags: ['OpenCV', 'MediaPipe', 'Python', 'Node.js', 'Computer Vision', 'CLI'],
    github: 'https://github.com/VisionixAI/',
  },
];

export const educationContent = {
  index: '03',
  label: 'Education',
  heading: 'Academic Record',
  italicWord: 'Record',
  intro: 'Coursework and academic standing across undergraduate engineering and pre-university studies.',
};

export const educationData: EducationItem[] = [
  {
    id: 'btech',
    side: 'left',
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Rajiv Gandhi University of Knowledge Technologies (RGUKT), Ongole',
    period: '2023 – Expected: 05/2027',
    stage: 'Undergraduate',
    cgpa: 9.1,
    highlights: [
      'Building full-stack and AI-powered systems with FastAPI, PostgreSQL, React, and LangGraph',
      'Selected among Top 4 teams at KL University Hyderabad Hackathon (GST Reconciliation)',
      'NPTEL Elite — Foundations of Deep Learning (81%)',
    ],
    coursework: [
      'DSA',
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'OOP',
      'System Design',
    ],
  },
  {
    id: 'puc',
    side: 'right',
    degree: 'Pre-University Course (PUC)',
    institution: 'RGUKT, RK Valley',
    period: '2021 – 2023',
    stage: null,
    cgpa: 9.2,
    highlights: [
      'Mathematics, Physics & Chemistry core curriculum',
      'Early programming and algorithmic problem-solving foundations',
    ],
    coursework: [],
  },
  {
    id: 'class10',
    side: 'left',
    degree: 'Secondary Education — Class X',
    institution: 'Jawahar Navodaya Vidyalaya, Maddirala',
    period: '',
    stage: null,
    cgpa: null,
    scoreLabel: 'Score',
    scoreValue: '83%',
    highlights: [
      'Central government residential school curriculum',
      'Selected via Jawahar Navodaya Vidyalaya Selection Test (JNVST)',
    ],
    coursework: [],
  },
];

export const skillsContent = {
  index: '04',
  label: 'Skills',
  heading: 'Tools, systems and engineering practice',
  italicWord: 'practice',
  intro: 'Every listed technology maps directly to verified project implementations, coursework, or certifications.',
};

export const skillsCategories: SkillCategory[] = [
  {
    id: 1,
    label: 'Languages',
    title: 'Programming Languages',
    desc: 'Core languages used across backends, frontends, ML pipelines, and coursework.',
    skills: [
      {
        name: 'Python',
        usedIn: ['incidentlens', 'synoptiq', 'cloudpulse', 'industrial', 'visionixai'],
        evidence: 'project',
        highlight: true,
      },
      { name: 'TypeScript', usedIn: ['synoptiq'], evidence: 'project', highlight: true },
      { name: 'Node.js', usedIn: ['visionixai'], evidence: 'project' },
      { name: 'SQL', usedIn: ['incidentlens'], evidence: 'project' },
      { name: 'Java', usedIn: [], evidence: 'coursework' },
      { name: 'C / C++', usedIn: [], evidence: 'coursework' },
    ],
  },
  {
    id: 2,
    label: 'Machine Learning',
    title: 'Machine Learning',
    desc: 'Forecasting, anomaly detection, and tabular model evaluation.',
    skills: [
      { name: 'XGBoost', usedIn: ['cloudpulse'], evidence: 'project', highlight: true },
      { name: 'Isolation Forest', usedIn: ['industrial'], evidence: 'project', highlight: true },
      { name: 'Scikit-learn', usedIn: ['industrial'], evidence: 'project' },
      { name: 'Time-Series Forecasting', usedIn: ['cloudpulse'], evidence: 'project' },
    ],
  },
  {
    id: 3,
    label: 'Deep Learning',
    title: 'Deep Learning',
    desc: 'Foundational neural architectures covered in NPTEL Elite and coursework.',
    skills: [
      { name: 'CNN / RNN / LSTM', usedIn: [], evidence: 'certification' },
      { name: 'Backprop & Optimization', usedIn: [], evidence: 'certification' },
      { name: 'TensorFlow / Keras', usedIn: [], evidence: 'coursework' },
    ],
  },
  {
    id: 4,
    label: 'NLP & LLMs',
    title: 'NLP & LLMs',
    desc: 'Grounded synthesis, controlled tool calling, and multi-agent RAG.',
    skills: [
      { name: 'LangGraph', usedIn: ['synoptiq'], evidence: 'project', highlight: true },
      { name: 'LangChain', usedIn: ['synoptiq'], evidence: 'project' },
      { name: 'Controlled Tool Calling', usedIn: ['incidentlens'], evidence: 'project', highlight: true },
      { name: 'Groq', usedIn: ['synoptiq'], evidence: 'project' },
      { name: 'Prompt Engineering', usedIn: ['incidentlens', 'synoptiq'], evidence: 'project' },
    ],
  },
  {
    id: 5,
    label: 'Vector Search',
    title: 'Vector Search & Retrieval',
    desc: 'Dense embeddings, lexical ranking, and cross-encoder reranking.',
    skills: [
      { name: 'FAISS', usedIn: ['synoptiq'], evidence: 'project', highlight: true },
      { name: 'BM25', usedIn: ['synoptiq'], evidence: 'project', highlight: true },
      { name: 'CrossEncoder Reranking', usedIn: ['synoptiq'], evidence: 'project' },
      { name: 'SentenceTransformers', usedIn: ['incidentlens'], evidence: 'project' },
    ],
  },
  {
    id: 6,
    label: 'Computer Vision',
    title: 'Computer Vision',
    desc: 'Zone-based presence detection and video analysis pipelines.',
    skills: [
      { name: 'OpenCV', usedIn: ['visionixai'], evidence: 'project', highlight: true },
      { name: 'MediaPipe', usedIn: ['visionixai'], evidence: 'project' },
    ],
  },
  {
    id: 7,
    label: 'Backend & Tools',
    title: 'Backend & Tools',
    desc: 'APIs, persistence, experiment tracking, containers, and testing.',
    skills: [
      {
        name: 'FastAPI',
        usedIn: ['incidentlens', 'synoptiq', 'cloudpulse', 'industrial'],
        evidence: 'project',
        highlight: true,
      },
      { name: 'PostgreSQL', usedIn: ['incidentlens'], evidence: 'project' },
      { name: 'Docker', usedIn: ['synoptiq', 'cloudpulse', 'industrial'], evidence: 'project' },
      { name: 'MLflow', usedIn: ['industrial'], evidence: 'project' },
      { name: 'EvidentlyAI', usedIn: ['industrial'], evidence: 'project' },
      { name: 'Pytest', usedIn: ['incidentlens', 'synoptiq'], evidence: 'project' },
    ],
  },
  {
    id: 8,
    label: 'System Design',
    title: 'System Design & Frontend',
    desc: 'Streaming architectures, guardrails, auth, and responsive web UIs.',
    skills: [
      { name: 'Apache Kafka', usedIn: ['industrial'], evidence: 'project', highlight: true },
      { name: 'React / Next.js', usedIn: ['synoptiq', 'cloudpulse'], evidence: 'project' },
      { name: 'JWT & RBAC', usedIn: ['synoptiq'], evidence: 'project' },
      { name: 'Guardrails & Validation', usedIn: ['incidentlens', 'synoptiq'], evidence: 'project' },
      { name: 'Streamlit', usedIn: ['industrial'], evidence: 'project' },
    ],
  },
];

export const certificationsContent = {
  index: '05',
  label: 'Certifications',
  heading: 'Verified Credentials',
  italicWord: 'Credentials',
  intro: 'Completed technical programs and academic certifications.',
};

export const certificationsData: Certification[] = [
  {
    id: 1,
    title: 'Complete Data Science, Machine Learning, DL, NLP Bootcamp',
    issuer: 'Udemy',
    description:
      'Covers the data science lifecycle from preprocessing and exploratory analysis through ML models, CNN/RNN deep learning architectures, and NLP pipelines.',
  },
  {
    id: 2,
    title: 'Foundations of Deep Learning: Concepts and Applications',
    issuer: 'NPTEL · Elite (81%)',
    description:
      'Academic course covering gradient-based optimization, backpropagation, activations, CNNs, RNNs, and regularization.',
  },
  {
    id: 3,
    title: 'Generative AI and ChatGPT - Self Paced',
    issuer: 'GeeksforGeeks',
    description:
      'Explores large language models, transformer architectures, prompt engineering, fine-tuning, and practical generative AI workflows.',
  },
  {
    id: 4,
    title: 'Ignite India',
    issuer: 'Wadhwani Foundation',
    description:
      'National program focused on ideation, business model design, structured problem solving, and scoping technology-driven ventures.',
  },
];

export const contactContent = {
  index: '06',
  label: 'Contact',
  heading: 'Have a problem worth engineering?',
  italicWord: 'engineering',
  subheading: 'Questions, feedback, or internship opportunities',
  description:
    'Send a note through the Suggestion Box or email me directly. I reply to messages about ML pipelines, RAG systems, backend engineering, and AI/ML/GenAI internships.',
  formTitle: 'Suggestion Box',
};

// Derived ticker list — strictly technologies with verified project evidence
export const tickerTechnologies: string[] = Array.from(
  new Set(
    skillsCategories
      .flatMap((cat) => cat.skills)
      .filter((s) => s.evidence === 'project' && s.usedIn.length > 0)
      .map((s) => s.name)
  )
);
