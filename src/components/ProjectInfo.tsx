import { memo } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import type { FeaturedProject } from '../data/featuredProjects';
import { TechIconRow } from './TechIconRow';

export const ProjectInfo = memo(function ProjectInfo({
  project,
}: {
  project: FeaturedProject;
}) {
  return (
    <div className="project-info-col">
      <span className="project-index">{project.index}</span>

      <h3 className="project-name">{project.name}</h3>

      <div className="project-copy-block">
        <h4 className="project-sublabel">Problem Statement</h4>
        <p className="project-text">{project.problem}</p>
      </div>

      <div className="project-copy-block">
        <h4 className="project-sublabel">About the Project</h4>
        <p className="project-text">{project.about}</p>
      </div>

      <TechIconRow technologies={project.technologies} />

      <div className="project-links">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary project-link-btn"
        >
          <Github size={16} aria-hidden="true" />
          <span>GitHub</span>
        </a>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary project-link-btn"
          >
            <span>Live App</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ) : (
          <span className="project-local-label">Local Runtime Only</span>
        )}
      </div>
    </div>
  );
});
