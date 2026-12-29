/**
 * Live Coding Hub Handles & Shared Types
 */
export const GITHUB_USERNAME = 'Gaurav-Ah';
export const LEETCODE_USERNAME = 'gauravahire1';
export const HACKERRANK_USERNAME = 'gauravahire098';

export const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

export interface GitHubStats {
  username: string;
  repos: number | null;
  followers: number | null;
  totalContributions: number | null;
  streak: number | null;
  languages: { name: string; pct: number }[];
  heatmap: number[]; // last 84 days, intensity level 0..4
  sparkline: number[]; // last 12 weeks
  profileUrl: string;
}

export interface LeetCodeStats {
  username: string;
  solved: number | null;
  total: number | null;
  easy: { solved: number; total: number } | null;
  medium: { solved: number; total: number } | null;
  hard: { solved: number; total: number } | null;
  topics: string[];
  profileUrl: string;
}

export interface HackerRankBadge {
  title: string;
  stars: number;
}

export interface HackerRankStats {
  username: string;
  badges: HackerRankBadge[];
  eloScore: number | null;
  profileUrl: string;
}

export interface CodingStatsResponse {
  updatedAt: string;
  github: GitHubStats | null;
  leetcode: LeetCodeStats | null;
  hackerrank: HackerRankStats | null;
}

/**
 * Optional manual fallback if HackerRank blocks server requests.
 * Keep null to avoid displaying unverified numbers.
 */
export const MANUAL_HACKERRANK_FALLBACK: HackerRankStats | null = null;
