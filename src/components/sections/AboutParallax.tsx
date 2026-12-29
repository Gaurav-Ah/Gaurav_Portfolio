import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import gauravPortrait from '../../assets/gaurav-portrait.webp';
import { ABOUT_SECTION_DATA } from '../../data/profile';
import { SPRING_SCROLL, VIEWPORT_ONCE } from '../../lib/motion';

export default function AboutParallax() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, SPRING_SCROLL);
  const xShift = useTransform(smoothProgress, [0, 1], [-24, 24]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 lg:py-28 max-w-7xl mx-auto px-6 md:px-10 relative"
    >
      <div className="overflow-x-clip mb-12 text-center">
        <motion.h2
          style={prefersReducedMotion ? undefined : { x: xShift, willChange: 'transform' }}
          className="font-condensed font-black uppercase text-[20vw] sm:text-[16vw] lg:text-[180px] leading-[0.85] tracking-tight about-metallic-text select-none"
        >
          ABOUT
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 space-y-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF4D12]">
            01 // IDENTITY &amp; STACK
          </p>
          <p className="text-sm sm:text-base font-medium uppercase tracking-wide text-[#F5F5F4] leading-relaxed">
            {ABOUT_SECTION_DATA.bioUpper}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {ABOUT_SECTION_DATA.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-[#FF4D12]/35 bg-[#FF4D12]/10 px-3 py-1.5 font-mono text-[11px] text-[#F5F5F4]"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="group relative w-full max-w-sm rounded-2xl border border-white/[0.08] bg-[rgba(18,18,21,0.86)] backdrop-blur-md p-6 overflow-hidden flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1px] rim-orange z-20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 dot-wave opacity-50 pointer-events-none"
            />

            <div className="relative z-10 w-[210px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#FF4D12]/30 shadow-[0_20px_50px_-10px_rgba(255,77,18,0.3)]">
              <img
                src={gauravPortrait}
                alt="Gaurav A. Ahire"
                width={600}
                height={750}
                className="w-full h-full object-cover object-[50%_20%] portrait-vermilion"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
