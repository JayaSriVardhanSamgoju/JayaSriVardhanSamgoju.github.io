/*
  ===================================================
  CENTRALIZED PORTFOLIO DATA (SINGLE SOURCE OF TRUTH)
  ===================================================
  Edit content here — UI components read directly
  from this file with no hard-coded copy in JSX.
  ===================================================
*/

export const siteMeta = {
  brandLeft: 'Portfolio — 2026',
  brandRight: 'AI Engineering',
  monogram: 'JSV',
  year: 2026,
  canonical: 'https://jayasrivardhansamgoju.github.io/',
};

export const personalInfo = {
  name: 'Jaya Sri Vardhan Samgoju',
  firstNameLines: 'Jaya Sri Vardhan',
  lastNameLine: 'Samgoju',
  greeting: "Hello, I'm",
  title: 'AI & Full-Stack Systems Engineer',
  email: 'srivardhansamgoju@gmail.com',
  github: 'https://github.com/JayaSriVardhanSamgoju',
  linkedin: 'https://www.linkedin.com/in/jaya-sri-vardhan-samgoju/',
  resumePath: '/resume.pdf',
  heroImage: '/assets/hero_portrait.webp',
  // Two plain sentences built strictly from existing verified facts
  bio: 'Computer Science and Engineering undergraduate at RGUKT, Ongole. I build RAG pipelines, multi-agent LangGraph workflows, and practical ML systems with Python, FastAPI, React, and Docker.',
  trustLine: 'B.Tech CSE · RGUKT Ongole (9.1 CGPA) · NPTEL Deep Learning Elite',
  roles: ['AI Engineer', 'Data Scientist', 'ML Engineer', 'Works on LLMs'],
  ctaPrimary: 'View My Work',
  ctaSecondary: 'Resume (PDF)',
  navHint: 'Use the navbar to navigate through sections',
  footerSummary: 'B.Tech CSE, RGUKT Ongole · AI Engineering, RAG & ML Systems',
};

export const aboutContent = {
  index: '01',
  label: 'About',
  heading: 'Building Reliable AI & Systems',
  italicWord: 'Reliable',
  paragraphs: [
    'I am a Computer Science and Engineering undergraduate at RGUKT, Ongole (CGPA 9.1/10). My work spans full-stack web products and machine learning pipelines from backend APIs through validation.',
    'On the backend I work with Python, FastAPI, PostgreSQL, Redis, Docker, and Server-Sent Events (SSE), paired with React, Next.js, and TypeScript on the frontend.',
    'Across SynoptiQ, CloudPulse AI, Real-Time Industrial Equipment Failure Detection, and VisionixAI, I focus on LangGraph orchestration, hybrid FAISS + BM25 retrieval with CrossEncoder reranking, streaming anomaly detection, and input/output guardrails.',
  ],
  orbitWords: [
    'Machine Learning', 'Deep Learning', 'NLP', 'Python',
    'TensorFlow', 'FAISS', 'RAG', 'LLMs', 'CNNs', 'LSTMs',
    'FastAPI', 'Kafka', 'MLflow', 'OpenCV', 'Transformers',
    'Neural Networks', 'Data Science', 'System Design',
  ],
  codeSnippet: {
    filename: 'agentic_rag.py',
    caption: 'Simplified LangGraph pattern illustrating the retrieval-to-synthesis flow used in SynoptiQ.',
    code: `from langgraph.graph import StateGraph
from typing import TypedDict, Annotated

class AgentState(TypedDict):
    messages: Annotated[list, add_messages]
    context: str

def retrieve_docs(state: AgentState):
    """Hybrid search via FAISS + BM25"""
    return {"context": vector_db.similarity_search(state["messages"][-1])}

def llm_synthesize(state: AgentState):
    """Generate grounded response with citations"""
    response = llm.invoke(state["messages"])
    return {"messages": [response]}

workflow = StateGraph(AgentState)
workflow.add_node("retrieve", retrieve_docs)
workflow.add_node("synthesize", llm_synthesize)
workflow.add_edge("retrieve", "synthesize")
workflow.set_entry_point("retrieve")
app = workflow.compile()`,
  },
};

export const projectsContent = {
  index: '02',
  label: 'Projects',
  heading: 'Selected Work',
  italicWord: 'Work',
};

export const projectsData = [
  {
    id: 'synoptiq',
    num: '01',
    category: 'Agentic RAG',
    status: 'Completed',
    name: 'SynoptiQ — Agentic Document Intelligence Engine',
    shortName: 'SynoptiQ',
    image: '/assets/projects/SynoptiQ.webp',
    description:
      'Standard single-prompt RAG breaks down on complex multi-step document queries and lacks safety checks. SynoptiQ lets users upload PDF, DOCX, and TXT files and query them through a LangGraph orchestrator (Planner, Retriever, Synthesizer, and Verifier agents) with FAISS + BM25 hybrid search, CrossEncoder reranking, input/output guardrails, JWT RBAC auth, SSE streaming, and a Next.js 14 frontend.',
    tags: [
      'FastAPI', 'LangChain', 'LangGraph', 'Groq', 'FAISS',
      'Next.js 14', 'TypeScript', 'TailwindCSS',
    ],
    github: 'https://github.com/JayaSriVardhanSamgoju/Agentic-Document-Intelligence-Engine',
    // Stages verified strictly against ask_sri.md & portfolioData.js (HyDE/RRF omitted until confirmed from repo README)
    flow: {
      nodes: [
        { id: 'q', label: 'Query' },
        { id: 'plan', label: 'Planner\nAgent' },
        { id: 'ret', label: 'FAISS + BM25\nRetrieval' },
        { id: 'rerank', label: 'CrossEncoder\nRerank' },
        { id: 'syn', label: 'Synthesizer\nAgent' },
        { id: 'ver', label: 'Verifier &\nGuardrails' },
        { id: 'ans', label: 'Streamed\nAnswer' },
      ],
      edges: [
        ['q', 'plan'],
        ['plan', 'ret'],
        ['ret', 'rerank'],
        ['rerank', 'syn'],
        ['syn', 'ver'],
        ['ver', 'ans'],
      ],
      caption: 'Multi-agent LangGraph document QA pipeline documented in project notes (ask_sri.md).',
    },
  },
  {
    id: 'cloudpulse',
    num: '02',
    category: 'Predictive MLOps',
    status: 'Completed',
    name: 'CloudPulse AI — Predictive Infrastructure Autoscale & FinOps Engine',
    shortName: 'CloudPulse AI',
    image: '/assets/projects/cloudpulse.webp',
    description:
      'Reactive CPU thresholds spin up instances 2–7 minutes too late during traffic spikes, forcing teams to over-provision. CloudPulse AI uses XGBoost time-series forecasting to predict CPU utilization, request rates, and latencies up to 1 hour ahead, triggering proactive scaling to stabilize latency and cut idle infrastructure spend by 20% to 45%.',
    tags: [
      'XGBoost', 'Python', 'Time-Series Forecasting', 'FastAPI',
      'React', 'Docker', 'MLOps', 'FinOps',
    ],
    github: 'https://github.com/JayaSriVardhanSamgoju/Cloud_FinOPs_Engine',
    flow: {
      nodes: [
        { id: 'tel', label: 'Telemetry\nMetrics' },
        { id: 'xgb', label: 'XGBoost\nForecast' },
        { id: 'scale', label: 'Proactive\nAutoscale' },
        { id: 'fin', label: 'FinOps\nOptimization' },
      ],
      edges: [
        ['tel', 'xgb'],
        ['xgb', 'scale'],
        ['scale', 'fin'],
      ],
      caption: 'Forecasts 30–60 minute infrastructure demand ahead of spikes (documented in ask_sri.md).',
    },
  },
  {
    id: 'industrial',
    num: '03',
    category: 'Streaming ML',
    status: 'Completed',
    name: 'Real-Time Industrial Equipment Failure Detection',
    shortName: 'Industrial Failure Detection',
    image: '/assets/projects/Real time intelligence.webp',
    description:
      'Batch maintenance scripts catch equipment anomalies too late to prevent downtime. This streaming pipeline ingests sensor data over Apache Kafka, scores readings with Isolation Forest and adaptive thresholds, raises LOW/MEDIUM/HIGH alerts on a live Streamlit dashboard, tracks data drift with EvidentlyAI, and logs experiments in MLflow.',
    tags: [
      'Apache Kafka', 'Isolation Forest', 'Streamlit', 'FastAPI',
      'MLflow', 'EvidentlyAI', 'Scikit-learn', 'Python',
    ],
    github: 'https://github.com/JayaSriVardhanSamgoju/Real-Time-Industry-Equipment-Failure-Detection-System',
    flow: {
      nodes: [
        { id: 'sen', label: 'Sensor\nStream' },
        { id: 'kaf', label: 'Apache\nKafka' },
        { id: 'iso', label: 'Isolation\nForest' },
        { id: 'thr', label: 'Adaptive\nThresholds' },
        { id: 'mon', label: 'EvidentlyAI\n& MLflow' },
        { id: 'ui', label: 'Streamlit\nAlerts' },
      ],
      edges: [
        ['sen', 'kaf'],
        ['kaf', 'iso'],
        ['iso', 'thr'],
        ['thr', 'mon'],
        ['mon', 'ui'],
      ],
      caption: 'Streaming anomaly detection, drift monitoring, and multi-level alerts (ask_sri.md).',
    },
  },
  {
    id: 'visionixai',
    num: '04',
    category: 'Computer Vision',
    status: 'Completed',
    name: 'VisionixAI — Zone-Based Computer Vision Automation',
    shortName: 'VisionixAI',
    image: '/assets/projects/Visionix.webp',
    description:
      'Hardware motion sensors cannot map arbitrary room zones or reliably detect stationary presence. VisionixAI pairs a Python OpenCV and MediaPipe core with a Node.js CLI wrapper to map polygon zones in video feeds and emit ON/OFF automation triggers without physical sensors.',
    tags: [
      'OpenCV', 'MediaPipe', 'Python', 'Node.js',
      'Computer Vision', 'CLI', 'Automation',
    ],
    github: 'https://github.com/VisionixAI/',
    flow: {
      nodes: [
        { id: 'cam', label: 'Video\nFeed' },
        { id: 'zone', label: 'OpenCV\nPolygon Zones' },
        { id: 'pose', label: 'MediaPipe\nLandmarks' },
        { id: 'chk', label: 'Presence\nCheck' },
        { id: 'cli', label: 'Node.js CLI\nTrigger' },
      ],
      edges: [
        ['cam', 'zone'],
        ['zone', 'pose'],
        ['pose', 'chk'],
        ['chk', 'cli'],
      ],
      caption: 'Camera-based polygon zone presence detection to ON/OFF trigger pipeline (ask_sri.md).',
    },
  },
];

export const educationContent = {
  index: '03',
  label: 'Education',
  heading: 'Academic Record',
  italicWord: 'Record',
};

export const educationData = [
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
    coursework: ['DSA', 'Machine Learning', 'Deep Learning', 'NLP', 'DBMS', 'Operating Systems', 'Computer Networks', 'OOP', 'System Design'],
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
    institution: 'Jawahar Navodaya Vidyalaya',
    period: 'Score: 83%',
    stage: null,
    cgpa: null,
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
  heading: 'Technical Expertise',
  italicWord: 'Expertise',
};

export const skillsCategories = [
  {
    id: 1,
    label: 'Languages',
    fullLabel: 'Programming Languages',
    title: 'Programming Languages',
    desc: 'Core languages used across backend services, frontend apps, databases, and DSA.',
    viz: 'focus',
    focusTags: ['Python', 'TypeScript', 'Java', 'SQL', 'C++ / C'],
    highlight: ['Python', 'TypeScript'],
    skills: ['Python', 'C', 'C++', 'TypeScript', 'Java', 'SQL'],
  },
  {
    id: 2,
    label: 'Machine Learning',
    fullLabel: 'Machine Learning',
    title: 'Machine Learning',
    desc: 'Predictive modeling, time-series forecasting, and streaming anomaly detection.',
    viz: 'focus',
    focusTags: ['Scikit-learn', 'XGBoost', 'Isolation Forest', 'Time-Series Forecasting'],
    highlight: ['Anomaly Detection'],
    skills: ['Regression & Classif.', 'Feature Engineering', 'Model Evaluation', 'Anomaly Detection'],
  },
  {
    id: 3,
    label: 'Deep Learning',
    fullLabel: 'Deep Learning',
    title: 'Deep Learning',
    desc: 'Designing deep neural architectures for sequence and pattern recognition.',
    viz: 'nodes',
    highlight: [],
    skills: ['ANN', 'CNN', 'RNN', 'LSTM'],
  },
  {
    id: 4,
    label: 'NLP & LLMs',
    fullLabel: 'NLP & LLMs',
    title: 'NLP & LLMs',
    desc: 'Text processing systems, semantic retrieval, and large language model workflows.',
    viz: 'particles',
    highlight: ['Transformers', 'RAG'],
    skills: ['Transformers', 'Embeddings', 'Prompt Eng.', 'RAG', 'Contextual LM'],
  },
  {
    id: 5,
    label: 'Vector Search',
    fullLabel: 'Vector Search & Retrieval',
    title: 'Vector Search & Retrieval',
    desc: 'Hybrid retrieval pipelines combining dense vectors, BM25, RRF, and cross-encoder reranking.',
    viz: 'focus',
    focusTags: ['FAISS', 'pgvector', 'BM25 + RRF', 'Cross-Encoder Reranking'],
    highlight: ['FAISS'],
    skills: ['FAISS', 'Vector Databases', 'ANN Search', 'Emb. Indexing'],
  },
  {
    id: 6,
    label: 'Computer Vision',
    fullLabel: 'Computer Vision',
    title: 'Computer Vision',
    desc: 'Image and video stream processing for zone-based detection and automation.',
    viz: 'focus',
    focusTags: ['OpenCV', 'MediaPipe', 'Image Classification'],
    highlight: [],
    skills: ['OpenCV', 'Image Classif.', 'Feature Ext.'],
  },
  {
    id: 7,
    label: 'Tools',
    fullLabel: 'Tools & Frameworks',
    title: 'Tools & Frameworks',
    desc: 'Libraries and tooling for experiment tracking, serving, orchestration, and data work.',
    viz: 'particles',
    highlight: ['MLflow', 'FastAPI'],
    skills: ['Scikit-learn', 'TensorFlow', 'Keras', 'Pandas', 'NumPy', 'MLflow', 'Streamlit', 'FastAPI', 'Git & GitHub', 'Apache Airflow', 'MCP'],
  },
  {
    id: 8,
    label: 'System Design',
    fullLabel: 'System Design & Engineering',
    title: 'System Design & Engineering',
    desc: 'Structuring streaming, inference, monitoring, and API layers for production use.',
    viz: 'nodes',
    highlight: ['ML Pipeline', 'Kafka Streaming'],
    skills: ['ML Pipeline', 'Kafka Streaming', 'Scalable Inference', 'Model Monitoring', 'Production APIs'],
  },
];

/* Legacy export preserved for any external consumer reading skillCategories */
export const skillCategories = [
  {
    id: 1,
    title: 'LLM Engineering',
    category: 'left',
    skills: ['OpenAI', 'Anthropic', 'Gemini', 'QLoRA', 'LoRA', 'PEFT', 'Quantization', 'llama.cpp', 'Transformers', 'HuggingFace'],
  },
  {
    id: 2,
    title: 'Backend and Infrastructure',
    category: 'left',
    skills: ['FastAPI', 'PostgreSQL', 'MySQL', 'SQLAlchemy', 'Docker', 'AWS', 'Vercel', 'Git', 'GitHub', 'DVC'],
  },
  {
    id: 3,
    title: 'Agentic AI',
    category: 'right',
    skills: ['LangGraph', 'LangChain', 'CrewAI', 'Multi-Agent Systems', 'Agentic RAG', 'Tool-Calling', 'Long-Term Memory'],
  },
  {
    id: 4,
    title: 'AI Systems',
    category: 'right',
    skills: ['RAG Pipelines', 'Vector DBs', 'ChromaDB', 'LLM Inference Optimization', 'PyTorch', 'TensorFlow', 'MLflow', 'scikit-learn', 'Forecasting', 'Computer Vision'],
  },
];

export const certificationsContent = {
  index: '05',
  label: 'Certifications',
  heading: 'Verified Credentials',
  italicWord: 'Credentials',
};

export const certificationsData = [
  {
    id: 1,
    title: 'Data Science, Machine Learning, Deep Learning & NLP Bootcamp',
    issuer: 'Udemy',
    image: '/assets/certifications/Data Science,ML,DL,NLP Bootcamp.png',
    description:
      'Covers the data science lifecycle from preprocessing and exploratory analysis through ML models, CNN/RNN deep learning architectures, and NLP pipelines.',
  },
  {
    id: 2,
    title: 'Foundations of Deep Learning',
    issuer: 'NPTEL · Elite (81%)',
    image: '/assets/certifications/Foundations of Deep Learning.png',
    description:
      'Academic course on the math and theory behind deep learning: gradient-based optimization, backpropagation, activations, CNNs, RNNs, and regularization.',
  },
  {
    id: 3,
    title: 'Generative AI and ChatGPT',
    issuer: 'GeeksforGeeks',
    image: '/assets/certifications/Generative AI and ChatGPT.png',
    description:
      'Explores large language models, transformer architectures, prompt engineering, fine-tuning, and practical deployment patterns for generative AI.',
  },
  {
    id: 4,
    title: 'Ignite India — Entrepreneurship & Innovation',
    issuer: 'Wadhwani Foundation',
    image: '/assets/certifications/Ignite India _Wadhwani.png',
    description:
      'National program focused on ideation, business model design, structured problem solving, and scoping technology-driven ventures.',
  },
];

export const contactContent = {
  index: '06',
  label: 'Contact',
  heading: 'Start a Conversation',
  italicWord: 'Conversation',
  subheading: 'Questions, feedback, or project collaborations',
  description:
    'Send a note through the Suggestion Box or email me directly. I reply to inquiries about ML pipelines, RAG architecture, backend systems, and engineering roles.',
  formTitle: 'Suggestion Box',
};

export const goalsData = [
  {
    label: 'SHORT TERM',
    title: 'Master Advanced ML',
    description: 'Master advanced Machine Learning and Deep Learning architectures including Transformers, GANs, and reinforcement learning.',
    items: ['Transformer architectures', 'Generative AI', 'MLOps basics', 'Research publications'],
  },
  {
    label: 'MID TERM',
    title: 'Scalable AI Systems',
    description: 'Build scalable AI systems and advanced NLP applications for production environments.',
    items: ['Production ML pipelines', 'Advanced NLP apps', 'Open source contributions', 'Industry internships'],
  },
  {
    label: 'LONG TERM',
    title: 'Professional Data Scientist',
    description: 'Work as a professional Data Scientist building applied AI systems.',
    items: ['Lead AI research', 'Mentor others', 'Build AI products', 'Global impact projects'],
  },
];

export const researchInterests = [
  {
    title: 'Machine Learning Systems',
    description: 'Scalable ML architectures, AutoML, hyperparameter optimization, and production deployment strategies.',
  },
  {
    title: 'Deep Learning Architectures',
    description: 'Transformer models, GANs, attention mechanisms, and neural network designs.',
  },
  {
    title: 'Natural Language Processing',
    description: 'Language understanding, text generation, semantic search, and large language model fine-tuning.',
  },
  {
    title: 'Computer Vision Applications',
    description: 'Object detection, image segmentation, medical imaging AI, and real-time visual recognition systems.',
  },
  {
    title: 'AI for Smart Cities',
    description: 'AI-driven solutions for urban infrastructure, traffic optimization, energy management, and public safety.',
  },
];

export const chatbotKnowledge = {
  greetings: [
    "Hello! I'm JSV's portfolio assistant. Ask about Jaya Sri Vardhan's skills, projects, education, or experience.",
    'Hi there! Ask me anything about Jaya Sri Vardhan — his projects, skills, certifications, or background.',
  ],
  topics: {
    about: {
      keywords: ['about', 'who', 'introduce', 'introduction', 'tell me', 'background', 'himself', 'bio', 'describe'],
      response: 'Jaya Sri Vardhan Samgoju is a B.Tech CSE undergraduate at RGUKT Ongole (CGPA 9.1/10) building RAG pipelines, multi-agent LangGraph workflows, and practical ML systems.',
    },
    education: {
      keywords: ['education', 'college', 'university', 'degree', 'cgpa', 'gpa', 'school', 'study', 'studying', 'btech', 'b.tech'],
      response: 'B.Tech in Computer Science & Engineering at RGUKT Ongole (CGPA 9.1/10.0, 2023–Expected 05/2027), PUC at RGUKT RK Valley (9.2/10.0), and Class X at Jawahar Navodaya Vidyalaya (83%).',
    },
    skills: {
      keywords: ['skills', 'technologies', 'tech stack', 'programming', 'languages', 'tools', 'frameworks', 'expertise', 'proficient', 'know', 'llm', 'agentic'],
      response: 'Core areas include Programming Languages (Python, TypeScript, Java, SQL, C/C++), Machine Learning, Deep Learning, NLP & LLMs, Vector Search (FAISS, BM25, CrossEncoder reranking), Computer Vision (OpenCV, MediaPipe), Tools (FastAPI, MLflow, Airflow, MCP), and System Design.',
    },
    projects: {
      keywords: ['projects', 'work', 'built', 'developed', 'created', 'portfolio', 'synoptiq', 'industrial', 'failure detection', 'visionix', 'cloudpulse', 'finops', 'resource demand', 'forecasting'],
      response: 'Four featured projects: 1) SynoptiQ (Agentic RAG with LangGraph), 2) CloudPulse AI (XGBoost predictive autoscaling & FinOps), 3) Real-Time Industrial Equipment Failure Detection (Kafka + Isolation Forest), and 4) VisionixAI (OpenCV + MediaPipe zone automation).',
    },
    contact: {
      keywords: ['contact', 'email', 'reach', 'connect', 'hire', 'linkedin', 'github', 'resume'],
      response: 'Email: srivardhansamgoju@gmail.com | GitHub: github.com/JayaSriVardhanSamgoju | LinkedIn: linkedin.com/in/jaya-sri-vardhan-samgoju | Resume: /resume.pdf',
    },
  },
  fallback: "I can answer questions about Jaya Sri Vardhan's education, skills, projects (SynoptiQ, CloudPulse AI, Industrial Failure Detection, VisionixAI), certifications, and contact info.",
  customDocument: null,
};
