import { memo, useCallback, useState } from 'react';
import { FEATURED_PROJECTS, type FeaturedProject } from '../data/featuredProjects';
import { ProjectInfo } from './ProjectInfo';
import { MacPreviewWindow } from './MacPreviewWindow';

const ProjectRow = memo(function ProjectRow({
  project,
  isActive,
  onActivate,
  onDeactivate,
}: {
  project: FeaturedProject;
  isActive: boolean;
  onActivate: (id: string) => void;
  onDeactivate: () => void;
}) {
  return (
    <article className="project-row">
      <ProjectInfo project={project} />
      <div className="project-preview-col">
        <MacPreviewWindow
          project={project}
          isActive={isActive}
          onActivate={onActivate}
          onDeactivate={onDeactivate}
        />
      </div>
    </article>
  );
});

export function FeaturedProjectsSection() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const handleActivate = useCallback((id: string) => {
    setActiveProjectId(id);
  }, []);

  const handleDeactivate = useCallback(() => {
    setActiveProjectId(null);
  }, []);

  return (
    <section className="projects-section" aria-labelledby="featured-projects-heading">
      <div className="section-header-block">
        <h2 id="featured-projects-heading" className="section-heading">
          Featured Projects
        </h2>
        <p className="section-subtitle">
          Selected projects combining artificial intelligence, software engineering and real-world problem-solving.
        </p>
      </div>

      <div className="projects-list">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectRow
            key={project.id}
            project={project}
            isActive={activeProjectId === project.id}
            onActivate={handleActivate}
            onDeactivate={handleDeactivate}
          />
        ))}
      </div>
    </section>
  );
}
