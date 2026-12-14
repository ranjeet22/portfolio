import { memo, useEffect, useState } from 'react';
import { Code2, Flame, FolderGit2, Trophy } from 'lucide-react';
import {
  CODING_ACTIVITY_SNAPSHOT,
  getCachedGitHubRepoCount,
  refreshGitHubRepoCountIfStale,
} from '../data/codingActivity';
import { StatisticCard } from './StatisticCard';

export const CodingStatistics = memo(function CodingStatistics() {
  const { leetcode, github } = CODING_ACTIVITY_SNAPSHOT;
  const [publicRepos, setPublicRepos] = useState<number>(() => {
    return getCachedGitHubRepoCount()?.publicRepos ?? github.publicRepos;
  });

  useEffect(() => {
    let active = true;
    refreshGitHubRepoCountIfStale().then((cached) => {
      if (active && cached) {
        setPublicRepos(cached.publicRepos);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="coding-stats-grid" role="region" aria-label="Coding Statistics">
      <StatisticCard
        value={String(leetcode.totalSolved)}
        label="Total Problems Solved"
        icon={<Code2 size={17} />}
      />
      <StatisticCard
        value={String(publicRepos)}
        label="Public GitHub Repositories"
        icon={<FolderGit2 size={17} />}
      />
      <StatisticCard
        value={`${leetcode.longestStreak}d`}
        label="Longest Coding Streak"
        sublabel="2026 calendar"
        icon={<Flame size={17} />}
      />
      <StatisticCard
        value={leetcode.contestRating !== null ? String(leetcode.contestRating) : '—'}
        label="LeetCode Contest Rating"
        icon={<Trophy size={17} />}
      />
    </div>
  );
});
