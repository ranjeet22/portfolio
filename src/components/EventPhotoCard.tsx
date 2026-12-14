import { memo } from 'react';
import { MapPin, Maximize2 } from 'lucide-react';
import type { EventPhotoItem } from '../data/events';
import { assetUrl } from '../utils/assetUrl';

interface EventPhotoCardProps {
  event: EventPhotoItem;
  index: number;
  isSelected: boolean;
  isDuplicate?: boolean;
  onSelect: (index: number) => void;
  onOpenViewer: (index: number) => void;
}

export const EventPhotoCard = memo(function EventPhotoCard({
  event,
  index,
  isSelected,
  isDuplicate = false,
  onSelect,
  onOpenViewer,
}: EventPhotoCardProps) {
  const handleCardClick = (e: React.MouseEvent) => {
    // On touch / coarse-pointer devices, first tap reveals details; second tap or expand opens viewer
    const isCoarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (isCoarse) {
      e.preventDefault();
      onSelect(index);
      return;
    }
    onOpenViewer(index);
  };

  return (
    <div
      className={`event-card ${isSelected ? 'is-selected' : ''}`}
      aria-hidden={isDuplicate || undefined}
    >
      <button
        type="button"
        className="event-card-trigger"
        tabIndex={isDuplicate ? -1 : undefined}
        aria-label={
          isDuplicate
            ? undefined
            : `${event.name} — ${event.location}. Click to view full photograph.`
        }
        onClick={handleCardClick}
      >
        <img
          src={assetUrl(event.thumbSrc)}
          alt={isDuplicate ? '' : event.alt}
          width={event.width}
          height={event.height}
          loading="lazy"
          decoding="async"
          className="event-card-img"
          style={event.objectPosition ? { objectPosition: event.objectPosition } : undefined}
        />

        <div className="event-card-scrim" aria-hidden="true">
          <div className="event-card-overlay-info">
            <h3 className="event-card-title">{event.name}</h3>
            <p className="event-card-location">
              <MapPin size={13} aria-hidden="true" />
              <span>{event.location}</span>
            </p>
          </div>
        </div>
      </button>

      {!isDuplicate && isSelected && (
        <button
          type="button"
          className="event-card-expand-btn"
          onClick={(e) => {
            e.stopPropagation();
            onOpenViewer(index);
          }}
          aria-label={`Expand ${event.name} photograph`}
          title="View full photograph"
        >
          <Maximize2 size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
});
