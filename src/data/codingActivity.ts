import snapshotJson from './codingActivitySnapshot.json';

export interface BadgeInfo {
  id: '50-days' | 'annual' | 'knight' | '200-days' | '100-days';
  officialName: string;
  achievedDate: string | null;
  imageSrc: string;
  accentColor: string;
  scale: 0.6 | 0.8 | 1;
  clipHex: boolean;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface YearContributions {
  year: number;
  total: number;
  days: ContributionDay[];
}

export interface CodingActivityData {
  updatedAt: string;
  leetcode: {
    username: string;
    totalSolved: number;
    contestRating: number | null;
    longestStreak: number;
    streakRangeStart: string | null;
    streakRangeEnd: string | null;
    badges: Array<{ displayName: string; creationDate: string }>;
  };
  github: {
    username: string;
    publicRepos: number;
    availableYears: number[];
    contributionsByYear: Record<string, YearContributions>;
  };
}

export const CODING_ACTIVITY_SNAPSHOT = snapshotJson as CodingActivityData;

const CACHE_KEY = 'ranjeet-coding-activity-gh-repos';
const CACHE_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

interface CachedRepoCount {
  publicRepos: number;
  fetchedAt: number;
}

let inFlightRepoRequest: Promise<CachedRepoCount | null> | null = null;

export function getCachedGitHubRepoCount(): CachedRepoCount | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedRepoCount;
    if (typeof parsed.publicRepos === 'number' && typeof parsed.fetchedAt === 'number') {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export async function refreshGitHubRepoCountIfStale(): Promise<CachedRepoCount | null> {
  const cached = getCachedGitHubRepoCount();
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached;
  }

  if (inFlightRepoRequest) return inFlightRepoRequest;

  inFlightRepoRequest = (async () => {
    try {
      const res = await fetch(
        `https://api.github.com/users/${CODING_ACTIVITY_SNAPSHOT.github.username}`,
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (!res.ok) return cached;
      const data = (await res.json()) as { public_repos?: number };
      if (typeof data.public_repos === 'number') {
        const next: CachedRepoCount = {
          publicRepos: data.public_repos,
          fetchedAt: Date.now(),
        };
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        return next;
      }
      return cached;
    } catch {
      return cached;
    } finally {
      inFlightRepoRequest = null;
    }
  })();

  return inFlightRepoRequest;
}

function findBadgeDate(match: string): string | null {
  const found = CODING_ACTIVITY_SNAPSHOT.leetcode.badges.find(
    (b) => b.displayName.toLowerCase() === match.toLowerCase()
  );
  return found?.creationDate ?? null;
}

export const LEETCODE_BADGES: BadgeInfo[] = [
  {
    id: '50-days',
    officialName: '50 Days Badge 2026',
    achievedDate: findBadgeDate('50 Days Badge 2026'),
    imageSrc: '/images/badges/50-days.webp',
    accentColor: '#84CC16',
    scale: 0.6,
    clipHex: true,
  },
  {
    id: 'annual',
    officialName: 'Annual Badge 2026',
    achievedDate: findBadgeDate('Annual Badge 2026'),
    imageSrc: '/images/badges/annual.webp',
    accentColor: '#F59E0B',
    scale: 0.8,
    clipHex: true,
  },
  {
    id: 'knight',
    officialName: 'Knight',
    achievedDate: findBadgeDate('Knight'),
    imageSrc: '/images/badges/knight.webp',
    accentColor: '#34D399',
    scale: 1,
    clipHex: false,
  },
  {
    id: '200-days',
    officialName: '200 Days Badge 2026',
    achievedDate: findBadgeDate('200 Days Badge 2026'),
    imageSrc: '/images/badges/200-days.webp',
    accentColor: '#A855F7',
    scale: 0.8,
    clipHex: true,
  },
  {
    id: '100-days',
    officialName: '100 Days Badge 2026',
    achievedDate: findBadgeDate('100 Days Badge 2026'),
    imageSrc: '/images/badges/100-days.webp',
    accentColor: '#3B82F6',
    scale: 0.6,
    clipHex: true,
  },
];
