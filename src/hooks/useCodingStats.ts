import { useState, useEffect, useCallback } from 'react';
import {
  GITHUB_USERNAME,
  LEETCODE_USERNAME,
  HACKERRANK_USERNAME,
  MANUAL_HACKERRANK_FALLBACK,
  CACHE_TTL_MS,
  type CodingStatsResponse,
  type GitHubStats,
} from '../data/codingStats';

const STORAGE_KEY = 'coding_stats_cache_v1';

function normalizeHandle(raw: string): string {
  return raw.trim().replace(/^@/, '');
}

function readCache(): CodingStatsResponse | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.data as CodingStatsResponse;
  } catch {
    return null;
  }
}

function writeCache(data: CodingStatsResponse): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // ignore storage quota errors
  }
}

async function fetchClientGitHubFallback(): Promise<GitHubStats | null> {
  const handle = normalizeHandle(GITHUB_USERNAME);
  const [userRes, reposRes, contribRes] = await Promise.allSettled([
    fetch(`https://api.github.com/users/${handle}`),
    fetch(`https://api.github.com/users/${handle}/repos?per_page=100&sort=updated`),
    fetch(`https://github-contributions-api.jogruber.de/v4/${handle}?y=last`),
  ]);

  let repos: number | null = null;
  let followers: number | null = null;
  let profileUrl = `https://github.com/${handle}`;

  if (userRes.status === 'fulfilled' && userRes.value.ok) {
    const u = await userRes.value.json();
    if (typeof u.public_repos === 'number') repos = u.public_repos;
    if (typeof u.followers === 'number') followers = u.followers;
    if (typeof u.html_url === 'string') profileUrl = u.html_url;
  }

  const langMap: Record<string, number> = {};
  if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
    const list = await reposRes.value.json();
    if (Array.isArray(list)) {
      for (const r of list) {
        if (r && !r.fork && typeof r.language === 'string' && r.language) {
          langMap[r.language] = (langMap[r.language] || 0) + 1;
        }
      }
    }
  }
  const totalLang = Object.values(langMap).reduce((a, b) => a + b, 0);
  const languages =
    totalLang > 0
      ? Object.entries(langMap)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 4)
          .map(([name, c]) => ({ name, pct: Math.round((c / totalLang) * 100) }))
      : [];

  let totalContributions: number | null = null;
  let streak: number | null = null;
  let heatmap: number[] = Array(84).fill(0);
  const sparkline: number[] = [];

  if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
    const c = await contribRes.value.json();
    if (c?.total?.lastYear !== undefined) {
      totalContributions = Number(c.total.lastYear);
    }
    if (Array.isArray(c?.contributions)) {
      const allDays = c.contributions as { count?: number; level?: number }[];
      const last84 = allDays.slice(-84);
      heatmap = last84.map((d) => Math.max(0, Math.min(4, Number(d?.level ?? 0))));
      while (heatmap.length < 84) heatmap.unshift(0);
      for (let w = 0; w < 12; w++) {
        const slice = last84.slice(w * 7, w * 7 + 7);
        sparkline.push(slice.reduce((s, d) => s + Number(d?.count ?? 0), 0));
      }

      let currentStreak = 0;
      for (let i = allDays.length - 1; i >= 0; i--) {
        const cnt = Number(allDays[i]?.count ?? 0);
        if (cnt > 0) currentStreak++;
        else if (i === allDays.length - 1) continue;
        else break;
      }
      streak = currentStreak;
    }
  }

  return {
    username: handle,
    repos,
    followers,
    totalContributions,
    streak,
    languages,
    heatmap,
    sparkline,
    profileUrl,
  };
}

export function useCodingStats() {
  const [data, setData] = useState<CodingStatsResponse | null>(() => readCache());
  const [loading, setLoading] = useState<boolean>(() => !readCache());

  const loadStats = useCallback(async (bypassCache = false) => {
    if (!bypassCache) {
      const cached = readCache();
      if (cached) {
        setData(cached);
        setLoading(false);
        return;
      }
    }

    setLoading(true);
    try {
      const res = await fetch('/api/coding-stats');
      if (res.ok) {
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const json = (await res.json()) as CodingStatsResponse;
          if (json && json.updatedAt) {
            const normalized: CodingStatsResponse = {
              ...json,
              hackerrank: json.hackerrank ?? MANUAL_HACKERRANK_FALLBACK,
            };
            writeCache(normalized);
            setData(normalized);
            setLoading(false);
            return;
          }
        }
      }
    } catch {
      // /api/coding-stats not mounted in plain Vite dev -> fallback to CORS-safe GitHub
    }

    const gh = await fetchClientGitHubFallback();
    const lcHandle = normalizeHandle(LEETCODE_USERNAME);
    const hrHandle = normalizeHandle(HACKERRANK_USERNAME);

    const fallback: CodingStatsResponse = {
      updatedAt: new Date().toISOString(),
      github: gh,
      leetcode: {
        username: lcHandle,
        solved: null,
        total: null,
        easy: null,
        medium: null,
        hard: null,
        topics: [],
        profileUrl: `https://leetcode.com/u/${lcHandle}/`,
      },
      hackerrank: MANUAL_HACKERRANK_FALLBACK ?? {
        username: hrHandle,
        badges: [],
        eloScore: null,
        profileUrl: `https://www.hackerrank.com/profile/${hrHandle}`,
      },
    };

    setData(fallback);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadStats(false);
  }, [loadStats]);

  const refresh = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    loadStats(true);
  }, [loadStats]);

  return { data, loading, refresh };
}
