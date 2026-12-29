import { motion, useReducedMotion } from 'motion/react';
import gaLogo from '../../assets/ga-logo.webp';
import { SITE_META } from '../../data/profile';

const SIZE_MAP = {
  sm: 28,
  md: 34,
  lg: 56,
} as const;

interface BrandLogoProps {
  size?: keyof typeof SIZE_MAP;
  showWordmark?: boolean;
  className?: string;
}

export default function BrandLogo({
  size = 'md',
  showWordmark = false,
  className = '',
}: BrandLogoProps) {
  const prefersReducedMotion = useReducedMotion();
  const px = SIZE_MAP[size];

  return (
    <motion.span
      whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`inline-flex items-center gap-2.5 shrink-0 select-none ${className}`}
    >
      <img
        src={gaLogo}
        alt="Gaurav Ahire logo"
        width={px}
        height={px}
        style={{ width: px, height: px }}
        className="shrink-0 object-contain"
      />
      {showWordmark && (
        <span className="font-display font-bold text-lg tracking-tight text-[#F5F5F4] whitespace-nowrap">
          {SITE_META.brandShort}
          <span className="text-[#FF4D12]">.</span>
        </span>
      )}
    </motion.span>
  );
}
