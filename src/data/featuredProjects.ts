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
      'General-purpose LLM chats frequently hallucinate or omit verifiable citations when answering domain-specific questions across research papers, books, space data, or environmental telemetry.',
    about:
      'A multi-agent information retrieval platform with intent routing across six specialized tool-using agents—Orby (OpenAlex & arXiv), Biblio (Open Library), Cosmo (NASA), Atlas (Wikidata), Breeze (OpenAQ), and Palette (The Met)—rendering structured visual evidence with source links and BYOK support.',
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
      'Municipal recycling streams suffer from high contamination because people struggle to identify how mixed everyday items should be sorted, handled, or disposed of safely.',
    about:
      'A dual-model computer vision and conversational AI platform combining Ultralytics YOLOv8 (person detection) and Roboflow (waste detection) with bounding-box normalization, a detection-aware Strands agent with local knowledge-base fallback, on-device speech-to-text via Cactus Compute Whistle, and MySQL authentication.',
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
      'Healthcare analysts need rapid cohort exploration and natural-language insights from clinical CSV datasets without storing sensitive patient records in persistent external databases.',
    about:
      'A clinical dataset analytics console that uses Google Gemini to map raw CSV columns onto healthcare schemas, computes high-speed local Pandas DAG aggregations entirely in memory with zero persistent patient log storage, and supports conversational cohort queries.',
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
      'Long-form video and audio recordings contain dense information that is tedious to scrub through, difficult to search semantically, and often spans English and Hinglish speech.',
    about:
      'A local multimodal RAG engine that ingests YouTube URLs or uploaded media via yt-dlp and FFmpeg, transcribes locally with OpenAI Whisper, handles Hinglish translation with Sarvam AI, indexes embeddings in ChromaDB, and powers conversational Q&A through Mistral AI.',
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
