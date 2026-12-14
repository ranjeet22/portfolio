import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ExperiencePhoto } from '../data/experience';
import { assetUrl } from '../utils/assetUrl';

interface PhotoViewerProps {
  photos: ExperiencePhoto[];
  currentIndex: number;
  onChangeIndex: (next: number) => void;
  onClose: () => void;
}

export function PhotoViewer({
  photos,
  currentIndex,
  onChangeIndex,
  onClose,
}: PhotoViewerProps) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const hasMultiple = photos.length > 1;
  const photo = photos[currentIndex];

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        onChangeIndex((currentIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
      } else if (e.key === 'Tab' && viewerRef.current) {
        const focusable = viewerRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [currentIndex, hasMultiple, onChangeIndex, onClose, photos.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        onChangeIndex((currentIndex + 1) % photos.length);
      } else {
        onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
      }
    }
    touchStartX.current = null;
  };

  if (!photo) return null;

  return (
    <div
      ref={viewerRef}
      className="photo-viewer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Full image viewer"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="photo-viewer-topbar" onClick={(e) => e.stopPropagation()}>
        <span className="photo-viewer-counter">
          {currentIndex + 1} / {photos.length}
        </span>

        <button
          ref={closeBtnRef}
          type="button"
          className="photo-viewer-close"
          onClick={onClose}
          aria-label="Close image viewer"
        >
          <X size={20} />
        </button>
      </div>

      <div className="photo-viewer-stage" onClick={(e) => e.stopPropagation()}>
        {hasMultiple && (
          <button
            type="button"
            className="photo-viewer-nav photo-viewer-prev"
            onClick={() => onChangeIndex((currentIndex - 1 + photos.length) % photos.length)}
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        <img
          src={assetUrl(photo.fullSrc)}
          alt={photo.alt}
          className="photo-viewer-img"
        />

        {hasMultiple && (
          <button
            type="button"
            className="photo-viewer-nav photo-viewer-next"
            onClick={() => onChangeIndex((currentIndex + 1) % photos.length)}
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>
        )}
      </div>

      {photo.caption && (
        <p className="photo-viewer-caption" onClick={(e) => e.stopPropagation()}>
          {photo.caption}
        </p>
      )}
    </div>
  );
}
