import { EXPERIENCE_ITEMS } from '../data/experience';
import { ExperienceTimeline } from './ExperienceTimeline';

export function ExperienceSection() {
  return (
    <section className="exp-section" aria-labelledby="experience-heading">
      <div className="section-header-block">
        <h2 id="experience-heading" className="section-heading">
          Experience
        </h2>
        <p className="section-subtitle">
          Experiences that have shaped my technical, creative and leadership skills.
        </p>
      </div>
      <ExperienceTimeline items={EXPERIENCE_ITEMS} />
    </section>
  );
}
