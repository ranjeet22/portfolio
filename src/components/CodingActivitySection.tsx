import { LeetCodeBadgeShowcase } from './LeetCodeBadgeShowcase';
import { CodingStatistics } from './CodingStatistics';
import { GitHubContributionHeatmap } from './GitHubContributionHeatmap';

export function CodingActivitySection() {
  return (
    <section className="coding-section" aria-labelledby="coding-activity-heading">
      <div className="section-header-block">
        <h2 id="coding-activity-heading" className="section-heading">
          Coding Activity
        </h2>
        <p className="section-subtitle">
          Tracking my problem-solving journey on LeetCode and development activity on GitHub.
        </p>
      </div>

      {/* Component 1: Symmetrical LeetCode Badge Showcase */}
      <LeetCodeBadgeShowcase />

      {/* Bottom Level: 35% Coding Statistics + 65% GitHub Contribution Chart */}
      <div className="coding-bottom-grid">
        <CodingStatistics />
        <GitHubContributionHeatmap />
      </div>
    </section>
  );
}
