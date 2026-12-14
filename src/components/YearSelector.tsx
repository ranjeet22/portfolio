import { memo } from 'react';

interface YearSelectorProps {
  years: number[];
  selectedYear: number;
  onSelectYear: (year: number) => void;
}

export const YearSelector = memo(function YearSelector({
  years,
  selectedYear,
  onSelectYear,
}: YearSelectorProps) {
  return (
    <div className="gh-year-selector">
      <label htmlFor="gh-year-select" className="sr-only">
        Select GitHub contribution year
      </label>
      <select
        id="gh-year-select"
        className="gh-year-select"
        value={selectedYear}
        onChange={(e) => onSelectYear(Number(e.target.value))}
      >
        {years.map((yr) => (
          <option key={yr} value={yr}>
            {yr}
          </option>
        ))}
      </select>
    </div>
  );
});
