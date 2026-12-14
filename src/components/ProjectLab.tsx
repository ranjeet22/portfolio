import { useState } from 'react';
import { LayoutGrid, Pause, Play } from 'lucide-react';
import { PROJECT_LAB_ITEMS } from '../data/projectLab';
import { ProjectMarquee } from './ProjectMarquee';
import { ProjectGalleryModal } from './ProjectGalleryModal';

export function ProjectLab() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pausedByUser, setPausedByUser] = useState(false);

  return (
    <section className="lab-section" aria-labelledby="project-lab-heading">
      <div className="lab-header">
        <div>
          <h2 id="project-lab-heading" className="section-heading lab-heading">
            Project Lab
          </h2>
          <p className="lab-subtitle">
            A collection of things I&apos;ve built, explored and experimented with.
          </p>
        </div>

        <div className="lab-header-actions">
          <button
            type="button"
            className="btn btn-secondary lab-ctrl-btn"
            onClick={() => setPausedByUser((p) => !p)}
            aria-pressed={pausedByUser}
            aria-label={pausedByUser ? 'Resume project marquee' : 'Pause project marquee'}
            title={pausedByUser ? 'Resume movement' : 'Pause movement'}
          >
            {pausedByUser ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
            <span>{pausedByUser ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            type="button"
            className="btn btn-primary lab-ctrl-btn"
            onClick={() => setIsModalOpen(true)}
          >
            <LayoutGrid size={15} aria-hidden="true" />
            <span>View All</span>
          </button>
        </div>
      </div>

      <ProjectMarquee
        projects={PROJECT_LAB_ITEMS}
        pausedByModal={isModalOpen}
        pausedByUser={pausedByUser}
      />

      {isModalOpen && (
        <ProjectGalleryModal
          projects={PROJECT_LAB_ITEMS}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </section>
  );
}
