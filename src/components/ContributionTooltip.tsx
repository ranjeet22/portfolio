import { memo } from 'react';

export interface ActiveCellTooltip {
  date: string;
  count: number;
  x: number;
  y: number;
}

function formatTooltipDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export const ContributionTooltip = memo(function ContributionTooltip({
  tooltip,
}: {
  tooltip: ActiveCellTooltip | null;
}) {
  if (!tooltip) return null;

  const countText =
    tooltip.count === 0
      ? 'No contributions'
      : tooltip.count === 1
        ? '1 contribution'
        : `${tooltip.count} contributions`;

  return (
    <div
      className="gh-tooltip"
      role="status"
      aria-live="polite"
      style={{
        left: `${tooltip.x}px`,
        top: `${tooltip.y}px`,
      }}
    >
      <strong>{countText}</strong> on {formatTooltipDate(tooltip.date)}
    </div>
  );
});
