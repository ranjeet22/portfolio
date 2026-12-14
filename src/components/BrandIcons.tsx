import type { TechId } from '../data/featuredProjects';

export type LabTechId =
  | TechId
  | 'streamlit'
  | 'ollama'
  | 'javascript'
  | 'firebase'
  | 'leaflet'
  | 'threejs'
  | 'express'
  | 'powerbi'
  | 'seaborn'
  | 'tensorflow'
  | 'keras'
  | 'sklearn'
  | 'n8n'
  | 'pygame';

export function BrandIcon({ id }: { id: LabTechId }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2c-4.9 0-4.6 2.1-4.6 2.1v2.2h4.7v.7H5.4S2 6.6 2 11.6s2.9 4.8 2.9 4.8h1.7v-2.3s-.1-2.9 2.9-2.9h4.8s2.7 0 2.7-2.6V4.6S17.4 2 11.9 2zm-2.6 1.5c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.9 0 4.6-2.1 4.6-2.1v-2.2H12v-.7h6.6s3.4.4 3.4-4.6-2.9-4.8-2.9-4.8h-1.7v2.3s.1 2.9-2.9 2.9H9.7s-2.7 0-2.7 2.6v4s-.4 2.6 5.1 2.6zm2.6-1.5c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z"
          />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path fill="#FFFFFF" d="M12.8 5.5L7.5 13h4l-.8 5.5L16.5 11h-4l.3-5.5z" />
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <path
            d="M9 3h6M10 3v5.2L5.2 17.4A2 2 0 0 0 7 20h10a2 2 0 0 0 1.8-2.6L14 8.2V3"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.5 15h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case 'langchain':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <path
            d="M8.5 14.5l-2 2a3.2 3.2 0 0 1-4.5-4.5l3-3a3.2 3.2 0 0 1 4.5 0M15.5 9.5l2-2a3.2 3.2 0 0 1 4.5 4.5l-3 3a3.2 3.2 0 0 1-4.5 0M9 12h6"
            stroke="#10B981"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'langgraph':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <circle cx="6" cy="7" r="2.5" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="18" cy="7" r="2.5" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="12" cy="18" r="2.5" stroke="#38BDF8" strokeWidth="2" />
          <path d="M8.5 7h7M7.3 9.1l3.4 6.8M16.7 9.1l-3.4 6.8" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <defs>
            <linearGradient id="gemini-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4E86F8" />
              <stop offset="100%" stopColor="#B86DF5" />
            </linearGradient>
          </defs>
          <path
            fill="url(#gemini-grad)"
            d="M12 2c.7 5.3 4.7 9.3 10 10-5.3.7-9.3 4.7-10 10-.7-5.3-4.7-9.3-10-10 5.3-.7 9.3-4.7 10-10z"
          />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.5 16V8.5l8 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.5v4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M6.5 11.2h5.2v1.4H9.9v5.9H8.3v-5.9H6.5v-1.4zm6.4 5.6c.6.4 1.3.6 2 .6.9 0 1.4-.3 1.4-.9 0-.6-.5-.8-1.5-1.1-1.3-.4-2.1-1-2.1-2.2 0-1.3 1-2.2 2.6-2.2.8 0 1.5.2 2 .4l-.4 1.3c-.4-.2-1-.4-1.6-.4-.7 0-1.1.3-1.1.7 0 .5.4.7 1.4 1 1.4.4 2.2 1 2.2 2.3 0 1.3-1 2.3-2.9 2.3-.9 0-1.8-.2-2.4-.6l.4-1.2z"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <path
            fill="#06B6D4"
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-.9-2-2-4.6-2zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-.9-2-2-4.6-2z"
          />
        </svg>
      );
    case 'vite':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <path fill="#646CFF" d="M21 4.5L12.4 20.3c-.2.4-.7.4-.9 0L3 4.5c-.2-.4.1-.9.6-.8L12 5.4l8.4-1.7c.5-.1.8.4.6.8z" />
          <path fill="#FFD62E" d="M16.2 3.2L10.3 4.4l-.6 6.2 2.6-.6-.7 3.7 2.2-.5-1.4 4.5 5.6-9.5-2.7.5.9-5.5z" />
        </svg>
      );
    case 'pytorch':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <path
            d="M16.5 7.5a6.5 6.5 0 1 1-9.2 0L12 2.8v3.2"
            stroke="#EE4C2C"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="15.2" cy="5.5" r="1.3" fill="#EE4C2C" />
        </svg>
      );
    case 'yolo':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" stroke="#00B4D8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="3" stroke="#00B4D8" strokeWidth="2" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#4479A1" strokeWidth="1.9" />
          <path d="M4.5 6.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5" stroke="#4479A1" strokeWidth="1.9" />
          <path d="M4.5 11.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5" stroke="#F29111" strokeWidth="1.9" />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <rect x="6" y="4" width="2.4" height="7" rx="0.8" fill="#150458" className="tech-pandas-dark" />
          <rect x="6" y="13" width="2.4" height="7" rx="0.8" fill="#150458" className="tech-pandas-dark" />
          <rect x="10.8" y="8.5" width="2.4" height="3" rx="0.8" fill="#FFCA00" />
          <rect x="10.8" y="13.5" width="2.4" height="7" rx="0.8" fill="#150458" className="tech-pandas-dark" />
          <rect x="15.6" y="4" width="2.4" height="11" rx="0.8" fill="#E70488" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <path
            fill="#2496ED"
            d="M13 7h2.4v2.3H13V7zm-3 0h2.4v2.3H10V7zm-3 0h2.4v2.3H7V7zm3-3h2.4v2.3H10V4zm3 0h2.4v2.3H13V4zm7.4 6.2c-.5-.4-1.5-.5-2.3-.3-.2-.9-.8-1.7-1.6-2.2l-.4-.3-.3.4c-.4.6-.6 1.4-.4 2.1.1.4.3.9.6 1.2H3.1c-.4 2.5.4 5.2 2.4 6.7 1.4 1 3.3 1.4 5.4 1.4 4.7 0 8.2-2.1 9.8-6 .9 0 2-.1 2.6-1 .2-.3.4-.8.5-1.2l-.4-.8h-3z"
          />
        </svg>
      );
    case 'whisper':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <path d="M4 12v0M8 8v8M12 5v14M16 9v6M20 11v2" stroke="#10A37F" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case 'mistral':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <rect x="3" y="5" width="4" height="4" fill="#F7D046" />
          <rect x="17" y="5" width="4" height="4" fill="#F7D046" />
          <rect x="3" y="9" width="7" height="4" fill="#F2A73B" />
          <rect x="14" y="9" width="7" height="4" fill="#F2A73B" />
          <rect x="3" y="13" width="18" height="3.5" fill="#EE792F" />
          <rect x="3" y="16.5" width="4" height="3.5" fill="#EA4C23" />
          <rect x="10" y="16.5" width="4" height="3.5" fill="#EA4C23" />
          <rect x="17" y="16.5" width="4" height="3.5" fill="#EA4C23" />
        </svg>
      );
    case 'chromadb':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <circle cx="9.5" cy="12" r="5.5" stroke="#FF6B35" strokeWidth="2" />
          <circle cx="14.5" cy="12" r="5.5" stroke="#3B82F6" strokeWidth="2" />
        </svg>
      );
    case 'streamlit':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <path fill="#FF4B4B" d="M12 4L21 9.5 12 15 3 9.5 12 4z" />
          <path fill="#FF8C8C" d="M3 13.5l9 5.5 9-5.5v2.8L12 21.8 3 16.3v-2.8z" />
        </svg>
      );
    case 'ollama':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="12" height="13" rx="6" stroke="currentColor" strokeWidth="1.9" />
          <path d="M9 6V3.8M15 6V3.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="10" cy="11.5" r="1.1" fill="currentColor" />
          <circle cx="14" cy="11.5" r="1.1" fill="currentColor" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
          <path
            fill="#111111"
            d="M10.8 16.2c0 1.7-.9 2.6-2.4 2.6-.9 0-1.6-.4-2-1l1.1-.8c.2.4.5.6.9.6.5 0 .8-.3.8-1v-4.8h1.6v4.4zm2.1.5c.5.5 1.2.8 2 .8.9 0 1.4-.4 1.4-.9 0-.6-.4-.8-1.4-1.2l-.5-.2c-1.3-.5-2-1.1-2-2.3 0-1.2 1-2.1 2.5-2.1 1.1 0 1.9.4 2.4 1.1l-1.1.8c-.3-.4-.8-.6-1.3-.6-.6 0-1 .3-1 .8 0 .5.3.7 1.3 1.1l.5.2c1.5.5 2.2 1.2 2.2 2.4 0 1.4-1.1 2.3-2.9 2.3-1.3 0-2.3-.5-2.9-1.3l1.1-.9z"
          />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <path fill="#FFA000" d="M5.5 17.5L8.2 4.2c.1-.6.9-.7 1.2-.2l2.8 5.2-6.7 8.3z" />
          <path fill="#F57C00" d="M5.5 17.5l6.7-8.3 2.4-2.5c.4-.4 1.1-.2 1.2.4l2.7 10.4-6.5 3.6-6.5-3.6z" />
          <path fill="#FFCA28" d="M5.5 17.5l10.2-6.4 2.8 6.4-6.5 3.6-6.5-3.6z" />
        </svg>
      );
    case 'leaflet':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <path
            fill="#199900"
            d="M19.5 4.5C12.5 4.5 6.5 9.2 5.5 16.5c-.2 1.5.3 2.7 1.2 3.1.9.3 2-.2 2.9-1.1 3.7-3.6 7.5-7.8 9.9-14z"
          />
          <path d="M6.5 18.5L15 10" stroke="#A7F3D0" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'threejs':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <path d="M12 3L20.5 18.5H3.5L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 9L16 16.5H8L12 9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <path d="M4 15c0-3 2-5 4.5-5s4 2 4 4.5H5.5c.3 1.7 1.5 2.7 3.2 2.7 1.1 0 2-.4 2.7-1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M14.5 10l5 7M19.5 10l-5 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'powerbi':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#E6AD10" />
          <rect x="10.2" y="9" width="3.5" height="11" rx="1" fill="#F2C811" />
          <rect x="16.5" y="4.5" width="3.5" height="15.5" rx="1" fill="#F9E063" />
        </svg>
      );
    case 'seaborn':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <path d="M4 17c3-6 5-6 8 0s5 2 8-8" stroke="#4C72B0" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="8" cy="12" r="1.7" fill="#55A868" />
          <circle cx="15" cy="15" r="1.7" fill="#C44E52" />
        </svg>
      );
    case 'tensorflow':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <path fill="#FF6F00" d="M12 2.5L4 7v4l5.5-3.2V21l2.5 1.4V2.5z" />
          <path fill="#FFA800" d="M12 2.5v19.9l2.5-1.4v-6.6l3 1.7v-3l-3-1.7V7.8L20 11V7l-8-4.5z" />
        </svg>
      );
    case 'keras':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#D00000" />
          <path fill="#FFFFFF" d="M8 7h2.2v4.6L14.4 7H17l-4.5 4.8L17.2 17h-2.7l-3.6-4.1-.7.7V17H8V7z" />
        </svg>
      );
    case 'sklearn':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <circle cx="9.5" cy="13" r="6" fill="#3499CD" fillOpacity="0.9" />
          <circle cx="15.5" cy="10.5" r="4.5" fill="#F7931E" fillOpacity="0.92" />
        </svg>
      );
    case 'n8n':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <circle cx="5.5" cy="12" r="2.3" stroke="#EA4B71" strokeWidth="2" />
          <circle cx="12" cy="7.5" r="2.3" stroke="#EA4B71" strokeWidth="2" />
          <circle cx="18.5" cy="12" r="2.3" stroke="#EA4B71" strokeWidth="2" />
          <circle cx="12" cy="16.5" r="2.3" stroke="#EA4B71" strokeWidth="2" />
          <path d="M7.6 10.8l2.3-2M14.1 8.8l2.3 2M7.6 13.2l2.3 2" stroke="#EA4B71" strokeWidth="1.8" />
        </svg>
      );
    case 'pygame':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="16" height="12" rx="5" stroke="#22C55E" strokeWidth="1.9" />
          <path d="M8.5 10.5v3M7 12h3" stroke="#22C55E" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="15" cy="11.2" r="1" fill="#FACC15" />
          <circle cx="17" cy="12.8" r="1" fill="#60A5FA" />
        </svg>
      );
  }
}
