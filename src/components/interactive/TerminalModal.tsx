import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, X } from 'lucide-react';
import { ABOUT_SECTION_DATA, CGPA_VALUE, CONTACT_DATA } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { SKILL_RINGS } from '../../data/skills';
import { TIMELINE_ENTRIES, EDUCATION } from '../../data/experience';

const COMMAND_LIST = [
  'help',
  'about',
  'projects',
  'skills',
  'experience',
  'cgpa',
  'contact',
  'resume',
  'clear',
  'exit',
];

function runCliCommand(rawCmd: string): string {
  const cmd = rawCmd.trim().toLowerCase();

  switch (cmd) {
    case 'help':
      return `Available commands:\n  ${COMMAND_LIST.join('  ·  ')}`;
    case 'about':
      return ABOUT_SECTION_DATA.bioUpper;
    case 'projects':
      return PROJECTS.map((p, i) => `${i + 1}. ${p.title} — ${p.simpleStory.outcome}`).join('\n');
    case 'skills':
      return `${SKILL_RINGS.map((s) => `${s.name} (${s.pct}%)`).join(' · ')}\nStack: ${ABOUT_SECTION_DATA.skills.join(', ')}`;
    case 'experience':
      return TIMELINE_ENTRIES.map(
        (t) => `[${t.period}] ${t.title} — ${t.role}\n  ${t.detail}`
      ).join('\n\n');
    case 'cgpa':
      return `${CGPA_VALUE} / 10 (${EDUCATION[0].title} @ KKWIEER)`;
    case 'contact':
      return `Email: ${CONTACT_DATA.email}\nPhone: ${CONTACT_DATA.phone}\nLocation: ${CONTACT_DATA.location}`;
    case 'resume':
      return `Education: ${EDUCATION[0].title} (${EDUCATION[0].period}) · ${CGPA_VALUE} CGPA`;
    default:
      return `Command not found: "${cmd}". Type "help" to see available commands.`;
  }
}

export default function TerminalModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      id: 'init',
      type: 'output',
      text: `Gaurav CLI v2.0 — Type "help" for commands, or press ESC to close.`,
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const cmd = trimmed.toLowerCase();
    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }
    if (cmd === 'exit') {
      setInput('');
      onClose();
      return;
    }

    const output = runCliCommand(trimmed);
    setHistory((prev) => [
      ...prev,
      { id: `${Date.now()}-in`, type: 'input', text: trimmed },
      { id: `${Date.now()}-out`, type: 'output', text: output },
    ]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Interactive Terminal"
            className="w-full max-w-2xl rounded-2xl border border-[#FF4D12]/35 bg-[#08080A]/95 backdrop-blur-md shadow-[0_24px_70px_-15px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col max-h-[75vh]"
          >
            <div className="px-4 py-3 border-b border-white/[0.08] bg-[#121215] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Terminal className="w-4 h-4 text-[#FF4D12]" />
                <span className="font-mono text-xs text-[#F5F5F4] font-semibold">
                  gaurav@portfolio:~
                </span>
                <span className="font-mono text-[10px] text-[#9A9A9E] border border-white/10 rounded px-1.5 py-0.5">
                  ESC
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="p-1.5 rounded-lg text-[#9A9A9E] hover:text-[#F5F5F4] hover:bg-white/5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              ref={scrollRef}
              data-lenis-prevent
              className="flex-1 overflow-y-auto p-5 font-mono text-xs space-y-3 leading-relaxed"
            >
              {history.map((entry) => (
                <div key={entry.id}>
                  {entry.type === 'input' ? (
                    <div className="text-[#F5F5F4]">
                      <span className="text-[#FF4D12] mr-2">$</span>
                      {entry.text}
                    </div>
                  ) : (
                    <pre className="whitespace-pre-wrap text-[#9A9A9E] font-mono">
                      {entry.text}
                    </pre>
                  )}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="px-5 py-3.5 border-t border-white/[0.08] bg-[#121215]/80 flex items-center gap-2 font-mono text-xs"
            >
              <span className="text-[#FF4D12]">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type 'help', 'cgpa', 'projects'..."
                className="flex-1 bg-transparent text-[#F5F5F4] placeholder-[#9A9A9E]/60 focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
