import { useRef } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  useReducedMotion,
} from 'motion/react';

const MARQUEE_TEXT =
  'Gaurav A. Ahire  /  AI & Data Science  /  Agentic AI  /  Data Engineering  /  Nashik, India  /  B.Tech 2027  /';

export default function VelocityMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 350 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3], { clamp: false });

  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;

    let moveBy = directionFactor.current * -1.4 * (delta / 1000);
    const vf = velocityFactor.get();

    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 3);

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      className="relative w-full overflow-x-clip border-y border-[rgba(255,255,255,0.08)] bg-[#08080A]/80 py-3.5 my-4 select-none"
      aria-hidden="true"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { x, willChange: 'transform' }}
        className="flex whitespace-nowrap w-max"
      >
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A9A9E] pr-8"
          >
            {MARQUEE_TEXT}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
