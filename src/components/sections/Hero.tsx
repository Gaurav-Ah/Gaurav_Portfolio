import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import gauravPortrait from '../../assets/gaurav-portrait.webp';
import { HERO_INDEX_STRIP } from '../../data/profile';
import { SPRING_SCROLL } from '../../lib/motion';
import MaskedText from '../ui/MaskedText';

interface HeroProps {
  introDone?: boolean;
  onOpenAi: () => void;
}

export default function Hero({ introDone = true, onOpenAi }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, SPRING_SCROLL);

  const contentScale = useTransform(smoothProgress, [0, 1], [1, 0.96]);
  const contentOpacity = useTransform(smoothProgress, [0, 1], [1, 0.35]);
  const contentY = useTransform(smoothProgress, [0, 1], [0, -28]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between pt-8 md:pt-12 pb-8 max-w-7xl mx-auto px-6 md:px-10"
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                scale: contentScale,
                opacity: contentOpacity,
                y: contentY,
                transformOrigin: 'center top',
                willChange: 'transform, opacity',
              }
        }
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1 py-4"
      >
        <div className="lg:col-span-4 z-10 order-2 lg:order-1 text-center lg:text-left">
          <MaskedText delay={0} ready={introDone} className="mb-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF4D12]/35 bg-[#FF4D12]/10 px-3 py-1 font-mono text-[11px] text-[#F5F5F4]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D12] animate-pulse" />
              OPEN FOR 2027 ROLES
            </span>
          </MaskedText>

          <MaskedText delay={0.06} ready={introDone}>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.03] tracking-tight text-[#F5F5F4]">
              AI &amp; Data
              <br />
              <span className="text-[#FF4D12]">Engineer</span>
            </h1>
          </MaskedText>

          <MaskedText delay={0.12} ready={introDone} className="mt-4">
            <p className="font-mono text-xs text-[#9A9A9E]">
              GAURAV A. AHIRE &middot; KKWIEER (7.48 CGPA)
            </p>
          </MaskedText>
        </div>

        <div className="lg:col-span-4 flex items-center justify-center order-1 lg:order-2 relative">
          <div className="group relative w-[250px] sm:w-[290px] lg:w-[320px] aspect-[4/5] flex items-end justify-center">
            <motion.svg
              viewBox="0 0 320 380"
              className="absolute inset-0 w-full h-full pointer-events-none"
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.025, 1] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <defs>
                <radialGradient id="arch-glow" cx="50%" cy="45%" r="50%">
                  <stop offset="0%" stopColor="#FF4D12" stopOpacity="0.28" />
                  <stop offset="65%" stopColor="#A62600" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#08080A" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="160" cy="185" r="145" fill="url(#arch-glow)" />
              <motion.path
                d="M 28 330 A 136 136 0 1 1 292 330"
                fill="none"
                stroke="#FF4D12"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={introDone ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
                transition={{ duration: 1.05, delay: 0.12, ease: 'easeOut' }}
              />
              <motion.path
                d="M 48 330 A 116 116 0 1 1 272 330"
                fill="none"
                stroke="#FF4D12"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={introDone ? { pathLength: 1, opacity: 0.65 } : { pathLength: 0, opacity: 0 }}
                transition={{ duration: 1.15, delay: 0.22, ease: 'easeOut' }}
              />
            </motion.svg>

            <div className="relative z-10 w-[78%] aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.95)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1px] rim-orange z-20"
              />
              <img
                src={gauravPortrait}
                alt="Gaurav A. Ahire"
                width={600}
                height={750}
                loading="eager"
                className="w-full h-full object-cover object-[50%_20%] portrait-vermilion select-none pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, transparent 45%, rgba(8,8,10,0.65) 100%), linear-gradient(to top, rgba(8,8,10,0.8) 0%, transparent 30%)',
                }}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 z-10 order-3 flex flex-col items-center lg:items-end text-center lg:text-right">
          <MaskedText delay={0.14} ready={introDone}>
            <p className="text-sm sm:text-base text-[#9A9A9E] leading-relaxed max-w-sm mb-6">
              Final-year B.Tech AI &amp; Data Science engineer building autonomous agentic AI workflows, cloud data pipelines, and scalable backend systems.
            </p>
          </MaskedText>

          <motion.button
            type="button"
            onClick={onOpenAi}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F4] hover:bg-white text-[#08080A] px-6 py-3 text-xs font-bold shadow-[0_12px_30px_-6px_rgba(255,77,18,0.4)] transition-colors"
          >
            <span>Ask AI Twin</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/[0.08]">
        {HERO_INDEX_STRIP.map((item) => (
          <a
            key={item.num}
            href={item.href}
            className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[rgba(18,18,21,0.72)] px-4 py-3 hover:border-[#FF4D12]/50 transition-colors"
          >
            <span className="font-mono text-xs text-[#FF4D12] font-semibold">{item.num}</span>
            <span className="text-xs font-medium text-[#9A9A9E] group-hover:text-[#F5F5F4] transition-colors">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
