import type { ExperienceItem } from '../data/experience';
import { ExperienceEntry } from './ExperienceEntry';

export function ExperienceTimeline({ items }: { items: ExperienceItem[] }) {
  return (
    <div className="exp-timeline">
      {items.map((item, idx) => (
        <ExperienceEntry
          key={item.id}
          item={item}
          isLast={idx === items.length - 1}
        />
      ))}
    </div>
  );
}
