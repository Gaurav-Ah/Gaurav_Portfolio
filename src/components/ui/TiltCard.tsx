import { useRef, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { SPRING_TILT } from '../../lib/motion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glareColor?: string;
  elevateOnHover?: boolean;
  highlighted?: boolean;
  dimmed?: boolean;
}

/**
 * Zero-re-render 3D tilt card powered by MotionValues + SPRING_TILT.
 * Automatically disables pointer tilt on touch devices and reduced-motion.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 5,
  glareColor = 'rgba(255, 77, 18, 0.14)',
  elevateOnHover = true,
  highlighted = false,
  dimmed = false,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const canTilt = hasFinePointer && !prefersReducedMotion;

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const smoothX = useSpring(mouseX, SPRING_TILT);
  const smoothY = useSpring(mouseY, SPRING_TILT);
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 260, damping: 28 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${glareX}% ${glareY}%, ${glareColor}, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    mouseX.set(px);
    mouseY.set(py);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseEnter = () => {
    if (canTilt) glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    glareOpacity.set(0);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const borderStyle = highlighted
    ? 'border-[#FF4D12]/50 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.9)]'
    : 'border-white/[0.08] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.85)]';

  return (
    <div className="perspective-1000 h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={
          canTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }
            : undefined
        }
        whileHover={
          elevateOnHover && !prefersReducedMotion
            ? { y: -3, transition: { type: 'spring', stiffness: 320, damping: 24 } }
            : undefined
        }
        className={`group relative h-full rounded-2xl bg-[rgba(18,18,21,0.86)] backdrop-blur-md border transition-colors duration-300 hover:border-[#FF4D12]/40 ${borderStyle} ${
          dimmed ? 'opacity-40 scale-[0.98]' : 'opacity-100'
        } ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] rim-orange"
        />

        {canTilt && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{
              background: spotlight,
              opacity: smoothGlareOpacity,
            }}
          />
        )}
        <div className="relative h-full preserve-3d">{children}</div>
      </motion.div>
    </div>
  );
}

export function DepthLayer({
  children,
  depth = 16,
  className = '',
}: {
  children: ReactNode;
  depth?: number;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{ transform: `translateZ(${depth}px)`, transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
}
