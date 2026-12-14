import type { ExperienceMetric } from '../data/experience';

interface ExperienceMetricsProps {
  metrics: ExperienceMetric[];
  accentColor: string;
}

export function ExperienceMetrics({ metrics, accentColor }: ExperienceMetricsProps) {
  return (
    <div className="exp-metrics-row">
      {metrics.map((m) => (
        <div key={m.label} className="exp-metric-item">
          <span className="exp-metric-val" style={{ color: accentColor }}>
            {m.value}
          </span>
          <span className="exp-metric-label">{m.label}</span>
        </div>
      ))}
    </div>
  );
}
