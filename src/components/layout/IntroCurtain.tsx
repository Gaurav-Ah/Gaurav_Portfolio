import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { EASE_CURTAIN } from '../../lib/motion';
import BrandLogo from '../ui/BrandLogo';

export const ENABLE_INTRO_CURTAIN = true;
export const CURTAIN_DURATION_MS = 1000;

export default function IntroCurtain({ onComplete }: { onComplete?: () => void }) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (!ENABLE_INTRO_CURTAIN || typeof window === 'undefined') return false;
    try {
      return !window.sessionStorage.getItem('intro_seen');
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible || prefersReducedMotion) {
      if (visible) {
        try {
          window.sessionStorage.setItem('intro_seen', '1');
        } catch {
          // ignore
        }
        setVisible(false);
      }
      onComplete?.();
      return;
    }

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / CURTAIN_DURATION_MS) * 100));
      setProgress(pct);

      if (elapsed < CURTAIN_DURATION_MS) {
        rafId = requestAnimationFrame(tick);
      } else {
        try {
          window.sessionStorage.setItem('intro_seen', '1');
        } catch {
          // ignore
        }
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 100);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-curtain"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: EASE_CURTAIN }}
          className="fixed inset-0 z-[100] bg-[#08080A] flex flex-col items-center justify-center px-6 select-none"
          aria-hidden="true"
        >
          <div className="w-full max-w-xs flex flex-col items-center gap-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <BrandLogo size="lg" />
            </motion.div>

            <div className="w-full h-[1px] bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#FF4D12] origin-left transition-transform duration-75 ease-out"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>

            <div className="font-mono text-xs text-[#9A9A9E] tracking-widest">
              {String(progress).padStart(2, '0')}–100%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
