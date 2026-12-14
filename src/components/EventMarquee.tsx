import { useEffect } from 'react';
import type { EventPhotoItem } from '../data/events';
import { EventPhotoCard } from './EventPhotoCard';

interface EventMarqueeProps {
  events: EventPhotoItem[];
  selectedIndex: number | null;
  onSelectIndex: (index: number | null) => void;
  onOpenViewer: (index: number) => void;
  viewportRef: React.RefObject<HTMLDivElement | null>;
  trackRef: React.RefObject<HTMLDivElement | null>;
  groupRef: React.RefObject<HTMLDivElement | null>;
  handlers: React.HTMLAttributes<HTMLDivElement>;
}

export function EventMarquee({
  events,
  selectedIndex,
  onSelectIndex,
  onOpenViewer,
  viewportRef,
  trackRef,
  groupRef,
  handlers,
}: EventMarqueeProps) {
  useEffect(() => {
    if (selectedIndex === null) return;
    const onDocClick = (e: MouseEvent) => {
      if (viewportRef.current && !viewportRef.current.contains(e.target as Node)) {
        onSelectIndex(null);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [selectedIndex, onSelectIndex, viewportRef]);

  return (
    <div
      ref={viewportRef}
      className="events-marquee-viewport"
      role="region"
      aria-label="Events photographic filmstrip"
      {...handlers}
    >
      <div ref={trackRef} className="events-marquee-track">
        <div ref={groupRef} className="events-marquee-group">
          {events.map((ev, idx) => (
            <EventPhotoCard
              key={ev.id}
              event={ev}
              index={idx}
              isSelected={selectedIndex === idx}
              onSelect={(i) => onSelectIndex(selectedIndex === i ? null : i)}
              onOpenViewer={onOpenViewer}
            />
          ))}
        </div>

        <div className="events-marquee-group events-marquee-dup" aria-hidden="true">
          {events.map((ev, idx) => (
            <EventPhotoCard
              key={`${ev.id}-dup`}
              event={ev}
              index={idx}
              isSelected={false}
              isDuplicate
              onSelect={() => {}}
              onOpenViewer={onOpenViewer}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
