import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { CONTACT_DATA, SITE_META } from '../../data/profile';
import { LEETCODE_USERNAME } from '../../data/codingStats';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from '../../lib/motion';
import BrandLogo from '../ui/BrandLogo';

export default function Footer({ onOpenAi }: { onOpenAi: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const leetcodeUrl = LEETCODE_USERNAME
    ? `https://leetcode.com/u/${LEETCODE_USERNAME}/`
    : 'https://leetcode.com';

  return (
    <footer
      id="contacts"
      className="border-t border-white/[0.08] bg-[#08080A] pt-16 pb-10 px-6 md:px-10 relative overflow-x-clip"
    >
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full border border-[#FF4D12]/50 bg-[#08080A]/95 backdrop-blur-md px-4 py-2 text-xs font-mono text-[#F5F5F4] shadow-2xl"
            role="status"
          >
            <Check className="w-3.5 h-3.5 text-[#FF4D12]" />
            Email copied to clipboard!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-12 border-b border-white/[0.08] font-mono text-xs">
          <div className="space-y-3">
            <a href="#projects" className="block text-[#9A9A9E] hover:text-[#F5F5F4] transition-colors">
              <span className="text-[#FF4D12] mr-2">*</span>KRISHIMINT
            </a>
            <a href="#projects" className="block text-[#9A9A9E] hover:text-[#F5F5F4] transition-colors">
              <span className="text-[#FF4D12] mr-2">*</span>PLACEMENTOR
            </a>
            <a href="#projects" className="block text-[#9A9A9E] hover:text-[#F5F5F4] transition-colors">
              <span className="text-[#FF4D12] mr-2">*</span>CARECONNECT
            </a>
          </div>

          <div className="space-y-3">
            <a href="#projects" className="block text-[#9A9A9E] hover:text-[#F5F5F4] transition-colors">
              <span className="text-[#FF4D12] mr-2">*</span>DATA PIPELINES
            </a>
            <a href="#experience" className="block text-[#9A9A9E] hover:text-[#F5F5F4] transition-colors">
              <span className="text-[#FF4D12] mr-2">*</span>COGNIFYZ INTERN
            </a>
            <button
              type="button"
              onClick={onOpenAi}
              className="block text-[#FF4D12] font-semibold hover:text-[#FF5A1A] transition-colors"
            >
              <span className="mr-2">*</span>ASK AI TWIN
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 py-8 font-mono text-xs">
          <a
            href="https://github.com/Gaurav-Ah"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-white/[0.08] bg-[rgba(18,18,21,0.75)] px-4 py-3.5 text-[#F5F5F4] hover:border-[#FF4D12]/50 transition-colors flex items-center justify-between"
          >
            <span>GITHUB</span>
            <span className="text-[#FF4D12]">↗</span>
          </a>

          <a
            href="https://linkedin.com/in/gaurav-ahire"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-white/[0.08] bg-[rgba(18,18,21,0.75)] px-4 py-3.5 text-[#F5F5F4] hover:border-[#FF4D12]/50 transition-colors flex items-center justify-between"
          >
            <span>LINKEDIN</span>
            <span className="text-[#FF4D12]">↗</span>
          </a>

          <a
            href={leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-white/[0.08] bg-[rgba(18,18,21,0.75)] px-4 py-3.5 text-[#F5F5F4] hover:border-[#FF4D12]/50 transition-colors flex items-center justify-between"
          >
            <span>LEETCODE</span>
            <span className="text-[#FF4D12]">↗</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="rounded-xl border border-white/[0.08] bg-[rgba(18,18,21,0.75)] px-4 py-3.5 text-[#F5F5F4] hover:border-[#FF4D12]/50 transition-colors flex items-center justify-between gap-2 text-left"
          >
            <span className="truncate">EMAIL: {CONTACT_DATA.email}</span>
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#FF4D12] shrink-0" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#9A9A9E] shrink-0" />
            )}
          </button>
        </div>

        <div className="overflow-hidden py-4 text-center">
          <motion.div
            initial={{ y: '100%' }}
            whileInView={{ y: '0%' }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="font-condensed font-black uppercase text-[24vw] lg:text-[230px] leading-[0.82] tracking-tight text-[#FF4D12] select-none"
          >
            GAURAV
          </motion.div>
        </div>

        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[#9A9A9E]">
          <div className="flex items-center gap-2.5">
            <BrandLogo size="sm" />
            <span>{SITE_META.copyright}</span>
          </div>
          <span>{CONTACT_DATA.location}</span>
        </div>
      </div>
    </footer>
  );
}
