import { memo } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface MarqueeControlsProps {
  isPaused: boolean;
  onPrev: () => void;
  onNext: () => void;
  onTogglePause: () => void;
}

export const MarqueeControls = memo(function MarqueeControls({
  isPaused,
  onPrev,
  onNext,
  onTogglePause,
}: MarqueeControlsProps) {
  return (
    <div className="events-controls" role="group" aria-label="Events gallery controls">
      <button
        type="button"
        className="events-ctrl-btn"
        onClick={onPrev}
        aria-label="Previous event photograph"
        title="Previous"
      >
        <ChevronLeft size={16} aria-hidden="true" />
      </button>

      <button
        type="button"
        className="events-ctrl-btn"
        onClick={onTogglePause}
        aria-pressed={isPaused}
        aria-label={isPaused ? 'Resume events gallery' : 'Pause events gallery'}
        title={isPaused ? 'Resume' : 'Pause'}
      >
        {isPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
      </button>

      <button
        type="button"
        className="events-ctrl-btn"
        onClick={onNext}
        aria-label="Next event photograph"
        title="Next"
      >
        <ChevronRight size={16} aria-hidden="true" />
      </button>
    </div>
  );
});
