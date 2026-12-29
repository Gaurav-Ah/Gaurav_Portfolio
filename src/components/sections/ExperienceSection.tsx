import { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { CGPA_VALUE } from '../../data/profile';
import { SKILL_RINGS } from '../../data/skills';
import { TIMELINE_ENTRIES } from '../../data/experience';
import { SPRING_SCROLL, VIEWPORT_ONCE } from '../../lib/motion';

function SkillRing({ name, pct, sub }: { name: string; pct: number; sub: string }) {
  const r = 34;
  const circ = 2 * Math.PI * r;
  const targetOffset = circ - (pct / 100) * circ;

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[rgba(18,18,21,0.86)] p-4 flex flex-col items-center text-center relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[1px] rim-orange" />

      <div className="relative w-20 h-20 flex items-center justify-center mb-3">
        <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
          <circle
            cx="40"
            cy="40"
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="4.5"
          />
          <motion.circle
            cx="40"
            cy="40"
            r={r}
            fill="none"
            stroke="#FF4D12"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            whileInView={{ strokeDashoffset: targetOffset }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
        </svg>
        <span className="absolute font-mono text-xs font-bold text-[#F5F5F4]">{pct}%</span>
      </div>

      <p className="font-display text-sm font-bold text-[#F5F5F4]">{name}</p>
      <p className="font-mono text-[10px] text-[#9A9A9E] mt-0.5">{sub}</p>
    </div>
  );
}

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const spineScaleY = useSpring(scrollYProgress, SPRING_SCROLL);

  return (
    <section id="experience" className="py-16 lg:py-24 relative">
      <div className="bg-[#FF4D12] text-[#08080A] py-6 px-6 md:px-10 mb-16">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl leading-tight">
            &ldquo;Turning raw data into autonomous, shippable software.&rdquo;
          </p>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold">
            04 // MANIFESTO &amp; TIMELINE
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 grid grid-cols-2 gap-4">
          {SKILL_RINGS.map((ring) => (
            <SkillRing key={ring.name} {...ring} />
          ))}
        </div>

        <div
          ref={timelineRef}
          className="lg:col-span-5 relative rounded-2xl border border-white/[0.08] bg-[rgba(18,18,21,0.86)] p-6 md:p-7 ascii-dots"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[1px] rim-orange" />

          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF4D12] mb-6">
            EXPERIENCE &amp; LEADERSHIP
          </h3>

          <div className="relative pl-6 space-y-7">
            <div className="absolute left-[5px] top-1 bottom-1 w-[2px] bg-white/10" />
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { scaleY: spineScaleY, transformOrigin: 'top', willChange: 'transform' }
              }
              className="absolute left-[5px] top-1 bottom-1 w-[2px] bg-[#FF4D12]"
            />

            {TIMELINE_ENTRIES.map((entry, idx) => (
              <motion.div
                key={entry.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D12] border-2 border-[#08080A] absolute -left-[24px] top-1.5" />
                <span className="font-mono text-[10px] text-[#FF4D12] block mb-0.5">
                  {entry.period}
                </span>
                <h4 className="font-display text-sm font-bold text-[#F5F5F4]">{entry.title}</h4>
                <p className="text-xs font-medium text-[#F5F5F4]/80 mb-1">{entry.role}</p>
                <p className="text-xs text-[#9A9A9E] leading-relaxed">{entry.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="rounded-2xl border border-white/[0.08] bg-[rgba(18,18,21,0.86)] p-6">
            <div className="font-condensed font-black text-6xl text-[#F5F5F4] leading-none">
              {CGPA_VALUE}
            </div>
            <p className="font-mono text-[11px] text-[#9A9A9E] mt-2 uppercase tracking-wider">
              B.Tech CGPA (KKWIEER)
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[rgba(18,18,21,0.86)] p-6">
            <div className="font-condensed font-black text-6xl text-[#F5F5F4] leading-none">
              3+
            </div>
            <p className="font-mono text-[11px] text-[#9A9A9E] mt-2 uppercase tracking-wider">
              Production AI &amp; Data Builds
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[rgba(18,18,21,0.86)] p-6">
            <div className="font-condensed font-black text-6xl text-[#F5F5F4] leading-none">
              2027
            </div>
            <p className="font-mono text-[11px] text-[#9A9A9E] mt-2 uppercase tracking-wider">
              Graduation Year
            </p>
          </div>

          <div className="rounded-full border border-[#FF4D12]/40 bg-[#FF4D12]/10 px-4 py-2.5 text-center font-mono text-[11px] text-[#F5F5F4]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF4D12] mr-2 animate-pulse" />
            Open for 2027 AI &amp; Data Roles
          </div>
        </div>
      </div>
    </section>
  );
}
