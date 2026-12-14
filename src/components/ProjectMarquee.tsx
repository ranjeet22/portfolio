import type { ProjectLabItem } from '../data/projectLab';
import { useSeamlessMarquee } from '../hooks/useSeamlessMarquee';
import { ProjectCard } from './ProjectCard';

interface ProjectMarqueeProps {
  projects: ProjectLabItem[];
  pausedByModal: boolean;
  pausedByUser: boolean;
}

export function ProjectMarquee({
  projects,
  pausedByModal,
  pausedByUser,
}: ProjectMarqueeProps) {
  const { viewportRef, trackRef, groupRef, handlers } = useSeamlessMarquee({
    speedPxPerSec: 64,
    isPaused: pausedByModal || pausedByUser,
  });

  return (
    <div
      ref={viewportRef}
      className="lab-marquee-viewport"
      role="region"
      aria-label="Project Lab horizontal showcase"
      {...handlers}
    >
      <div ref={trackRef} className="lab-marquee-track">
        <div ref={groupRef} className="lab-marquee-group">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="lab-marquee-group lab-marquee-dup" aria-hidden="true">
          {projects.map((project) => (
            <ProjectCard key={`${project.id}-dup`} project={project} isDuplicate />
          ))}
        </div>
      </div>
    </div>
  );
}
