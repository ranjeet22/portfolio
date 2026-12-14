import type { LabTechId } from '../components/BrandIcons';

export interface LabTechItem {
  id: LabTechId;
  name: string;
}

export type LabPlaceholderType =
  | 'research-pipeline'
  | 'github-city'
  | 'mnist-grid'
  | 'ann-graph';

export interface ProjectLabItem {
  id: string;
  name: string;
  description: string;
  repoUrl: string;
  imagePath: string | null;
  placeholderType?: LabPlaceholderType;
  technologies: LabTechItem[];
}

export const PROJECT_LAB_ITEMS: ProjectLabItem[] = [
  {
    id: 'multi-agent-research-system',
    name: 'Multi-Agent Research System',
    description: 'AI-powered research pipeline for web search, information extraction, report generation and critique.',
    repoUrl: 'https://github.com/ranjeet22/Multi-Agent-Research-System',
    imagePath: null,
    placeholderType: 'research-pipeline',
    technologies: [
      { id: 'python', name: 'Python' },
      { id: 'langchain', name: 'LangChain' },
      { id: 'gemini', name: 'Google Gemini' },
      { id: 'streamlit', name: 'Streamlit' },
    ],
  },
  {
    id: 'simple-rag-from-scratch',
    name: 'Simple RAG from Scratch',
    description: 'Conversational RAG application for querying uploaded content using local AI models.',
    repoUrl: 'https://github.com/ranjeet22/Simple-RAG-from-scratch',
    imagePath: '/images/lab/simple-rag.webp',
    technologies: [
      { id: 'python', name: 'Python' },
      { id: 'streamlit', name: 'Streamlit' },
      { id: 'ollama', name: 'Ollama' },
    ],
  },
  {
    id: 'youtube-video-recommendation',
    name: 'YouTube Video Recommendation System',
    description: 'Content-based recommendation system for discovering relevant YouTube videos.',
    repoUrl: 'https://github.com/ranjeet22/Youtube-Video-Recommendation-System',
    imagePath: '/images/lab/youtube-recs.webp',
    technologies: [
      { id: 'python', name: 'Python' },
      { id: 'fastapi', name: 'FastAPI' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'mysql', name: 'MySQL' },
    ],
  },
  {
    id: 'proximity-protect',
    name: 'ProximityProtect',
    description: 'Real-time child safety tracking with geo-fencing and alerts.',
    repoUrl: 'https://github.com/ranjeet22/ProximityProtect',
    imagePath: '/images/lab/proximity-protect.webp',
    technologies: [
      { id: 'javascript', name: 'JavaScript' },
      { id: 'firebase', name: 'Firebase' },
      { id: 'leaflet', name: 'Leaflet' },
    ],
  },
  {
    id: 'github-city',
    name: 'GitHub City',
    description: 'An interactive 3D city generated from GitHub contribution activity.',
    repoUrl: 'https://github.com/ranjeet22/github-city',
    imagePath: null,
    placeholderType: 'github-city',
    technologies: [
      { id: 'threejs', name: 'Three.js' },
      { id: 'react', name: 'React' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'express', name: 'Express' },
    ],
  },
  {
    id: 'supplement-sales-dashboard',
    name: 'Supplement Sales Data Analysis Dashboard',
    description: 'Power BI dashboard analyzing $22.91M in supplement sales.',
    repoUrl: 'https://github.com/ranjeet22/Supplement-Sales-Data-Analysis-Dashboard',
    imagePath: '/images/lab/supplement-sales.webp',
    technologies: [{ id: 'powerbi', name: 'Power BI' }],
  },
  {
    id: 'marketing-funnel-analysis',
    name: 'Marketing Funnel Analysis',
    description: 'Olist e-commerce funnel analysis across 842 closed deals.',
    repoUrl: 'https://github.com/ranjeet22/FUTURE_DS_03',
    imagePath: '/images/lab/marketing-funnel.webp',
    technologies: [
      { id: 'python', name: 'Python' },
      { id: 'pandas', name: 'Pandas' },
      { id: 'seaborn', name: 'Seaborn' },
    ],
  },
  {
    id: 'customer-churn-prediction',
    name: 'Customer Churn Prediction',
    description: 'Neural network for predicting bank customer churn, paired with a Power BI dashboard.',
    repoUrl: 'https://github.com/ranjeet22/FUTURE_DS_02',
    imagePath: '/images/lab/customer-churn.webp',
    technologies: [
      { id: 'python', name: 'Python' },
      { id: 'tensorflow', name: 'TensorFlow' },
      { id: 'sklearn', name: 'Scikit-learn' },
      { id: 'powerbi', name: 'Power BI' },
    ],
  },
  {
    id: 'hr-cold-email-n8n',
    name: 'HR Cold Email Automation using n8n',
    description: 'Automated email outreach workflow built using n8n.',
    repoUrl: 'https://github.com/ranjeet22/HR-Cold-Email-Automation-using-n8n',
    imagePath: '/images/lab/hr-n8n.webp',
    technologies: [{ id: 'n8n', name: 'n8n' }],
  },
  {
    id: 'mnist-classification',
    name: 'MNIST Classification',
    description: 'Handwritten digit recognition notebook on the MNIST dataset.',
    repoUrl: 'https://github.com/ranjeet22/mnist-classification',
    imagePath: null,
    placeholderType: 'mnist-grid',
    technologies: [
      { id: 'python', name: 'Python' },
      { id: 'tensorflow', name: 'TensorFlow' },
      { id: 'keras', name: 'Keras' },
      { id: 'sklearn', name: 'Scikit-learn' },
    ],
  },
  {
    id: 'churn-modeling-ann',
    name: 'Churn Modeling ANN',
    description: 'Artificial neural network predicting customer churn in Keras.',
    repoUrl: 'https://github.com/ranjeet22/Churn-Modeling-ANN',
    imagePath: null,
    placeholderType: 'ann-graph',
    technologies: [
      { id: 'python', name: 'Python' },
      { id: 'tensorflow', name: 'TensorFlow' },
      { id: 'keras', name: 'Keras' },
      { id: 'pandas', name: 'Pandas' },
    ],
  },
  {
    id: 'rotating-donut-python',
    name: 'Rotating Donut in Python',
    description: 'Real-time 3D ASCII torus rendered in Pygame.',
    repoUrl: 'https://github.com/ranjeet22/Rotating-Donut-in-python',
    imagePath: '/images/lab/rotating-donut.webp',
    technologies: [
      { id: 'python', name: 'Python' },
      { id: 'pygame', name: 'Pygame' },
    ],
  },
];
