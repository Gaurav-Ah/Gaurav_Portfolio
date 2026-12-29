import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../../lib/motion';

interface MaskedTextProps {
  children: ReactNode;
  delay?: number;
  ready?: boolean;
  className?: string;
}

export default function MaskedText({
  children,
  delay = 0,
  ready = true,
  className = '',
}: MaskedTextProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={ready ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration: 0.58, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.div>
    </div>
  );
}
