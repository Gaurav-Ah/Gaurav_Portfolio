import { useRef, useEffect, type ReactNode } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { SPRING_SCROLL } from '../../lib/motion';

interface ScrollScaleCardProps {
  children: ReactNode;
  index?: number;
  onEnterCenter?: (index: number) => void;
  className?: string;
}

export default function ScrollScaleCard({
  children,
  index = 0,
  onEnterCenter,
  className = '',
}: ScrollScaleCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_SCROLL);

  useEffect(() => {
    if (!onEnterCenter) return;
    return scrollYProgress.on('change', (v) => {
      if (v >= 0.35 && v <= 0.65) {
        onEnterCenter(index);
      }
    });
  }, [scrollYProgress, index, onEnterCenter]);

  const scaleRange = isDesktop ? [0.72, 1, 1, 0.84] : [0.92, 1, 1, 0.94];
  const scale = useTransform(smoothProgress, [0, 0.38, 0.62, 1], scaleRange);
  const opacity = useTransform(smoothProgress, [0, 0.32, 0.68, 1], [0.35, 1, 1, 0.45]);
  const y = useTransform(smoothProgress, [0, 0.5, 1], [36, 0, -28]);

  return (
    <motion.div
      ref={cardRef}
      style={
        prefersReducedMotion
          ? undefined
          : {
              scale,
              opacity,
              y,
              transformOrigin: 'center center',
              willChange: 'transform, opacity',
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
