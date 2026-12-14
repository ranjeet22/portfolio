import { memo } from 'react';
import type { BadgeInfo } from '../data/codingActivity';
import { assetUrl } from '../utils/assetUrl';

interface FloatingBadgeProps {
  badge: BadgeInfo;
  index: number;
  isActive: boolean;
  onActivate: (id: string) => void;
  onDeactivate: () => void;
}

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export const FloatingBadge = memo(function FloatingBadge({
  badge,
  index,
  isActive,
  onActivate,
  onDeactivate,
}: FloatingBadgeProps) {
  return (
    <div
      className={`lc-badge-slot lc-badge-scale-${badge.scale === 1 ? 'lg' : badge.scale === 0.8 ? 'md' : 'sm'} lc-badge-pos-${index}`}
      style={{ '--badge-accent': badge.accentColor, '--float-delay': `${index * 0.45}s` } as React.CSSProperties}
    >
      <button
        type="button"
        className={`lc-badge-btn ${isActive ? 'is-active' : ''}`}
        aria-label={
          badge.achievedDate
            ? `${badge.officialName}, earned ${formatDate(badge.achievedDate)}`
            : badge.officialName
        }
        onMouseEnter={() => onActivate(badge.id)}
        onMouseLeave={onDeactivate}
        onFocus={() => onActivate(badge.id)}
        onBlur={onDeactivate}
        onClick={() => (isActive ? onDeactivate() : onActivate(badge.id))}
      >
        {/* Upright official badge artwork */}
        <img
          src={assetUrl(badge.imageSrc)}
          alt={badge.officialName}
          loading="lazy"
          decoding="async"
          className={`lc-badge-img ${badge.clipHex ? 'is-hex-clipped' : ''}`}
        />
      </button>

      {/* Floating tooltip */}
      <div className={`lc-badge-tooltip ${isActive ? 'is-visible' : ''}`} role="tooltip">
        <span className="lc-tooltip-name">{badge.officialName}</span>
        {badge.achievedDate && (
          <span className="lc-tooltip-date">Earned {formatDate(badge.achievedDate)}</span>
        )}
      </div>
    </div>
  );
});
