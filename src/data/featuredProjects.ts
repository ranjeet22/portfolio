export type TechId =
  | 'python'
  | 'fastapi'
  | 'flask'
  | 'langchain'
  | 'langgraph'
  | 'gemini'
  | 'nextjs'
  | 'react'
  | 'typescript'
  | 'tailwind'
  | 'vite'
  | 'pytorch'
  | 'yolo'
  | 'mysql'
  | 'pandas'
  | 'docker'
  | 'whisper'
  | 'mistral'
  | 'chromadb';

export interface TechItem {
  id: TechId;
  name: string;
}

export interface FeaturedProject {
  index: string;
  id: string;
  name: string;
  problem: string;
  about: string;
  technologies: TechItem[];
  githubUrl: string;
  liveUrl: string | null;
  windowLabel: string;
  screenshotSrc: string;
  screenshotWidth: number;
  screenshotHeight: number;
  iframeAllow?: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    index: '01',
    id: 'agenthub',
    name: 'AgentHub',
    problem:
      'General-purpose AI assistants often struggle to provide reliable, source-backed answers to specialized questions. Finding trustworthy information across different domains usually requires searching multiple platforms.',
    about:
      'AgentHub is a multi-agent intelligence platform that connects six specialized AI agents with 10 external APIs. It retrieves domain-specific information, presents structured visual evidence with source citations, and uses deterministic intent routing to select the appropriate agent without additional LLM calls.',
    technologies: [
      { id: 'python', name: 'Python' },
      { id: 'fastapi', name: 'FastAPI' },
      { id: 'langgraph', name: 'LangGraph' },
      { id: 'langchain', name: 'LangChain' },
      { id: 'gemini', name: 'Google Gemini' },
      { id: 'nextjs', name: 'Next.js' },
      { id: 'react', name: 'React' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'tailwind', name: 'Tailwind CSS' },
    ],
    githubUrl: 'https://github.com/ranjeet22/agenthub',
    liveUrl: 'https://agenthub-n86m.onrender.com/',
    windowLabel: 'agenthub-n86m.onrender.com',
    screenshotSrc: '/images/agenthub.webp',
    screenshotWidth: 1024,
    screenshotHeight: 575,
  },
  {
    index: '02',
    id: 'visionx',
    name: 'VisionX',
    problem:
      'Identifying waste and knowing how to dispose of it correctly can be confusing. Incorrect waste segregation contributes to recycling contamination and inefficient waste management.',
    about:
      'VisionX combines computer vision and conversational AI to identify everyday waste and provide contextual disposal guidance. Its concurrent YOLOv8 and Roboflow detection pipeline integrates with a voice-enabled AI assistant, featuring safety guardrails, multi-model LLM failover and a deterministic knowledge-base fallback.',
    technologies: [
      { id: 'python', name: 'Python' },
      { id: 'fastapi', name: 'FastAPI' },
      { id: 'pytorch', name: 'PyTorch' },
      { id: 'yolo', name: 'YOLOv8' },
      { id: 'react', name: 'React' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'vite', name: 'Vite' },
      { id: 'mysql', name: 'MySQL' },
    ],
    githubUrl: 'https://github.com/ranjeet22/visionx',
    liveUrl: 'https://visionx-cuqo.onrender.com/',
    windowLabel: 'visionx-cuqo.onrender.com',
    screenshotSrc: '/images/visionx.webp',
    screenshotWidth: 1024,
    screenshotHeight: 575,
    iframeAllow: 'camera; microphone',
  },
  {
    index: '03',
    id: 'diagnosis',
    name: 'Diagnōsis',
    problem:
      'Exploring healthcare datasets often requires technical expertise and time-consuming manual analysis, making it difficult to quickly uncover meaningful patterns and insights.',
    about:
      'Diagnōsis is an AI-powered healthcare analytics platform that transforms clinical datasets into interactive dashboards and conversational insights. It combines automated schema mapping, statistical analysis and natural-language queries to make healthcare data easier to explore and understand.',
    technologies: [
      { id: 'python', name: 'Python' },
      { id: 'fastapi', name: 'FastAPI' },
      { id: 'pandas', name: 'Pandas' },
      { id: 'gemini', name: 'Google Gemini' },
      { id: 'react', name: 'React' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'vite', name: 'Vite' },
      { id: 'docker', name: 'Docker' },
    ],
    githubUrl: 'https://github.com/ranjeet22/diagnosis',
    liveUrl: 'https://diagnosis-frontend-fvg5.onrender.com/',
    windowLabel: 'diagnosis-frontend-fvg5.onrender.com',
    screenshotSrc: '/images/diagnosis.webp',
    screenshotWidth: 1024,
    screenshotHeight: 575,
  },
  {
    index: '04',
    id: 'omnivision',
    name: 'OmniVision',
    problem:
      'Long videos, meetings and lectures contain valuable information, but finding specific answers or extracting important insights often requires reviewing the entire recording.',
    about:
      'OmniVision transforms videos and audio recordings into searchable knowledge through multilingual transcription, AI-powered summarization and conversational RAG. It extracts key decisions and action items while allowing users to ask questions about the content using semantic retrieval.',
    technologies: [
      { id: 'python', name: 'Python' },
      { id: 'flask', name: 'Flask' },
      { id: 'pytorch', name: 'PyTorch' },
      { id: 'whisper', name: 'Whisper' },
      { id: 'langchain', name: 'LangChain' },
      { id: 'mistral', name: 'Mistral AI' },
      { id: 'chromadb', name: 'ChromaDB' },
      { id: 'react', name: 'React' },
      { id: 'tailwind', name: 'Tailwind CSS' },
    ],
    githubUrl: 'https://github.com/ranjeet22/OmniVision',
    liveUrl: null,
    windowLabel: 'omnivision · local runtime',
    screenshotSrc: '/images/omnivision.webp',
    screenshotWidth: 1920,
    screenshotHeight: 1070,
  },
];
