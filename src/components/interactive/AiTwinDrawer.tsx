import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquareCode, X, Send } from 'lucide-react';
import gauravAvatar from '../../assets/gaurav-avatar.webp';
import { AI_TWIN_STARTERS, CGPA_VALUE, CONTACT_DATA } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { TIMELINE_ENTRIES, EDUCATION } from '../../data/experience';

function buildMockPortfolioReply(query: string): string {
  const q = query.toLowerCase();

  if (q.includes('30s') || q.includes('summarize') || q.includes('who is')) {
    return (
      `Gaurav A. Ahire is a final-year B.Tech (AI & Data Science) student at K. K. Wagh Institute, Nashik (CGPA: ${CGPA_VALUE}), graduating in 2027.\n\n` +
      `He builds autonomous agentic AI workflows, high-throughput data engineering pipelines (Zomato DE Pipeline with AWS S3, Snowflake, dbt & Airflow), and FastAPI / Spring Boot backend APIs — backed by a Data Analysis Internship at Cognifyz Technologies (Feb 2026).`
    );
  }

  if (q.includes('project') || q.includes('simply') || q.includes('built')) {
    const highlights = PROJECTS.slice(0, 4)
      .map((p) => `• ${p.title}: ${p.simpleStory.outcome}`)
      .join('\n');
    return `Here are Gaurav’s featured builds in plain English:\n\n${highlights}`;
  }

  if (q.includes('fit') || q.includes('role') || q.includes('ai') || q.includes('data')) {
    return (
      `Gaurav is a strong match for 2027 AI/ML, Data Engineering, and Backend roles:\n\n` +
      `• Experience: ${TIMELINE_ENTRIES[0].role} @ ${TIMELINE_ENTRIES[0].title} (${TIMELINE_ENTRIES[0].period})\n` +
      `• Education: ${EDUCATION[0].title} (${EDUCATION[0].score})\n` +
      `• Leadership: Phoenix Club Event Head, NSS Volunteer, MIT & INDRADHANU Hackathons`
    );
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach')) {
    return (
      `You can reach Gaurav directly:\n\n` +
      `• Email: ${CONTACT_DATA.email}\n` +
      `• Phone: ${CONTACT_DATA.phone}\n` +
      `• Location: ${CONTACT_DATA.location}\n` +
      `• GitHub: github.com/Gaurav-Ah | LinkedIn: linkedin.com/in/gaurav-ahire`
    );
  }

  return (
    `I'm Gaurav's AI Twin! Ask me about his B.Tech AI & Data Science background (${CGPA_VALUE} CGPA), projects (KrishiMint, Placementor, CareConnect, Data Pipelines), Cognifyz internship, or contact details.`
  );
}

export default function AiTwinDrawer({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [modeLabel, setModeLabel] = useState<'Live Gemini AI' | 'Portfolio Q&A Mode'>('Portfolio Q&A Mode');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi! I'm Gaurav's AI Twin. Ask me anything about his projects, skills, or fit for your team.",
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const userMsg = { id: `${Date.now()}-u`, role: 'user', text: trimmed };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsTyping(true);

    let replyText = '';
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4500);

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.reply === 'string' && data.reply.trim()) {
          replyText = data.reply.trim();
          setModeLabel('Live Gemini AI');
        }
      }
    } catch {
      // Backend /api/chat not mounted -> use structured fallback
    }

    if (!replyText) {
      setModeLabel('Portfolio Q&A Mode');
      await new Promise((r) => setTimeout(r, 350));
      replyText = buildMockPortfolioReply(trimmed);
    }

    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-a`, role: 'assistant', text: replyText },
    ]);
    setIsTyping(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            aria-label="Ask AI Twin"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md border-l border-white/10 bg-[#08080A]/95 backdrop-blur-md shadow-2xl flex flex-col"
          >
            <div className="px-5 py-4 border-b border-white/[0.08] bg-[#121215]/90 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/[0.06] border border-[#FF4D12]/40 overflow-hidden shrink-0">
                  <img
                    src={gauravAvatar}
                    alt="Gaurav A. Ahire"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#F5F5F4] flex items-center gap-2">
                    Ask AI Twin
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D12]" />
                  </h3>
                  <p className="text-[10px] font-mono text-[#9A9A9E]">
                    /api/chat &middot; {modeLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI Twin"
                className="p-2 rounded-xl border border-white/10 text-[#9A9A9E] hover:text-[#F5F5F4] hover:border-[#FF4D12]/50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              ref={listRef}
              data-lenis-prevent
              className="flex-1 overflow-y-auto p-5 space-y-3 text-xs leading-relaxed"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-[#FF4D12] text-[#08080A] font-semibold rounded-br-sm'
                        : 'bg-[#121215] border border-white/[0.08] text-[#F5F5F4]/90 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm bg-[#121215] border border-white/[0.08] px-4 py-2 text-[#FF4D12] font-mono text-[11px]">
                    Thinking...
                  </div>
                </div>
              )}
            </div>

            <div className="px-4 pb-3 flex flex-wrap gap-1.5">
              {AI_TWIN_STARTERS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="text-[10px] font-mono rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[#9A9A9E] hover:border-[#FF4D12]/60 hover:text-[#F5F5F4] transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-4 border-t border-white/[0.08] bg-[#121215]/80 flex items-center gap-2.5"
            >
              <MessageSquareCode className="w-4 h-4 text-[#FF4D12] flex-shrink-0" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, or CGPA..."
                className="flex-1 bg-transparent text-xs text-[#F5F5F4] placeholder-[#9A9A9E]/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="p-2 rounded-xl bg-[#FF4D12] text-[#08080A] hover:bg-[#FF5A1A] disabled:opacity-40 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
