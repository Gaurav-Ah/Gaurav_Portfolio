import type {
  CodingStatsResponse,
  GitHubStats,
  LeetCodeStats,
  HackerRankStats,
} from '../src/data/codingStats';

const REQUEST_TIMEOUT_MS = 8000;

function normalizeHandle(raw: string): string {
  return raw.trim().replace(/^@/, '');
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit = {},
  timeoutMs = REQUEST_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function loadGitHub(username: string, token?: string): Promise<GitHubStats | null> {
  const handle = normalizeHandle(username);
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'gaurav-portfolio-coding-hub',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const [userRes, reposRes, contribRes] = await Promise.allSettled([
    fetchWithTimeout(`https://api.github.com/users/${handle}`, { headers }),
    fetchWithTimeout(
      `https://api.github.com/users/${handle}/repos?per_page=100&sort=updated`,
      { headers }
    ),
    fetchWithTimeout(`https://github-contributions-api.jogruber.de/v4/${handle}?y=last`),
  ]);

  let reposCount: number | null = null;
  let followers: number | null = null;
  let profileUrl = `https://github.com/${handle}`;

  if (userRes.status === 'fulfilled' && userRes.value.ok) {
    const user = await userRes.value.json();
    if (typeof user.public_repos === 'number') reposCount = user.public_repos;
    if (typeof user.followers === 'number') followers = user.followers;
    if (typeof user.html_url === 'string') profileUrl = user.html_url;
  }

  // Top 4 primary language shares across non-fork public repos
  const langMap: Record<string, number> = {};
  if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
    const repos = await reposRes.value.json();
    if (Array.isArray(repos)) {
      for (const r of repos) {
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
          .map(([name, count]) => ({
            name,
            pct: Math.round((count / totalLang) * 100),
          }))
      : [];

  let totalContributions: number | null = null;
  let streak: number | null = null;
  let heatmap: number[] = Array(84).fill(0);
  const sparkline: number[] = [];

  if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
    const contribData = await contribRes.value.json();
    if (contribData?.total?.lastYear !== undefined) {
      totalContributions = Number(contribData.total.lastYear);
    }
    if (Array.isArray(contribData?.contributions)) {
      const allDays = contribData.contributions as { count?: number; level?: number }[];
      const last84 = allDays.slice(-84);
      heatmap = last84.map((d) => Math.max(0, Math.min(4, Number(d?.level ?? 0))));
      while (heatmap.length < 84) heatmap.unshift(0);

      for (let w = 0; w < 12; w++) {
        const slice = last84.slice(w * 7, w * 7 + 7);
        sparkline.push(slice.reduce((sum, d) => sum + Number(d?.count ?? 0), 0));
      }

      // Compute current streak from trailing non-zero days (allowing today=0 if yesterday>0)
      let currentStreak = 0;
      for (let i = allDays.length - 1; i >= 0; i--) {
        const c = Number(allDays[i]?.count ?? 0);
        if (c > 0) {
          currentStreak++;
        } else if (i === allDays.length - 1) {
          continue;
        } else {
          break;
        }
      }
      streak = currentStreak;
    }
  }

  return {
    username: handle,
    repos: reposCount,
    followers,
    totalContributions,
    streak,
    languages,
    heatmap,
    sparkline,
    profileUrl,
  };
}

async function loadLeetCode(username: string): Promise<LeetCodeStats | null> {
  const handle = normalizeHandle(username);
  const profileUrl = `https://leetcode.com/u/${handle}/`;

  const query = `
    query getUserProfile($username: String!) {
      allQuestionsCount { difficulty count }
      matchedUser(username: $username) {
        submitStatsGlobal {
          acSubmissionNum { difficulty count }
        }
        userCalendar {
          streak
        }
        tagProblemCounts {
          advanced { tagName problemsSolved }
          intermediate { tagName problemsSolved }
          fundamental { tagName problemsSolved }
        }
      }
    }
  `;

  try {
    const res = await fetchWithTimeout('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://leetcode.com',
        'User-Agent': 'Mozilla/5.0',
      },
      body: JSON.stringify({ query, variables: { username: handle } }),
    });

    if (!res.ok) return null;
    const json = await res.json();
    const matchedUser = json?.data?.matchedUser;
    if (!matchedUser) return null;

    const acList: { difficulty: string; count: number }[] =
      matchedUser?.submitStatsGlobal?.acSubmissionNum || [];
    const allList: { difficulty: string; count: number }[] =
      json?.data?.allQuestionsCount || [];

    const findCount = (arr: { difficulty: string; count: number }[], diff: string) =>
      arr.find((x) => x.difficulty === diff)?.count ?? null;

    const solved = findCount(acList, 'All');
    const total = findCount(allList, 'All');
    const easyS = findCount(acList, 'Easy');
    const easyT = findCount(allList, 'Easy');
    const medS = findCount(acList, 'Medium');
    const medT = findCount(allList, 'Medium');
    const hardS = findCount(acList, 'Hard');
    const hardT = findCount(allList, 'Hard');

    const tagGroups = [
      ...(matchedUser?.tagProblemCounts?.fundamental || []),
      ...(matchedUser?.tagProblemCounts?.intermediate || []),
      ...(matchedUser?.tagProblemCounts?.advanced || []),
    ] as { tagName: string; problemsSolved: number }[];

    const topics = tagGroups
      .filter((t) => t && t.problemsSolved > 0)
      .sort((a, b) => b.problemsSolved - a.problemsSolved)
      .slice(0, 6)
      .map((t) => t.tagName);

    return {
      username: handle,
      solved,
      total,
      easy: easyS !== null && easyT !== null ? { solved: easyS, total: easyT } : null,
      medium: medS !== null && medT !== null ? { solved: medS, total: medT } : null,
      hard: hardS !== null && hardT !== null ? { solved: hardS, total: hardT } : null,
      topics,
      profileUrl,
    };
  } catch {
    return null;
  }
}

async function loadHackerRank(username: string): Promise<HackerRankStats | null> {
  const handle = normalizeHandle(username);
  const profileUrl = `https://www.hackerrank.com/profile/${handle}`;
  const headers = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    Accept: 'application/json, text/plain, */*',
  };

  try {
    const [badgesRes, eloRes] = await Promise.allSettled([
      fetchWithTimeout(`https://www.hackerrank.com/rest/hackers/${handle}/badges`, { headers }),
      fetchWithTimeout(`https://www.hackerrank.com/rest/hackers/${handle}/scores_elo`, {
        headers,
      }),
    ]);

    let badges: { title: string; stars: number }[] = [];
    let gotAnyValid = false;

    if (badgesRes.status === 'fulfilled' && badgesRes.value.ok) {
      const data = await badgesRes.value.json();
      if (Array.isArray(data?.models)) {
        gotAnyValid = true;
        badges = data.models
          .slice(0, 4)
          .map((b: { badge_name?: string; stars?: number }) => ({
            title: b.badge_name || 'Badge',
            stars: typeof b.stars === 'number' ? b.stars : 0,
          }));
      }
    }

    let eloScore: number | null = null;
    if (eloRes.status === 'fulfilled' && eloRes.value.ok) {
      const data = await eloRes.value.json();
      if (Array.isArray(data)) {
        gotAnyValid = true;
        const top = data.reduce(
          (max: number, item: { practice?: { score?: number } }) =>
            Math.max(max, Number(item?.practice?.score ?? 0)),
          0
        );
        if (top > 0) eloScore = Math.round(top);
      }
    }

    if (!gotAnyValid) return null;

    return {
      username: handle,
      badges,
      eloScore,
      profileUrl,
    };
  } catch {
    return null;
  }
}

export default {
  async fetch(): Promise<Response> {
    const ghUser = normalizeHandle(process.env.GITHUB_USERNAME || 'Gaurav-Ah');
    const lcUser = normalizeHandle(process.env.LEETCODE_USERNAME || 'gauravahire1');
    const hrUser = normalizeHandle(process.env.HACKERRANK_USERNAME || 'gauravahire098');
    const ghToken = process.env.GITHUB_TOKEN;

    const [ghResult, lcResult, hrResult] = await Promise.allSettled([
      loadGitHub(ghUser, ghToken),
      loadLeetCode(lcUser),
      loadHackerRank(hrUser),
    ]);

    const payload: CodingStatsResponse = {
      updatedAt: new Date().toISOString(),
      github: ghResult.status === 'fulfilled' ? ghResult.value : null,
      leetcode: lcResult.status === 'fulfilled' ? lcResult.value : null,
      hackerrank: hrResult.status === 'fulfilled' ? hrResult.value : null,
    };

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  },
};
