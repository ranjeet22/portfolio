import { memo, useState } from 'react';
import type { ExperiencePhoto } from '../data/experience';
import { assetUrl } from '../utils/assetUrl';
import { PhotoViewer } from './PhotoViewer';

interface PhotoFanGalleryProps {
  photos: ExperiencePhoto[];
}

export const PhotoFanGallery = memo(function PhotoFanGallery({
  photos,
}: PhotoFanGalleryProps) {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const visiblePhotos = photos.filter((p) => !failedIds[p.id]).slice(0, 5);

  if (visiblePhotos.length === 0) return null;

  const count = visiblePhotos.length;

  return (
    <>
      <div
        className={`photo-fan-gallery photo-fan-count-${count}`}
        role="list"
        aria-label="Experience media gallery"
      >
        {visiblePhotos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            role="listitem"
            className={`photo-fan-card photo-fan-pos-${count}-${index}`}
            onClick={() => setViewerIndex(index)}
            aria-label={`View ${photo.caption || photo.alt}`}
            title={photo.caption}
          >
            <img
              src={assetUrl(photo.thumbSrc)}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              decoding="async"
              className="photo-fan-img"
              onError={() =>
                setFailedIds((prev) => ({
                  ...prev,
                  [photo.id]: true,
                }))
              }
            />
          </button>
        ))}
      </div>

      {viewerIndex !== null && (
        <PhotoViewer
          photos={visiblePhotos}
          currentIndex={viewerIndex}
          onChangeIndex={setViewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </>
  );
});
