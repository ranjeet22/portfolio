import { useCallback, useMemo, useState } from 'react';
import { EVENT_PHOTOS } from '../data/events';
import type { ExperiencePhoto } from '../data/experience';
import { useSeamlessMarquee } from '../hooks/useSeamlessMarquee';
import { MarqueeControls } from './MarqueeControls';
import { EventMarquee } from './EventMarquee';
import { PhotoViewer } from './PhotoViewer';

export function EventsSection() {
  const [pausedByUser, setPausedByUser] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const { viewportRef, trackRef, groupRef, stepBy, handlers } = useSeamlessMarquee({
    speedPxPerSec: 56,
    isPaused: pausedByUser || viewerIndex !== null || selectedIndex !== null,
  });

  const viewerPhotos: ExperiencePhoto[] = useMemo(
    () =>
      EVENT_PHOTOS.map((ev) => ({
        id: ev.id,
        experienceId: ev.eventId,
        type: 'photo',
        thumbSrc: ev.thumbSrc,
        fullSrc: ev.fullSrc,
        width: ev.width,
        height: ev.height,
        alt: ev.alt,
        caption: `${ev.name} — ${ev.location}`,
      })),
    []
  );

  const handleStep = useCallback(
    (direction: 'prev' | 'next') => {
      stepBy(direction === 'next' ? -380 : 380);
    },
    [stepBy]
  );

  return (
    <section className="events-section" aria-labelledby="events-heading">
      <div className="events-header">
        <div>
          <h2 id="events-heading" className="section-heading events-heading">
            Events
          </h2>
          <p className="events-subtitle">
            Hackathons, competitions and tech events I&apos;ve been part of.
          </p>
        </div>

        <MarqueeControls
          isPaused={pausedByUser}
          onPrev={() => handleStep('prev')}
          onNext={() => handleStep('next')}
          onTogglePause={() => setPausedByUser((p) => !p)}
        />
      </div>

      <EventMarquee
        events={EVENT_PHOTOS}
        selectedIndex={selectedIndex}
        onSelectIndex={setSelectedIndex}
        onOpenViewer={(idx) => setViewerIndex(idx)}
        viewportRef={viewportRef}
        trackRef={trackRef}
        groupRef={groupRef}
        handlers={handlers}
      />

      {viewerIndex !== null && (
        <PhotoViewer
          photos={viewerPhotos}
          currentIndex={viewerIndex}
          onChangeIndex={setViewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </section>
  );
}
