export interface ExperiencePhoto {
  id: string;
  experienceId: string;
  type: 'photo' | 'poster' | 'certificate' | 'dashboard';
  thumbSrc: string;
  fullSrc: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface ExperienceMetric {
  value: string;
  label: string;
}

export interface InternshipProjectLink {
  name: string;
  summary: string;
  repoUrl: string;
}

export interface ExperienceItem {
  id: 'gsa' | 'future-interns' | 'editorial-head';
  role: string;
  organization: string;
  duration: string;
  type: string;
  accentColor: string;
  logoType: 'google' | 'future-interns' | 'dseu';
  description: string;
  prominentAchievement?: string;
  highlights?: string[];
  metrics?: ExperienceMetric[];
  projects?: InternshipProjectLink[];
  skills: string[];
  photos: ExperiencePhoto[];
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'gsa',
    role: 'Google Student Ambassador',
    organization: 'Google Gemini',
    duration: 'May 2026 – Present',
    type: 'Campus Leadership & Community Building',
    accentColor: '#4285F4',
    logoType: 'google',
    description:
      'As a Google Student Ambassador, I help students at DSEU explore the possibilities of artificial intelligence through hands-on learning, creative challenges and campus collaborations.',
    prominentAchievement: '100+ Students Reached',
    highlights: [
      'Engaged 100+ students through AI awareness and hands-on learning initiatives.',
      "Organized AI-powered events, including Battle of Bands and Freshers' Party Planning Night.",
      'Collaborated with university clubs to create opportunities for AI experimentation and creative learning.',
      'Completed Semester 1 of the Google Student Ambassador Program 2026.',
    ],
    skills: [
      'Leadership',
      'Community Building',
      'Generative AI',
      'Public Speaking',
      'Event Management',
    ],
    photos: [
      {
        id: 'gsa-poster',
        experienceId: 'gsa',
        type: 'poster',
        thumbSrc: '/images/experience/gsa-poster-thumb.webp',
        fullSrc: '/images/experience/gsa-poster-full.webp',
        width: 520,
        height: 652,
        alt: 'Ranjeet Singh #TeamGemini Google Student Ambassador 2026 promotional poster',
        caption: '#TeamGemini — Google Student Ambassador 2026 (GID: 6562)',
      },
      {
        id: 'gsa-kit',
        experienceId: 'gsa',
        type: 'photo',
        thumbSrc: '/images/experience/gsa-kit-thumb.webp',
        fullSrc: '/images/experience/gsa-kit-full.webp',
        width: 520,
        height: 389,
        alt: 'Google Student Ambassador 2026 welcome kit with apparel, cap, keychain, and welcome letter',
        caption: 'Google Student Ambassador 2026 Official Welcome Kit',
      },
      {
        id: 'gsa-explorer',
        experienceId: 'gsa',
        type: 'photo',
        thumbSrc: '/images/experience/gsa-explorer-thumb.webp',
        fullSrc: '/images/experience/gsa-explorer-full.webp',
        width: 520,
        height: 343,
        alt: '#TeamGemini Bronze The Explorer milestone kit with notebook and pen',
        caption: '#TeamGemini Bronze — The Explorer Milestone Kit',
      },
    ],
  },
  {
    id: 'future-interns',
    role: 'Data Analytics Intern',
    organization: 'Future Interns',
    duration: 'April 2026 – May 2026',
    type: 'Remote Internship',
    accentColor: '#4ADE80',
    logoType: 'future-interns',
    description:
      'Worked on three data science projects, using business intelligence, predictive modeling and statistical analysis to uncover meaningful insights from real-world datasets.',
    metrics: [
      { value: '3', label: 'Projects Completed' },
      { value: '$22.91M', label: 'Sales Analyzed' },
      { value: '0.87', label: 'ROC-AUC' },
    ],
    projects: [
      {
        name: 'Supplement Sales Analysis',
        summary: 'Developed an interactive Power BI dashboard using DAX and Power Query to analyze $22.91M in supplement sales.',
        repoUrl: 'https://github.com/ranjeet22/Supplement-Sales-Data-Analysis-Dashboard',
      },
      {
        name: 'Customer Churn Prediction',
        summary:
          'Developed a TensorFlow/Keras neural network for customer churn prediction using 10,000 customer records, achieving a reported 0.87 ROC-AUC.',
        repoUrl: 'https://github.com/ranjeet22/FUTURE_DS_02',
      },
      {
        name: 'Marketing Funnel Analysis',
        summary:
          'Analyzed 842 closed deals across 33 business segments to identify acquisition patterns and seller characteristics associated with revenue.',
        repoUrl: 'https://github.com/ranjeet22/FUTURE_DS_03',
      },
    ],
    skills: [
      'Python',
      'Power BI',
      'TensorFlow',
      'Pandas',
      'DAX',
      'Machine Learning',
      'Data Analytics',
    ],
    photos: [
      {
        id: 'fi-supplement',
        experienceId: 'future-interns',
        type: 'dashboard',
        thumbSrc: '/images/lab/supplement-sales.webp',
        fullSrc: '/images/lab/supplement-sales.webp',
        width: 720,
        height: 416,
        alt: 'Supplement Sales Data Analysis Power BI Dashboard showing $22.91M revenue',
        caption: 'Supplement Sales Analysis — 13-Visual Power BI Dashboard ($22.91M)',
      },
      {
        id: 'fi-churn',
        experienceId: 'future-interns',
        type: 'dashboard',
        thumbSrc: '/images/lab/customer-churn.webp',
        fullSrc: '/images/lab/customer-churn.webp',
        width: 720,
        height: 416,
        alt: 'Customer Churn Prediction ANN and Power BI dashboard',
        caption: 'Customer Churn Prediction — ANN (0.87 AUC-ROC) & Power BI',
      },
      {
        id: 'fi-funnel',
        experienceId: 'future-interns',
        type: 'dashboard',
        thumbSrc: '/images/lab/marketing-funnel.webp',
        fullSrc: '/images/lab/marketing-funnel.webp',
        width: 720,
        height: 425,
        alt: 'Olist Marketing Funnel Analysis visualization across business segments',
        caption: 'Marketing Funnel Analysis — 842 Closed Deals Across 33 Segments',
      },
    ],
  },
  {
    id: 'editorial-head',
    role: 'Editorial Head',
    organization: 'URJA Newsletter, DSEU',
    duration: 'Appointed January 2026',
    type: 'Editorial Leadership',
    accentColor: '#F59E0B',
    logoType: 'dseu',
    description:
      'Appointed as Editorial Head of URJA, the university newsletter at Bhai Parmanand Campus, DSEU. This role reflects my interest in creative communication, editorial leadership and student engagement beyond technology.',
    skills: [
      'Editorial Management',
      'Creative Writing',
      'Communication',
      'Team Coordination',
    ],
    photos: [
      {
        id: 'urja-cover',
        experienceId: 'editorial-head',
        type: 'photo',
        thumbSrc: '/images/experience/urja-cover-thumb.webp',
        fullSrc: '/images/experience/urja-cover-full.webp',
        width: 433,
        height: 563,
        alt: 'URJA Newsletter Vol. XXIX Jan-Feb 2026 Edition cover',
        caption: 'URJA Newsletter Vol. XXIX — Jan–Feb 2026 Edition Cover',
      },
      {
        id: 'urja-team',
        experienceId: 'editorial-head',
        type: 'photo',
        thumbSrc: '/images/experience/urja-team-thumb.webp',
        fullSrc: '/images/experience/urja-team-full.webp',
        width: 520,
        height: 292,
        alt: 'URJA editorial team in front of Bhai Parmanand DSEU Campus',
        caption: 'Editorial Team at Bhai Parmanand Campus, DSEU',
      },
    ],
  },
];
