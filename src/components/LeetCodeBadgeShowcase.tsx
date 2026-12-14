import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { LEETCODE_BADGES } from '../data/codingActivity';
import { FloatingBadge } from './FloatingBadge';

export const LeetCodeBadgeShowcase = memo(function LeetCodeBadgeShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isOffscreen, setIsOffscreen] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setIsOffscreen(!entries[0]?.isIntersecting),
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setIsTabHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const handleActivate = useCallback((id: string) => setActiveId(id), []);
  const handleDeactivate = useCallback(() => setActiveId(null), []);

  const isPaused = isOffscreen || isTabHidden;

  return (
    <div
      ref={containerRef}
      className={`lc-showcase ${isPaused ? 'is-paused' : ''}`}
      role="region"
      aria-label="LeetCode Badge Showcase"
    >
      {LEETCODE_BADGES.map((badge, index) => (
        <FloatingBadge
          key={badge.id}
          badge={badge}
          index={index}
          isActive={activeId === badge.id}
          onActivate={handleActivate}
          onDeactivate={handleDeactivate}
        />
      ))}
    </div>
  );
});
