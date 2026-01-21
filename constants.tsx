import { Project, JournalEntry } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Vulcan Collaborative Tool",
    category: "Web3 / Product",
    role: "UX/UI Designer",
    description: "Designed and launched a whitelist management platform integrating NEAR protocol, enabling users to engage with featured Web3 projects and earn whitelist spots through interactive participation.",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: 2,
    title: "RocketBois NFT",
    category: "Digital Collectibles",
    role: "UI Designer",
    description: "RocketBois is a premium NFT collection by Nearverse Labs. Created a visual-first experience for digital asset collectors, focusing on rarity indicators and immersive marketplace interaction.",
    imageUrl: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: 3,
    title: "Unison Collaboration Tool",
    category: "Workflow / SaaS",
    role: "UX/UI Designer",
    description: "A Platform for users to discover and request collaborations with their favorite projects, streamlining the creative partnership workflow with integrated smart contracts.",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: 4,
    title: "CaseWise - AI Medical Education",
    category: "AI / EdTech",
    role: "UX/UI Designer, AI Engineer",
    description: "Production-ready AI medical education chatbot with FastAPI, GPT-4o Mini, LangGraph, and MongoDB. Scalable architecture deployed on Render.",
    imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: 5,
    title: "Youtube Learning Assistant",
    category: "AI / RAG",
    role: "AI Engineer",
    description: "Built using Python, Flask, YoutubeAPI, and RAG based on a LLM. Users can query video transcripts to extract deep insights from long-form content.",
    imageUrl: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=1200",
    link: "https://github.com/rajeshchalla10/YouTube_Learning_Assistant_RAG"
  },
  {
    id: 6,
    title: "AutoBlog AI",
    category: "AI / Automation",
    role: "AI Engineer",
    description: "Generates summarized blog posts from uploaded documents (PDF, DOCX, TXT) using advanced AI techniques for content extraction and rewriting.",
    imageUrl: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1200",
    link: "https://github.com/rajeshchalla10/AutoBlog_AI"
  }
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 1,
    date: "August 22, 2025",
    title: "🚀 Kickstart Your Chatbot Journey with LangGraph!",
    excerpt: "Building AI chatbots with LangGraph framework. This framework helps us design conversational flows with just a few lines of code.",
    link: "https://www.linkedin.com/pulse/kickstart-your-chatbot-journey-langgraph-rajesh-challa-pfgzc"
  }
];

export const SKILLS = {
  design: [
    "User Research",
    "Visual Design",
    "UI Design",
    "Wireframing",
    "Prototyping",
    "Adobe Xd",
    "Figma",
    "Canva",
    "Microsoft Office"
  ],
  engineering: [
    "Python",
    "Flask",
    "FastAPI",
    "API Development",
    "Html",
    "CSS"
  ],
  ai: [
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "LLMs",
    "LangGraph",
    "LangChain",
    "RAG"
  ]
};

export const PROCESS_STEPS = [
  { title: "Discovery", description: "Unearthing the core problem through stakeholder alignment and goal definition." },
  { title: "Strategy", description: "Mapping the path forward with data-driven insights and architectural blueprints." },
  { title: "Research", description: "Deep diving into user behavior and market trends to validate assumptions." },
  { title: "Wire-framing", description: "Architecting the low-fidelity skeletal structure of the solution." },
  { title: "Design", description: "Breathing life into the experience through high-fidelity visual craft." },
  { title: "Building", description: "Translating pixels into performant, intelligent code and robust AI models." },
  { title: "Testing", description: "Validating the output through rigorous iteration and user feedback loops." }
];