import { useState, useMemo, memo } from 'react';
import { motion } from 'motion/react';
import { Star, ExternalLink, RefreshCw } from 'lucide-react';
import { useCodingStats } from '../../hooks/useCodingStats';
import { SPRING_UI, VIEWPORT_ONCE } from '../../lib/motion';
import TiltCard from '../ui/TiltCard';
import Skeleton from '../ui/Skeleton';

const PLATFORM_TABS = [
  { id: 'all', label: 'All Platforms' },
  { id: 'github', label: 'GitHub' },
  { id: 'leetcode', label: 'LeetCode' },
  { id: 'hackerrank', label: 'HackerRank' },
];

const HEATMAP_COLORS = ['#1A1A1E', '#4A1405', '#8C2507', '#D93800', '#FF5A1A'];

const Sparkline = memo(function Sparkline({ points }: { points: number[] }) {
  const { polyline, area } = useMemo(() => {
    if (!points || points.length === 0) return { polyline: '', area: '' };
    const max = Math.max(...points, 1);
    const w = 240;
    const h = 44;
    const coords = points.map((v, i) => {
      const x = (i / Math.max(points.length - 1, 1)) * w;
      const y = h - (v / max) * (h - 6) - 3;
      return `${x},${y}`;
    });
    const line = coords.join(' ');
    return { polyline: line, area: `0,${h} ${line} ${w},${h}` };
  }, [points]);

  if (!points || points.length === 0) {
    return (
      <div className="h-12 flex items-center justify-center font-mono text-[10px] text-[#9A9A9E]">
        No recent activity points
      </div>
    );
  }

  return (
    <svg viewBox="0 0 240 44" className="w-full h-12 overflow-visible">
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF5A1A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FF5A1A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#spark-fill)" />
      <polyline
        fill="none"
        stroke="#FF4D12"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={polyline}
      />
    </svg>
  );
});

const HeatmapGrid = memo(function HeatmapGrid({ cells }: { cells: number[] }) {
  return (
    <div className="grid grid-cols-12 gap-1 mb-4">
      {cells.map((level, i) => (
        <div
          key={i}
          className="aspect-square rounded-[2px]"
          style={{ backgroundColor: HEATMAP_COLORS[level] || HEATMAP_COLORS[0] }}
        />
      ))}
    </div>
  );
});

export default function CodingHub() {
  const [filter, setFilter] = useState('all');
  const { data, loading, refresh } = useCodingStats();

  const gh = data?.github;
  const lc = data?.leetcode;
  const hr = data?.hackerrank;

  const showGh = filter === 'all' || filter === 'github';
  const showLc = filter === 'all' || filter === 'leetcode';
  const showHr = filter === 'all' || filter === 'hackerrank';

  const lcPct =
    lc && lc.solved !== null && lc.total
      ? Math.min(100, Math.round((lc.solved / lc.total) * 100))
      : 0;
  const lcCircumference = 2 * Math.PI * 36;

  return (
    <section id="coding-hub" className="py-20 lg:py-28 max-w-7xl mx-auto px-6 md:px-10 relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF4D12] mb-2">
            03 // LIVE CODING HUB
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F5F5F4] tracking-tight">
            Engineering Telemetry
          </h2>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/[0.08] bg-[rgba(18,18,21,0.86)] p-1"
            role="tablist"
            aria-label="Filter coding platforms"
          >
            {PLATFORM_TABS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors ${
                    isActive ? 'text-[#08080A] font-semibold' : 'text-[#9A9A9E] hover:text-[#F5F5F4]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="coding-hub-tab"
                      transition={SPRING_UI}
                      className="absolute inset-0 rounded-full bg-[#FF4D12]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            title="Refresh live coding stats"
            aria-label="Refresh live coding stats"
            className="p-2.5 rounded-full border border-white/[0.08] bg-[rgba(18,18,21,0.86)] text-[#9A9A9E] hover:text-[#FF4D12] hover:border-[#FF4D12]/40 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {showGh && (
          <TiltCard maxTilt={4} className="p-6 flex flex-col justify-between gap-5 ascii-dots">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold text-[#F5F5F4] tracking-wider">
                  GITHUB ACTIVITY
                </span>
                <a
                  href={gh?.profileUrl || 'https://github.com/Gaurav-Ah'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9A9A9E] hover:text-[#FF4D12] transition-colors"
                  aria-label="Open GitHub profile"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {loading && !gh ? (
                <div className="space-y-3 my-2">
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ) : (
                <>
                  <HeatmapGrid cells={gh?.heatmap || Array(84).fill(0)} />

                  <div className="rounded-xl border border-white/[0.06] bg-[#08080A]/80 p-3 mb-4">
                    <Sparkline points={gh?.sparkline || []} />
                  </div>

                  {gh?.languages && gh.languages.length > 0 ? (
                    <div className="space-y-2">
                      <div className="h-1.5 w-full rounded-full bg-[#1A1A1E] overflow-hidden flex">
                        {gh.languages.map((lang, idx) => (
                          <div
                            key={lang.name}
                            style={{
                              width: `${lang.pct}%`,
                              backgroundColor:
                                idx === 0
                                  ? '#FF4D12'
                                  : idx === 1
                                  ? '#D93800'
                                  : idx === 2
                                  ? '#9A9A9E'
                                  : '#4A4A50',
                            }}
                          />
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-[#9A9A9E]">
                        {gh.languages.map((l) => (
                          <span key={l.name}>
                            {l.name} {l.pct}%
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <a
                      href={gh?.profileUrl || 'https://github.com/Gaurav-Ah'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-[#9A9A9E] hover:text-[#FF4D12] transition-colors"
                    >
                      View @Gaurav-Ah on GitHub ↗
                    </a>
                  )}
                </>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/[0.08] font-mono">
              <div>
                <div className="text-base font-bold text-[#F5F5F4]">
                  {gh?.repos !== null && gh?.repos !== undefined ? gh.repos : '—'}
                </div>
                <div className="text-[10px] text-[#9A9A9E]">Repos</div>
              </div>
              <div>
                <div className="text-base font-bold text-[#F5F5F4]">
                  {gh?.totalContributions !== null && gh?.totalContributions !== undefined
                    ? gh.totalContributions
                    : '—'}
                </div>
                <div className="text-[10px] text-[#9A9A9E]">Commits (1y)</div>
              </div>
              <div>
                <div className="text-base font-bold text-[#F5F5F4]">
                  {gh?.streak !== null && gh?.streak !== undefined ? `${gh.streak}d` : '—'}
                </div>
                <div className="text-[10px] text-[#9A9A9E]">Streak</div>
              </div>
            </div>
          </TiltCard>
        )}

        {showLc && (
          <TiltCard maxTilt={4} className="p-6 flex flex-col justify-between gap-5 ascii-dots">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold text-[#F5F5F4] tracking-wider">
                  LEETCODE ARENA
                </span>
                <a
                  href={lc?.profileUrl || 'https://leetcode.com/u/gauravahire1/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9A9A9E] hover:text-[#FF4D12] transition-colors"
                  aria-label="Open LeetCode profile"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {loading && !lc ? (
                <div className="space-y-3 my-2">
                  <Skeleton className="h-24 w-24 rounded-full" />
                  <Skeleton className="h-16 w-full" />
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-5 my-4">
                    <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 88 88" className="w-full h-full -rotate-90">
                        <circle
                          cx="44"
                          cy="44"
                          r="36"
                          fill="none"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="5"
                        />
                        <motion.circle
                          cx="44"
                          cy="44"
                          r="36"
                          fill="none"
                          stroke="#FF4D12"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray={lcCircumference}
                          initial={{ strokeDashoffset: lcCircumference }}
                          whileInView={{
                            strokeDashoffset:
                              lcCircumference - (lcPct / 100) * lcCircumference,
                          }}
                          viewport={VIEWPORT_ONCE}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center font-mono">
                        <span className="text-lg font-bold text-[#F5F5F4]">
                          {lc?.solved !== null && lc?.solved !== undefined ? lc.solved : '—'}
                        </span>
                        <span className="text-[9px] text-[#9A9A9E]">
                          {lc?.total ? `/ ${lc.total}` : 'SOLVED'}
                        </span>
                      </div>
                    </div>

                    {lc?.solved === null && (
                      <a
                        href={lc?.profileUrl || 'https://leetcode.com/u/gauravahire1/'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] text-[#9A9A9E] hover:text-[#FF4D12] transition-colors leading-relaxed"
                      >
                        View @gauravahire1 on LeetCode ↗
                      </a>
                    )}
                  </div>

                  <div className="space-y-2.5 my-4 font-mono text-[10px]">
                    {[
                      { label: 'Easy', color: '#F5F5F4', data: lc?.easy },
                      { label: 'Medium', color: '#F59E0B', data: lc?.medium },
                      { label: 'Hard', color: '#FF4D12', data: lc?.hard },
                    ].map((tier) => {
                      const pct =
                        tier.data && tier.data.total
                          ? Math.round((tier.data.solved / tier.data.total) * 100)
                          : 0;
                      return (
                        <div key={tier.label}>
                          <div className="flex justify-between text-[#9A9A9E] mb-1">
                            <span>{tier.label}</span>
                            <span>
                              {tier.data ? `${tier.data.solved} / ${tier.data.total}` : '—'}
                            </span>
                          </div>
                          <div className="h-[3px] w-full rounded-full bg-white/[0.08] overflow-hidden">
                            <div
                              className="h-full rounded-full origin-left transition-transform duration-500"
                              style={{
                                width: '100%',
                                transform: `scaleX(${pct / 100})`,
                                backgroundColor: tier.color,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.08]">
              {lc?.topics && lc.topics.length > 0 ? (
                lc.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#9A9A9E]"
                  >
                    {topic}
                  </span>
                ))
              ) : (
                <a
                  href={lc?.profileUrl || 'https://leetcode.com/u/gauravahire1/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] text-[#9A9A9E] hover:text-[#FF4D12] transition-colors"
                >
                  leetcode.com/u/gauravahire1 ↗
                </a>
              )}
            </div>
          </TiltCard>
        )}

        {showHr && (
          <TiltCard maxTilt={4} className="p-6 flex flex-col justify-between gap-5 ascii-dots">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold text-[#F5F5F4] tracking-wider">
                  HACKERRANK
                </span>
                <a
                  href={hr?.profileUrl || 'https://www.hackerrank.com/profile/gauravahire098'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9A9A9E] hover:text-[#FF4D12] transition-colors"
                  aria-label="Open HackerRank profile"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {loading && !hr ? (
                <div className="space-y-3 my-2">
                  <Skeleton className="h-14 w-full" />
                  <Skeleton className="h-14 w-full" />
                </div>
              ) : hr?.badges && hr.badges.length > 0 ? (
                <div className="space-y-3 my-4">
                  {hr.badges.map((badge) => (
                    <div
                      key={badge.title}
                      className="rounded-xl border border-white/10 bg-[#08080A]/85 p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg border border-[#FF4D12]/35 bg-[#FF4D12]/10 flex items-center justify-center text-[#FF4D12] font-mono text-xs font-bold">
                          ⬡
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#F5F5F4]">{badge.title}</p>
                          <div className="flex items-center gap-0.5 mt-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`w-3 h-3 ${
                                  s <= badge.stars
                                    ? 'text-[#FF4D12] fill-[#FF4D12]'
                                    : 'text-white/15'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-[#9A9A9E]">
                        {badge.stars}★
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-white/10 bg-[#08080A]/85 p-6 my-4 text-center">
                  <a
                    href={hr?.profileUrl || 'https://www.hackerrank.com/profile/gauravahire098'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-[#F5F5F4] hover:text-[#FF4D12] transition-colors"
                  >
                    View @gauravahire098 on HackerRank ↗
                  </a>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#9A9A9E]">Practice ELO</span>
              <span className="text-[#F5F5F4] font-bold">
                {hr?.eloScore !== null && hr?.eloScore !== undefined ? hr.eloScore : '—'}
              </span>
            </div>
          </TiltCard>
        )}
      </div>
    </section>
  );
}
