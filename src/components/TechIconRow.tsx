import { memo, useState } from 'react';
import type { TechItem } from '../data/featuredProjects';
import { BrandIcon } from './BrandIcons';

export const TechIconRow = memo(function TechIconRow({
  technologies,
}: {
  technologies: TechItem[];
}) {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="tech-icon-row" role="list" aria-label="Technologies used">
      {technologies.map((tech) => {
        const isExpanded = activeId === tech.id;
        return (
          <button
            key={tech.id}
            type="button"
            role="listitem"
            className={`tech-pill ${isExpanded ? 'is-expanded' : ''}`}
            aria-label={tech.name}
            aria-expanded={isExpanded}
            onClick={() => setActiveId((prev) => (prev === tech.id ? null : tech.id))}
            onBlur={() => setActiveId((prev) => (prev === tech.id ? null : prev))}
          >
            <span className="tech-pill-icon">
              <BrandIcon id={tech.id} />
            </span>
            <span className="tech-pill-label">{tech.name}</span>
          </button>
        );
      })}
    </div>
  );
});
