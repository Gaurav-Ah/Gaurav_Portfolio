import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, Terminal } from 'lucide-react';
import { NAV_LINKS, SOCIAL_LINKS } from '../../data/profile';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { SPRING_UI } from '../../lib/motion';
import { SocialIcon } from '../ui/SocialIcons';
import BrandLogo from '../ui/BrandLogo';

interface NavbarProps {
  onOpenAi: () => void;
  onOpenTerminal: () => void;
}

export default function Navbar({ onOpenAi, onOpenTerminal }: NavbarProps) {
  const sectionIds = useMemo(() => NAV_LINKS.map((l) => l.id), []);
  const activeSection = useScrollSpy(sectionIds, 150);
  const [mobileOpen, setMobileOpen] = useState(false);

  const github = SOCIAL_LINKS.find((s) => s.icon === 'github');
  const linkedin = SOCIAL_LINKS.find((s) => s.icon === 'linkedin');

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="sticky top-0 z-40 bg-[#08080A]/85 backdrop-blur-md border-b border-[rgba(255,255,255,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center shrink-0"
          aria-label="Gaurav Ahire home"
        >
          <BrandLogo size="md" showWordmark />
        </a>

        <nav
          className="hidden lg:flex items-center gap-6 text-xs font-mono h-full"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative h-full inline-flex items-center transition-colors duration-200 ${
                  isActive ? 'text-[#F5F5F4] font-medium' : 'text-[#9A9A9E] hover:text-[#F5F5F4]'
                }`}
              >
                <span className="text-[#FF4D12] mr-0.5">#</span>
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={SPRING_UI}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#FF4D12]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <motion.button
            type="button"
            onClick={onOpenTerminal}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Open Terminal CLI (ESC)"
            title="Terminal CLI (ESC)"
            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-[#9A9A9E] hover:border-[#FF4D12]/60 hover:text-[#F5F5F4] transition-colors"
          >
            <Terminal className="w-3.5 h-3.5 text-[#FF4D12]" />
            <span>&gt;_</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={onOpenAi}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FF4D12]/40 bg-[#FF4D12]/10 px-3.5 py-1.5 text-xs font-medium text-[#F5F5F4] hover:bg-[#FF4D12]/20 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF4D12]" />
            <span>Ask AI Twin</span>
          </motion.button>

          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-full border border-white/10 bg-white/[0.03] text-[#9A9A9E] hover:text-[#F5F5F4] hover:border-[#FF4D12]/50 transition-colors"
            >
              <SocialIcon name="github" className="w-4 h-4" />
            </a>
          )}

          {linkedin && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-full border border-white/10 bg-white/[0.03] text-[#9A9A9E] hover:text-[#F5F5F4] hover:border-[#FF4D12]/50 transition-colors"
            >
              <SocialIcon name="linkedin" className="w-4 h-4" />
            </a>
          )}
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open Terminal CLI"
            className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-[#F5F5F4]"
          >
            &gt;_
          </button>
          <button
            type="button"
            onClick={onOpenAi}
            className="inline-flex items-center gap-1 rounded-full border border-[#FF4D12]/40 bg-[#FF4D12]/10 px-3 py-1.5 text-[11px] font-medium text-[#F5F5F4]"
          >
            <Sparkles className="w-3 h-3 text-[#FF4D12]" />
            AI
          </button>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="text-[#F5F5F4] p-2 rounded-xl border border-white/10 bg-white/[0.04]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#08080A]/95"
          >
            <div className="px-6 py-4 grid grid-cols-2 gap-2 font-mono text-xs">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2 px-3 rounded-xl border transition-colors ${
                    activeSection === link.id
                      ? 'text-[#F5F5F4] border-[#FF4D12]/50 bg-[#FF4D12]/10'
                      : 'text-[#9A9A9E] border-white/5 hover:text-[#F5F5F4]'
                  }`}
                >
                  <span className="text-[#FF4D12]">#</span>
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
