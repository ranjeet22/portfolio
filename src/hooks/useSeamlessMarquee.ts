import { useCallback, useEffect, useRef } from 'react';

interface UseSeamlessMarqueeOptions {
  speedPxPerSec: number;
  isPaused: boolean;
}

export function useSeamlessMarquee({ speedPxPerSec, isPaused }: UseSeamlessMarqueeOptions) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const groupWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isOffscreenRef = useRef(false);
  const isTabHiddenRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const isPausedPropRef = useRef(isPaused);
  isPausedPropRef.current = isPaused;

  const applyTransform = useCallback((x: number) => {
    const track = trackRef.current;
    if (track) {
      track.style.transform = `translate3d(${x}px, 0, 0)`;
    }
  }, []);

  const wrapOffset = useCallback((x: number) => {
    const w = groupWidthRef.current;
    if (w <= 0) return x;
    let next = x % w;
    if (next > 0) next -= w;
    return next;
  }, []);

  const stepBy = useCallback(
    (deltaPx: number) => {
      offsetRef.current = wrapOffset(offsetRef.current + deltaPx);
      applyTransform(offsetRef.current);
    },
    [applyTransform, wrapOffset]
  );

  // Measure primary group width accurately
  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const measure = () => {
      groupWidthRef.current = group.getBoundingClientRect().width;
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(group);
    return () => ro.disconnect();
  }, []);

  // Pause when offscreen
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        isOffscreenRef.current = !entries[0]?.isIntersecting;
      },
      { rootMargin: '140px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pause when tab is hidden
  useEffect(() => {
    const onVis = () => {
      isTabHiddenRef.current = document.visibilityState === 'hidden';
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Single GPU-only RAF loop (0 React re-renders)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const paused =
        isPausedPropRef.current ||
        isHoveredRef.current ||
        isFocusedRef.current ||
        isOffscreenRef.current ||
        isTabHiddenRef.current ||
        isDraggingRef.current;

      if (!paused && groupWidthRef.current > 0) {
        offsetRef.current = wrapOffset(offsetRef.current - speedPxPerSec * dt);
        applyTransform(offsetRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyTransform, speedPxPerSec, wrapOffset]);

  const handlers = {
    onMouseEnter: () => {
      isHoveredRef.current = true;
    },
    onMouseLeave: () => {
      isHoveredRef.current = false;
    },
    onFocusCapture: () => {
      isFocusedRef.current = true;
    },
    onBlurCapture: (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        isFocusedRef.current = false;
      }
    },
    onTouchStart: (e: React.TouchEvent<HTMLDivElement>) => {
      isDraggingRef.current = true;
      dragStartXRef.current = e.touches[0]?.clientX ?? 0;
      dragStartOffsetRef.current = offsetRef.current;
    },
    onTouchMove: (e: React.TouchEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;
      const dx = (e.touches[0]?.clientX ?? dragStartXRef.current) - dragStartXRef.current;
      offsetRef.current = wrapOffset(dragStartOffsetRef.current + dx);
      applyTransform(offsetRef.current);
    },
    onTouchEnd: () => {
      isDraggingRef.current = false;
    },
  };

  return { viewportRef, trackRef, groupRef, stepBy, handlers };
}
