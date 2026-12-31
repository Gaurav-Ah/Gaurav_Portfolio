import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import krishimintPreview from '../../assets/krishimint-preview.webp';
import { PROJECTS } from '../../data/projects';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { SPRING_TILT, VIEWPORT_ONCE } from '../../lib/motion';

function LaptopMockupCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const canTilt = hasFinePointer && !prefersReducedMotion;

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, SPRING_TILT);
  const smoothY = useSpring(mouseY, SPRING_TILT);

  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);
  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1));
    mouseY.set(Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1));
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0.5);
        mouseY.set(0.5);
      }}
      className="relative rounded-2xl border border-white/[0.08] bg-[rgba(18,18,21,0.86)] backdrop-blur-md p-6 md:p-8 overflow-hidden flex flex-col justify-between min-h-[300px]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[1px] rim-orange" />

      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF4D12]">
          FEATURED BUILD // 01
        </span>
        <a
          href="https://krishimentt.gauravahire1122.workers.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] text-[#9A9A9E] hover:text-[#FF4D12] transition-colors"
        >
          KRISHIMINT LIVE ↗
        </a>
      </div>

      <div className="perspective-1200 flex items-center justify-center my-2">
        <motion.div
          style={
            canTilt
              ? { rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }
              : undefined
          }
          className="w-full max-w-md"
        >
          <div className="rounded-t-xl border border-white/15 bg-[#0A0A0C] p-2.5 shadow-[0_20px_40px_rgba(0,0,0,0.85)]">
            <div className="flex items-center gap-1.5 mb-2 px-1">
              <span className="w-2 h-2 rounded-full bg-[#FF4D12]" />
              <span className="w-2 h-2 rounded-full bg-white/25" />
              <span className="w-2 h-2 rounded-full bg-white/15" />
              <span className="ml-2 font-mono text-[9px] text-[#9A9A9E] truncate">
                krishimentt.gauravahire1122.workers.dev
              </span>
            </div>
            <a
              href="https://krishimentt.gauravahire1122.workers.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg overflow-hidden border border-white/10 aspect-video bg-[#08080A]"
            >
              <img
                src={krishimintPreview}
                alt="KrishiMint Live Dashboard"
                width={1200}
                height={675}
                className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-300"
              />
            </a>
          </div>
          <div className="h-3 mx-auto w-[104%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-white/20 to-white/5 border-x border-b border-white/15" />
        </motion.div>
      </div>
    </div>
  );
}

export default function ProjectsShowcase() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section className="py-12 max-w-7xl mx-auto px-6 md:px-10 space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <LaptopMockupCard />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          className="lg:col-span-5 rounded-2xl border border-[#FF4D12]/40 p-7 flex flex-col justify-between min-h-[300px] relative overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, #FF5A1A 0%, #D93800 45%, #6E1800 100%)',
          }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
            ARCHITECTURE PRINCIPLE
          </span>
          <blockquote className="font-serif italic text-3xl sm:text-4xl text-[#F5F5F4] leading-tight my-4">
            &ldquo;Good architecture scales quietly.&rdquo;
          </blockquote>
          <p className="font-mono text-[11px] text-white/80">
            — GAURAV A. AHIRE // SYSTEMS &amp; AI
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-4 grid grid-cols-2 gap-5">
          <motion.a
            href="#projects"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-2xl bg-[#F5F5F4] hover:bg-white text-[#08080A] p-5 flex flex-col justify-between aspect-square shadow-xl transition-colors"
          >
            <div className="flex justify-end">
              <span className="w-8 h-8 rounded-full border border-[#08080A]/20 flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#08080A]/60 block">
                02 // INDEX
              </span>
              <span className="font-display text-base font-bold leading-tight">
                Explore Builds ↗
              </span>
            </div>
          </motion.a>

          <div className="rounded-2xl bg-[#FF4D12] text-[#08080A] p-5 flex flex-col justify-between aspect-square shadow-[0_16px_40px_-10px_rgba(255,77,18,0.5)]">
            <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
              MONOGRAM
            </span>
            <div className="font-condensed font-black text-6xl leading-none tracking-tighter">
              GA
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 rounded-2xl border border-white/[0.08] bg-[rgba(18,18,21,0.86)] backdrop-blur-md p-6 relative overflow-hidden flex flex-col justify-between">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[1px] rim-orange" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 bg-[#FF4D12]/15 rotate-45"
          />

          <div className="flex items-center justify-between mb-6 relative z-10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF4D12]">
                3D SHOWCASE
              </p>
              <h3 className="font-display text-xl font-bold text-[#F5F5F4]">
                Behind the Builds
              </h3>
            </div>
            <a
              href="#projects"
              className="font-mono text-xs text-[#9A9A9E] hover:text-[#FF4D12] transition-colors"
            >
              Deep Dive &darr;
            </a>
          </div>

          <div className="perspective-1200 grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10 py-2">
            {featured.map((proj, idx) => {
              const arcRotate = (idx - 1.5) * 8;
              const arcY = Math.abs(idx - 1.5) * 6;
              return (
                <motion.a
                  key={proj.id}
                  href="#projects"
                  initial={{ rotateY: arcRotate, y: arcY }}
                  whileHover={{ rotateY: 0, y: -8, scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="rounded-xl border border-white/10 bg-[#08080A]/90 p-3.5 hover:border-[#FF4D12]/70 transition-colors shadow-lg"
                >
                  <span className="font-mono text-[10px] text-[#FF4D12] block mb-1">
                    {proj.num}
                  </span>
                  <p className="font-display text-xs font-bold text-[#F5F5F4] truncate">
                    {proj.title}
                  </p>
                  <p className="text-[10px] text-[#9A9A9E] mt-1 line-clamp-2">
                    {proj.subtitle}
                  </p>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
