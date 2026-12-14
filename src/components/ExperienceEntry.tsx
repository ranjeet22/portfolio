import { memo } from 'react';
import { ExternalLink } from 'lucide-react';
import type { ExperienceItem } from '../data/experience';
import { assetUrl } from '../utils/assetUrl';
import { ExperienceMetrics } from './ExperienceMetrics';
import { PhotoFanGallery } from './PhotoFanGallery';

function OrganizationLogo({ type, org }: { type: ExperienceItem['logoType']; org: string }) {
  if (type === 'google') {
    return (
      <div className="exp-logo-box" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="exp-logo-svg">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
      </div>
    );
  }

  const logoSrc =
    type === 'future-interns'
      ? '/images/logos/future-interns-logo.webp'
      : '/images/logos/dseu-logo.png';

  return (
    <div className="exp-logo-box exp-logo-light-plate" aria-hidden="true">
      <img src={assetUrl(logoSrc)} alt={`${org} logo`} className="exp-logo-img" loading="lazy" />
    </div>
  );
}

export const ExperienceEntry = memo(function ExperienceEntry({
  item,
  isLast,
}: {
  item: ExperienceItem;
  isLast: boolean;
}) {
  return (
    <article className="exp-entry">
      {/* Left Column: Minimal Timeline + Experience Info */}
      <div className="exp-info-col">
        <div className="exp-timeline-rail" aria-hidden="true">
          <span
            className="exp-timeline-node"
            style={{ backgroundColor: item.accentColor }}
          />
          {!isLast && <span className="exp-timeline-line" />}
        </div>

        <div className="exp-content">
          <div className="exp-header">
            <OrganizationLogo type={item.logoType} org={item.organization} />
            <div className="exp-header-text">
              <h3 className="exp-role">{item.role}</h3>
              <p className="exp-org">{item.organization}</p>
            </div>
          </div>

          <p className="exp-meta">
            <span>{item.duration}</span>
            <span className="exp-sep" aria-hidden="true">·</span>
            <span>{item.type}</span>
          </p>

          <p className="exp-desc">{item.description}</p>

          {item.prominentAchievement && (
            <div className="exp-achievement">
              <span
                className="exp-achievement-dot"
                style={{ backgroundColor: item.accentColor }}
                aria-hidden="true"
              />
              <span className="exp-achievement-text" style={{ color: item.accentColor }}>
                {item.prominentAchievement}
              </span>
            </div>
          )}

          {item.highlights && item.highlights.length > 0 && (
            <ul className="exp-highlights">
              {item.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}

          {item.metrics && item.metrics.length > 0 && (
            <ExperienceMetrics metrics={item.metrics} accentColor={item.accentColor} />
          )}

          {item.projects && item.projects.length > 0 && (
            <div className="exp-projects-list">
              {item.projects.map((proj) => (
                <a
                  key={proj.name}
                  href={proj.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="exp-project-link"
                >
                  <div className="exp-project-text">
                    <span className="exp-project-name">{proj.name}</span>
                    <span className="exp-project-summary">{proj.summary}</span>
                  </div>
                  <ExternalLink size={14} className="exp-project-ext" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}

          <p className="exp-skills" aria-label="Skills">
            {item.skills.join(' · ')}
          </p>
        </div>
      </div>

      {/* Right Column: Interactive Floating Photo Fan Gallery */}
      <div className="exp-gallery-col">
        <PhotoFanGallery photos={item.photos} />
      </div>
    </article>
  );
});
