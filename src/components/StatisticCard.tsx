import { memo, type ReactNode } from 'react';

interface StatisticCardProps {
  value: string;
  label: string;
  sublabel?: string;
  icon: ReactNode;
}

export const StatisticCard = memo(function StatisticCard({
  value,
  label,
  sublabel,
  icon,
}: StatisticCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-card-icon" aria-hidden="true">
          {icon}
        </span>
        <span className="stat-card-value">{value}</span>
      </div>
      <div className="stat-card-label">
        {label}
        {sublabel && <span className="stat-card-sublabel"> ({sublabel})</span>}
      </div>
    </div>
  );
});
