import { memo, useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Github,
  Maximize2,
  Minimize2,
  Play,
  RotateCw,
  Square,
} from 'lucide-react';
import type { FeaturedProject } from '../data/featuredProjects';
import { assetUrl } from '../utils/assetUrl';

interface MacPreviewWindowProps {
  project: FeaturedProject;
  isActive: boolean;
  onActivate: (id: string) => void;
  onDeactivate: () => void;
}

export const MacPreviewWindow = memo(function MacPreviewWindow({
  project,
  isActive,
  onActivate,
  onDeactivate,
}: MacPreviewWindowProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [loadState, setLoadState] = useState<'idle' | 'loading' | 'loaded' | 'slow' | 'error'>('idle');
  const [imgFailed, setImgFailed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewportSize, setViewportSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  // Measure viewport to scale a 1280px desktop iframe cleanly into the window
  useEffect(() => {
    if (!isActive) return;
    const el = viewportRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setViewportSize({ width: rect.width, height: rect.height });
      }
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isActive, isFullscreen]);

  // Sync loading state when activeProjectId changes
  useEffect(() => {
    if (!isActive || !project.liveUrl) {
      setLoadState('idle');
      return;
    }
    setLoadState('loading');
  }, [isActive, project.liveUrl, reloadKey]);

  // Handle Render cold-start timeout; automatically cleaned up on switch/unmount
  useEffect(() => {
    if (!isActive || loadState !== 'loading') return;
    const timer = window.setTimeout(() => {
      setLoadState((prev) => (prev === 'loading' ? 'slow' : prev));
    }, 16000);
    return () => window.clearTimeout(timer);
  }, [isActive, loadState, reloadKey]);

  // Fullscreen Escape key & body scroll lock
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen]);

  const handleRefresh = () => {
    if (!isActive || !project.liveUrl) return;
    setLoadState('loading');
    setReloadKey((k) => k + 1);
  };

  const handleStop = () => {
    setLoadState('idle');
    onDeactivate();
  };

  const handleLaunchClick = () => {
    if (!project.liveUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onActivate(project.id);
  };

  const DESKTOP_TARGET_WIDTH = 1280;
  const shouldScaleDesktop = viewportSize.width > 0 && viewportSize.width < DESKTOP_TARGET_WIDTH;
  const iframeScale = shouldScaleDesktop ? viewportSize.width / DESKTOP_TARGET_WIDTH : 1;
  const iframeStyle: React.CSSProperties | undefined = shouldScaleDesktop
    ? {
        width: `${DESKTOP_TARGET_WIDTH}px`,
        height: `${Math.ceil(viewportSize.height / iframeScale)}px`,
        transform: `scale(${iframeScale})`,
        transformOrigin: 'top left',
      }
    : undefined;

  return (
    <div
      className={`mac-window-slot ${isFullscreen ? 'is-fullscreen-backdrop' : ''}`}
      onClick={isFullscreen ? () => setIsFullscreen(false) : undefined}
      role={isFullscreen ? 'dialog' : undefined}
      aria-modal={isFullscreen ? true : undefined}
      aria-label={isFullscreen ? `${project.name} preview` : undefined}
    >
      <div
        className={`mac-window ${isFullscreen ? 'is-fullscreen' : ''}`}
        onClick={isFullscreen ? (e) => e.stopPropagation() : undefined}
      >
        <div className="mac-titlebar">
          <div className="mac-traffic-lights" aria-hidden="true">
            <span className="mac-dot mac-dot-red" />
            <span className="mac-dot mac-dot-yellow" />
            <span className="mac-dot mac-dot-green" />
          </div>

          <div className="mac-address" title={project.windowLabel}>
            <span>{project.windowLabel}</span>
          </div>

          <div className="mac-controls">
            {project.liveUrl && (
              <>
                <button
                  type="button"
                  className="mac-ctrl-btn"
                  onClick={handleRefresh}
                  disabled={!isActive}
                  aria-label={
                    isActive
                      ? `Refresh ${project.name} live preview`
                      : `Refresh unavailable while ${project.name} is inactive`
                  }
                  title={isActive ? 'Refresh active preview' : 'Launch preview to refresh'}
                >
                  <RotateCw size={14} aria-hidden="true" />
                </button>

                {isActive && (
                  <button
                    type="button"
                    className="mac-ctrl-btn mac-ctrl-stop"
                    onClick={handleStop}
                    aria-label={`Stop ${project.name} live preview`}
                    title="Stop live preview"
                  >
                    <Square size={12} fill="currentColor" aria-hidden="true" />
                  </button>
                )}
              </>
            )}

            <button
              type="button"
              className="mac-ctrl-btn"
              onClick={() => setIsFullscreen((v) => !v)}
              aria-label={
                isFullscreen
                  ? `Exit fullscreen ${project.name} preview`
                  : `Expand ${project.name} preview`
              }
              title={isFullscreen ? 'Exit fullscreen' : 'Expand preview'}
            >
              {isFullscreen ? (
                <Minimize2 size={14} aria-hidden="true" />
              ) : (
                <Maximize2 size={14} aria-hidden="true" />
              )}
            </button>

            <a
              href={project.liveUrl ?? project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mac-ctrl-btn"
              aria-label={
                project.liveUrl
                  ? `Open ${project.name} in new tab`
                  : `Open ${project.name} repository on GitHub`
              }
              title={project.liveUrl ? 'Open in new tab' : 'Open repository'}
            >
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div ref={viewportRef} className="mac-viewport">
          {/* Static Screenshot Preview (Always rendered when inactive, or underneath while loading) */}
          {(!isActive || loadState !== 'loaded') && (
            <div className="mac-static-layer">
              {!imgFailed ? (
                <img
                  src={assetUrl(project.screenshotSrc)}
                  alt={`${project.name} application screenshot`}
                  width={project.screenshotWidth}
                  height={project.screenshotHeight}
                  loading="lazy"
                  decoding="async"
                  className="mac-screenshot-img"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <div className="mac-img-fallback">
                  <span>{project.name}</span>
                </div>
              )}

              {/* Hover / Keyboard / Touch Launch Overlay when inactive */}
              {!isActive && (
                <button
                  type="button"
                  className="mac-launch-overlay"
                  onClick={handleLaunchClick}
                  aria-label={
                    project.liveUrl
                      ? `Click to launch live preview of ${project.name}`
                      : `View ${project.name} source code on GitHub`
                  }
                >
                  <span className="mac-launch-pill">
                    {project.liveUrl ? (
                      <>
                        <Play size={14} fill="currentColor" aria-hidden="true" />
                        <span className="mac-launch-desktop-text">Click to launch live preview</span>
                        <span className="mac-launch-mobile-text">Tap to launch live preview</span>
                      </>
                    ) : (
                      <>
                        <Github size={14} aria-hidden="true" />
                        <span>Local-first runtime · View on GitHub</span>
                      </>
                    )}
                  </span>
                </button>
              )}
            </div>
          )}

          {/* Active Live Iframe (Only mounted when this project is the single active project) */}
          {isActive && project.liveUrl && (
            <>
              <iframe
                key={reloadKey}
                src={project.liveUrl}
                title={`${project.name} live application`}
                className={`mac-iframe ${loadState === 'loaded' ? 'is-visible' : ''}`}
                style={iframeStyle}
                allow={project.iframeAllow}
                onLoad={() => setLoadState('loaded')}
                onError={() => setLoadState('error')}
              />

              {(loadState === 'loading' || loadState === 'slow' || loadState === 'error') && (
                <div className="mac-state-overlay" aria-live="polite">
                  {loadState === 'loading' && <span className="mac-spinner" aria-hidden="true" />}
                  <p className="mac-state-title">
                    {loadState === 'loading' && `Connecting to ${project.name}…`}
                    {loadState === 'slow' && `${project.name} is still waking up…`}
                    {loadState === 'error' && `Unable to embed ${project.name}.`}
                  </p>
                  <p className="mac-state-sub">
                    {loadState === 'error'
                      ? 'The deployment may be offline or restricting embedded frames.'
                      : 'Free-tier Render services can take a few seconds on cold start.'}
                  </p>
                  <div className="mac-state-actions">
                    {(loadState === 'slow' || loadState === 'error') && (
                      <>
                        <button
                          type="button"
                          className="btn btn-secondary mac-action-btn"
                          onClick={handleRefresh}
                        >
                          <RotateCw size={14} aria-hidden="true" />
                          <span>Retry</span>
                        </button>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary mac-action-btn"
                        >
                          <span>Launch Application</span>
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      </>
                    )}
                    <button
                      type="button"
                      className="btn btn-secondary mac-action-btn"
                      onClick={handleStop}
                    >
                      <span>Back to Screenshot</span>
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
});
