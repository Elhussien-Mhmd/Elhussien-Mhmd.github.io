// src/data/portfolioData.ts
import type { ImageMetadata } from 'astro';
import certGenAi from '../assets/certificates/SGK2SCPTA4QF.jpg';
import certProjectPlan from '../assets/certificates/2KZ6DKATUMCV.jpg';
import certDecodingAi from '../assets/certificates/72HQPHFVCCK8.jpg';
import certPrompts from '../assets/certificates/0V69SX49YAY6.jpg';
import certAiAgents from '../assets/certificates/PXLYWE8S1D04.jpg';

export interface Project {
  title: string;
  badge?: string;
  description: string;
  tags: string[];
  github: string;
  live: string;
  theme?: string;
  icon?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface TimelineItem {
  year: string;
  period: string;
  role: string;
  company: string;
  type: string;
  color: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  credentialUrl: string;
  description: string;
  skills: string[];
  image: ImageMetadata;
  featured?: boolean;
}

// AI Engineer Profile Data
export const aiProjects: Project[] = [
  {
    title: "CapoPus — AI Speech & Voice Workspace",
    badge: "Live Desktop Platform • capopus.com",
    description: "Desktop workspace for real-time speech dictation, smart audio clips, and automated subtitle generation powered by an async FastAPI backend.",
    tags: ["FastAPI", "Python", "Whisper", "Voice AI", "Desktop Apps", "Astro"],
    github: "https://github.com/Elhussien-Mhmd/capopus-api",
    live: "https://capopus.com",
    theme: "capopus",
    icon: "/icons/capopus.svg"
  },
  {
    title: "Fakrly — Generative AI Office Suite",
    badge: "AI Document & Slide Generator",
    description: "AI productivity workspace that turns natural language prompts into complete, editable presentations (.pptx) and documents (.docx) with multi-model LLM routing.",
    tags: ["Claude API", "OpenAI GPT", "LLM Routing", "TypeScript", "React", "Yjs", "Docker"],
    github: "https://github.com/El-husien/fakrly-workspace",
    live: "https://github.com/El-husien/fakrly-workspace",
    theme: "fakrly",
    icon: "/icons/fakrly.svg"
  }
];

export const aiSkills: SkillCategory[] = [
  {
    category: "Generative AI & Prompt Engineering",
    items: ["Generative AI", "Foundation Models", "LLMs", "Prompt Engineering", "Few-Shot Prompting", "Structured Outputs", "OpenAI / Anthropic / Gemini APIs", "Multi-Model Routing"]
  },
  {
    category: "AI Agents, NLP & Modeling",
    items: ["AI Agents", "NLP Foundations", "Workflow Automation", "Tool & Function Calling", "Machine Learning", "Predictive Modeling", "Model Evaluation", "AI Planning"]
  },
  {
    category: "Speech, Document AI & Backend",
    items: ["Python", "FastAPI", "Whisper (Speech-to-Text)", "Voice AI & Subtitles", "Document Synthesis (.docx / .pptx)", "Async REST APIs", "Docker", "Google Cloud"]
  },
  {
    category: "AI Product Interfaces & Tooling",
    items: ["TypeScript", "React", "Astro", "Tailwind CSS", "Yjs (Collaborative State)", "Desktop & Web AI Apps", "Git & GitHub"]
  }
];

// Career Timeline Data - AI Focus (Chronological: Left to Right)
export const aiTimeline: TimelineItem[] = [
  {
    year: "2021",
    period: "2021 — 2022",
    role: "AI Software & Research Intern",
    company: "Academic & Tech Lab",
    type: "Research & Modeling",
    color: "#ef4444",
    description: "Explored foundational machine learning pipelines, feature engineering, and automated Python data modeling workflows.",
    achievements: [
      "Built exploratory data analysis notebooks and predictive model evaluation scripts in Python."
    ],
    technologies: ["Python", "NumPy", "Pandas", "Scikit-Learn"]
  },
  {
    year: "2022",
    period: "2022 — 2023",
    role: "Software Developer & ML Integration",
    company: "Tech Solutions",
    type: "Software Engineering",
    color: "#f97316",
    description: "Built backend services, API integrations, and automated pipelines connecting cloud AI services with end-user interfaces.",
    achievements: [
      "Developed high-throughput REST APIs in Python/FastAPI for asynchronous inference requests.",
      "Implemented data validation pipelines, automated caching, and robust database storage.",
      "Collaborated across hardware and software teams to connect IoT sensor feeds with AI inference services."
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "REST APIs"]
  },
  {
    year: "2023",
    period: "2023 — 2024",
    role: "Applied AI & Computer Vision Developer",
    company: "Intelligent Systems Lab",
    type: "Engineering",
    color: "#22c55e",
    description: "Integrated pre-trained vision-language models and object detection pipelines into real-time applications and automated inspection systems.",
    achievements: [
      "Designed real-time video stream detection pipelines with OpenCV and YOLO, streaming telemetry via WebSocket and REST APIs.",
      "Implemented structured schema extraction from multimodal inputs using LLM function calling and prompt engineering.",
      "Optimized model inference latency and containerized deployment pipelines using Docker."
    ],
    technologies: ["Python", "Computer Vision", "YOLO", "OpenCV"]
  },
  {
    year: "2024",
    period: "2024 — 2025",
    role: "AI Systems & Solutions Engineer",
    company: "AI & Autonomous Tech",
    type: "Engineering",
    color: "#06b6d4",
    description: "Architecting production agentic workflows, dynamic tool calling pipelines, and high-precision RAG systems on top of state-of-the-art foundation models.",
    achievements: [
      "Engineered multi-agent task orchestration system with tool calling and structured outputs, reducing operational turnaround by 40%.",
      "Implemented LLM evaluation harnesses, fallback routing, and latency caching across production FastAPI services.",
      "Built resilient semantic search and reranking pipelines handling thousands of documents with vector databases."
    ],
    technologies: ["AI Agents", "Python", "FastAPI", "RAG"]
  },
  {
    year: "2025",
    period: "2025 — 2026",
    role: "Lead Applied AI & Agent Workflows Engineer",
    company: "Production AI Platforms",
    type: "AI Architecture",
    color: "#3b82f6",
    description: "Directing end-to-end production architecture for real-time generative speech workflows, multi-model document generation, and high-availability AI systems.",
    achievements: [
      "Engineered CapoPus real-time voice dictation & subtitle engine handling multi-model token routing.",
      "Architected Fakrly collaborative multi-model presentation & document synthesis workspace.",
      "Implemented cost-optimization routing strategies saving 50%+ on frontier LLM token usage."
    ],
    technologies: ["Claude API", "OpenAI GPT", "FastAPI", "Astro"]
  },
  {
    year: "2026",
    period: "2026 — Present",
    role: "Principal Autonomous AI & Systems Lead",
    company: "Frontier Intelligence Labs",
    type: "Autonomous Systems",
    color: "#8b5cf6",
    description: "Pioneering real-time multi-agent self-healing architectures, dynamic reasoning loops, and multimodal AI workspace systems.",
    achievements: [
      "Architecting low-latency reasoning agents with structured schemas, automated verification, and cost-aware model routing."
    ],
    technologies: ["Autonomous Agents", "RAG", "LLM Routing", "Tool Calling"]
  }
];

// Certificates & Specializations Data - AI Profile
export const aiCertificates: Certificate[] = [
  {
    title: "Introduction to Generative AI",
    issuer: "Google Cloud",
    date: "Dec 2026",
    credentialId: "SGK2SCPTA4QF",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/SGK2SCPTA4QF",
    description: "Foundational concepts of generative AI, foundation models, transformer architectures, and how generative workflows differ from traditional machine learning.",
    skills: ["Generative AI", "Foundation Models", "Google Cloud", "LLMs"],
    image: certGenAi,
    featured: true
  },
  {
    title: "Create a Comprehensive Project Plan from Scratch with AI",
    issuer: "SkillsBooster Academy",
    date: "Nov 2026",
    credentialId: "2KZ6DKATUMCV",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/2KZ6DKATUMCV",
    description: "Applied AI workflows for structured project scoping, milestone decomposition, risk analysis, and automated documentation synthesis.",
    skills: ["Workflow Automation", "AI Planning", "Prompt Engineering", "Generative AI"],
    image: certProjectPlan
  },
  {
    title: "Decoding AI: A Deep Dive into AI Models and Predictions",
    issuer: "University of Michigan",
    date: "Oct 2026",
    credentialId: "72HQPHFVCCK8",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/72HQPHFVCCK8",
    description: "In-depth exploration of how AI and machine learning models learn patterns, evaluate predictions, and generalize across real-world datasets.",
    skills: ["Foundation Models", "Machine Learning", "Predictive Modeling", "Model Evaluation"],
    image: certDecodingAi,
    featured: true
  },
  {
    title: "Start Writing Prompts like a Pro",
    issuer: "Google",
    date: "Jul 2026",
    credentialId: "0V69SX49YAY6",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/0V69SX49YAY6",
    description: "Structured prompt engineering techniques, iterative refinement, few-shot prompting, and constraint specification for reliable LLM outputs.",
    skills: ["Prompt Engineering", "LLMs", "Few-Shot Prompting", "Google"],
    image: certPrompts
  },
  {
    title: "Building AI Agents: Automation and NLP Foundations",
    issuer: "Coursera",
    date: "Jun 2026",
    credentialId: "PXLYWE8S1D04",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/PXLYWE8S1D04",
    description: "Foundations of autonomous AI agents, natural language processing pipelines, tool-augmented reasoning, and workflow automation.",
    skills: ["AI Agents", "NLP Foundations", "Workflow Automation", "Tool & Function Calling"],
    image: certAiAgents,
    featured: true
  }
];
