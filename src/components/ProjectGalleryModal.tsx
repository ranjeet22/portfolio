import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { ProjectLabItem } from '../data/projectLab';
import { ProjectCard } from './ProjectCard';

interface ProjectGalleryModalProps {
  projects: ProjectLabItem[];
  onClose: () => void;
}

export function ProjectGalleryModal({ projects, onClose }: ProjectGalleryModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
  }, [onClose]);

  return (
    <div
      className="lab-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lab-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="lab-modal-window"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lab-modal-header">
          <div className="lab-modal-heading-group">
            <h2 id="lab-modal-title" className="lab-modal-title">
              Project Lab
            </h2>
            <span className="lab-modal-count">{projects.length} Projects</span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close Project Lab gallery"
          >
            <X size={18} />
          </button>
        </div>

        <div className="lab-modal-body">
          <div className="lab-modal-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
