import { memo, useCallback, useMemo, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  CODING_ACTIVITY_SNAPSHOT,
  type ContributionDay,
  type YearContributions,
} from '../data/codingActivity';
import { ContributionTooltip, type ActiveCellTooltip } from './ContributionTooltip';
import { YearSelector } from './YearSelector';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface CalendarGridData {
  cells: Array<ContributionDay | null>;
  totalWeeks: number;
  monthLabels: Array<{ label: string; colIndex: number }>;
}

function buildCalendarGrid(days: ContributionDay[]): CalendarGridData {
  if (days.length === 0) {
    return { cells: [], totalWeeks: 0, monthLabels: [] };
  }

  const firstDate = new Date(`${days[0].date}T00:00:00Z`);
  const leadingEmpty = firstDate.getUTCDay(); // 0 = Sunday .. 6 = Saturday
  const cells: Array<ContributionDay | null> = Array.from({ length: leadingEmpty }, () => null);
  for (const d of days) {
    cells.push(d);
  }

  const totalWeeks = Math.ceil(cells.length / 7);
  const monthLabels: Array<{ label: string; colIndex: number }> = [];
  let lastMonth = -1;

  for (let i = 0; i < days.length; i++) {
    const d = new Date(`${days[i].date}T00:00:00Z`);
    const month = d.getUTCMonth();
    const colIndex = Math.floor((leadingEmpty + i) / 7);
    if (month !== lastMonth) {
      // Avoid overlapping adjacent month labels at the very start
      const prevCol = monthLabels[monthLabels.length - 1]?.colIndex ?? -10;
      if (colIndex - prevCol >= 2) {
        monthLabels.push({ label: MONTH_NAMES[month], colIndex });
      }
      lastMonth = month;
    }
  }

  return { cells, totalWeeks, monthLabels };
}

export const GitHubContributionHeatmap = memo(function GitHubContributionHeatmap() {
  const { github, updatedAt } = CODING_ACTIVITY_SNAPSHOT;
  const availableYears = github.availableYears;
  const defaultYear = availableYears[0] ?? 2026;

  const [selectedYear, setSelectedYear] = useState<number>(defaultYear);
  const [yearCache] = useState<Record<string, YearContributions>>(
    () => github.contributionsByYear
  );
  const [tooltip, setTooltip] = useState<ActiveCellTooltip | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const activeData: YearContributions | undefined = yearCache[String(selectedYear)];
  const snapshotCutoffDate = updatedAt.slice(0, 10);

  const { cells, totalWeeks, monthLabels } = useMemo(
    () => buildCalendarGrid(activeData?.days ?? []),
    [activeData]
  );

  const handleCellEnter = useCallback(
    (day: ContributionDay, target: HTMLElement) => {
      const wrap = wrapperRef.current;
      if (!wrap) return;
      const wrapRect = wrap.getBoundingClientRect();
      const cellRect = target.getBoundingClientRect();
      setTooltip({
        date: day.date,
        count: day.count,
        x: cellRect.left - wrapRect.left + cellRect.width / 2,
        y: cellRect.top - wrapRect.top - 8,
      });
    },
    []
  );

  const handleCellLeave = useCallback(() => {
    setTooltip(null);
  }, []);

  const updatedLabel = useMemo(() => {
    const d = new Date(updatedAt);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }, [updatedAt]);

  return (
    <div
      ref={wrapperRef}
      className="gh-heatmap-panel"
      role="region"
      aria-label="GitHub Contribution Chart"
    >
      <div className="gh-heatmap-header">
        <div className="gh-heatmap-title-group">
          <h3 className="gh-heatmap-title">GitHub Contributions</h3>
          <p className="gh-heatmap-total">
            {activeData
              ? `${activeData.total.toLocaleString()} contributions in ${selectedYear}`
              : `Unavailable for ${selectedYear}`}
          </p>
        </div>

        <YearSelector
          years={availableYears}
          selectedYear={selectedYear}
          onSelectYear={(yr) => {
            setTooltip(null);
            setSelectedYear(yr);
          }}
        />
      </div>

      <div className="gh-heatmap-scroll" onScroll={handleCellLeave}>
        <div className="gh-calendar-inner" style={{ '--weeks': totalWeeks } as React.CSSProperties}>
          {/* Month labels row */}
          <div className="gh-months-row" aria-hidden="true">
            <span className="gh-weekday-spacer" />
            <div className="gh-months-track">
              {monthLabels.map((m) => (
                <span
                  key={`${m.label}-${m.colIndex}`}
                  className="gh-month-label"
                  style={{ gridColumnStart: m.colIndex + 1 }}
                >
                  {m.label}
                </span>
              ))}
            </div>
          </div>

          <div className="gh-grid-row">
            {/* Weekday labels */}
            <div className="gh-weekdays-col" aria-hidden="true">
              <span />
              <span>Mon</span>
              <span />
              <span>Wed</span>
              <span />
              <span>Fri</span>
              <span />
            </div>

            {/* Contribution cells */}
            <div className="gh-cells-grid" role="grid" aria-label={`Contributions in ${selectedYear}`}>
              {cells.map((cell, idx) => {
                if (!cell) {
                  return <span key={`empty-${idx}`} className="gh-cell-spacer" aria-hidden="true" />;
                }

                const isFuture = cell.date > snapshotCutoffDate;
                return (
                  <button
                    key={cell.date}
                    type="button"
                    disabled={isFuture}
                    className={`gh-cell gh-level-${isFuture ? 'future' : cell.level}`}
                    aria-label={
                      isFuture
                        ? `${cell.date} (future date)`
                        : `${cell.count} contribution${cell.count === 1 ? '' : 's'} on ${cell.date}`
                    }
                    onMouseEnter={(e) => !isFuture && handleCellEnter(cell, e.currentTarget)}
                    onMouseLeave={handleCellLeave}
                    onFocus={(e) => !isFuture && handleCellEnter(cell, e.currentTarget)}
                    onBlur={handleCellLeave}
                    onClick={(e) => !isFuture && handleCellEnter(cell, e.currentTarget)}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <ContributionTooltip tooltip={tooltip} />

      <div className="gh-heatmap-footer">
        <a
          href={`https://github.com/${github.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="gh-profile-link"
        >
          <span>View GitHub Profile</span>
          <ExternalLink size={13} aria-hidden="true" />
        </a>

        <div className="gh-footer-right">
          <span className="gh-updated-at">Updated {updatedLabel}</span>
          <div className="gh-legend" aria-label="Contribution intensity legend">
            <span>Less</span>
            <span className="gh-legend-cell gh-level-0" />
            <span className="gh-legend-cell gh-level-1" />
            <span className="gh-legend-cell gh-level-2" />
            <span className="gh-legend-cell gh-level-3" />
            <span className="gh-legend-cell gh-level-4" />
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
});
