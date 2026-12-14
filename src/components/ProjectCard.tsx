import { memo, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import type { LabPlaceholderType, ProjectLabItem } from '../data/projectLab';
import { assetUrl } from '../utils/assetUrl';
import { BrandIcon } from './BrandIcons';

function LabPlaceholder({ type }: { type?: LabPlaceholderType }) {
  if (type === 'research-pipeline') {
    return (
      <svg viewBox="0 0 320 180" fill="none" className="lab-placeholder-svg" aria-hidden="true">
        <rect x="24" y="72" width="54" height="36" rx="8" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
        <rect x="96" y="72" width="54" height="36" rx="8" stroke="currentColor" strokeWidth="1.5" opacity="0.8" />
        <rect x="168" y="72" width="54" height="36" rx="8" stroke="currentColor" strokeWidth="1.5" opacity="0.9" />
        <rect x="240" y="72" width="56" height="36" rx="8" stroke="#60A5FA" strokeWidth="1.6" />
        <path d="M78 90h18M150 90h18M222 90h18" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="51" cy="90" r="4" fill="#34D399" />
        <circle cx="123" cy="90" r="4" fill="#60A5FA" />
        <circle cx="195" cy="90" r="4" fill="#A78BFA" />
        <circle cx="268" cy="90" r="4" fill="#FBBF24" />
      </svg>
    );
  }

  if (type === 'github-city') {
    return (
      <svg viewBox="0 0 320 180" fill="none" className="lab-placeholder-svg" aria-hidden="true">
        <line x1="36" y1="142" x2="284" y2="142" stroke="currentColor" strokeWidth="1.4" opacity="0.35" />
        <rect x="52" y="102" width="24" height="40" rx="3" stroke="#10B981" strokeWidth="1.5" fill="#10B981" fillOpacity="0.12" />
        <rect x="86" y="74" width="28" height="68" rx="3" stroke="#3B82F6" strokeWidth="1.5" fill="#3B82F6" fillOpacity="0.12" />
        <rect x="124" y="46" width="32" height="96" rx="3" stroke="#8B5CF6" strokeWidth="1.5" fill="#8B5CF6" fillOpacity="0.14" />
        <rect x="166" y="32" width="34" height="110" rx="3" stroke="#EC4899" strokeWidth="1.5" fill="#EC4899" fillOpacity="0.15" />
        <line x1="183" y1="18" x2="183" y2="32" stroke="#EC4899" strokeWidth="1.5" />
        <circle cx="183" cy="16" r="2.5" fill="#EF4444" />
        <rect x="210" y="84" width="26" height="58" rx="3" stroke="#3B82F6" strokeWidth="1.5" fill="#3B82F6" fillOpacity="0.12" />
        <rect x="246" y="114" width="22" height="28" rx="3" stroke="#10B981" strokeWidth="1.5" fill="#10B981" fillOpacity="0.12" />
      </svg>
    );
  }

  if (type === 'mnist-grid') {
    return (
      <svg viewBox="0 0 320 180" fill="none" className="lab-placeholder-svg" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3, 4].map((col) => {
            const active =
              (row === 0 && col >= 1 && col <= 3) ||
              (row === 1 && col === 3) ||
              (row === 2 && col >= 1 && col <= 3) ||
              (row === 3 && col === 1) ||
              (row === 4 && col >= 1 && col <= 3);
            return (
              <rect
                key={`${row}-${col}`}
                x={110 + col * 20}
                y={40 + row * 20}
                width="16"
                height="16"
                rx="3"
                fill={active ? '#F7931E' : 'currentColor'}
                fillOpacity={active ? 0.78 : 0.08}
                stroke="currentColor"
                strokeOpacity={0.18}
              />
            );
          })
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 180" fill="none" className="lab-placeholder-svg" aria-hidden="true">
      {[56, 90, 124].map((y, i) => (
        <g key={`l1-${i}`}>
          <line x1="76" y1={y} x2="148" y2="68" stroke="currentColor" strokeOpacity="0.22" />
          <line x1="76" y1={y} x2="148" y2="112" stroke="currentColor" strokeOpacity="0.22" />
          <circle cx="76" cy={y} r="7" stroke="#60A5FA" strokeWidth="1.6" fill="#60A5FA" fillOpacity="0.15" />
        </g>
      ))}
      {[68, 112].map((y, i) => (
        <g key={`l2-${i}`}>
          <line x1="148" y1={y} x2="220" y2="90" stroke="currentColor" strokeOpacity="0.28" />
          <circle cx="148" cy={y} r="8" stroke="#A78BFA" strokeWidth="1.6" fill="#A78BFA" fillOpacity="0.15" />
        </g>
      ))}
      <circle cx="220" cy="90" r="10" stroke="#F59E0B" strokeWidth="1.8" fill="#F59E0B" fillOpacity="0.2" />
    </svg>
  );
}

interface ProjectCardProps {
  project: ProjectLabItem;
  isDuplicate?: boolean;
}

export const ProjectCard = memo(function ProjectCard({
  project,
  isDuplicate = false,
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={project.repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="lab-card"
      aria-hidden={isDuplicate || undefined}
      tabIndex={isDuplicate ? -1 : undefined}
      aria-label={isDuplicate ? undefined : `${project.name} — Open GitHub repository`}
    >
      <div className="lab-card-thumb">
        {project.imagePath && !imgError ? (
          <img
            src={assetUrl(project.imagePath)}
            alt={isDuplicate ? '' : `${project.name} preview`}
            width={720}
            height={405}
            loading="lazy"
            decoding="async"
            className="lab-card-img"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="lab-card-placeholder">
            <LabPlaceholder type={project.placeholderType} />
          </div>
        )}
      </div>

      <div className="lab-card-body">
        <h3 className="lab-card-title">{project.name}</h3>
        <p className="lab-card-desc">{project.description}</p>

        <div className="lab-card-footer">
          <div className="lab-card-techs" aria-label={isDuplicate ? undefined : 'Technologies'}>
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech.id}
                className="lab-tech-icon"
                title={tech.name}
                aria-label={isDuplicate ? undefined : tech.name}
              >
                <BrandIcon id={tech.id} />
              </span>
            ))}
          </div>

          <span className="lab-card-ext" aria-hidden="true">
            <Github size={14} />
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </a>
  );
});
