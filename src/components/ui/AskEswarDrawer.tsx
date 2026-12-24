import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Send, Sparkles, X } from 'lucide-react';
import { trackEvent } from '../../lib/analytics';

interface SourceLink {
  id: string;
  label: string;
  href: string;
  summary: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  sources?: SourceLink[];
  isError?: boolean;
}

interface AskEswarDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTED_QUESTIONS = [
  'Summarize Eswar’s five flagship projects and tech stacks.',
  'What hackathons has Eswar participated in?',
  'How does Eswar study financial markets?',
  'What is Eswar working toward in the roadmap?'
];

export default function AskEswarDrawer({ open, onClose }: AskEswarDrawerProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const ask = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    setInput('');
    const historyPayload = messages
      .filter((m) => !m.isError)
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, { role: 'user', content: question }]);
    setLoading(true);
    trackEvent('ask_eswar_query', { length: String(question.length) });

    try {
      const res = await fetch('/api/ask-eswar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, history: historyPayload })
      });

      const data = (await res.json()) as {
        answer?: string;
        sources?: SourceLink[];
        error?: string;
      };

      if (!res.ok || !data.answer) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            isError: true,
            content:
              data.error ||
              'ASK ESWAR is temporarily unavailable. You can explore the portfolio sections directly or use the Command Palette (⌘K).'
          }
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.answer || '',
          sources: Array.isArray(data.sources) ? data.sources : []
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          isError: true,
          content:
            'Unable to reach the server right now. Check your connection or browse projects and case studies directly.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void ask(input);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Ask Eswar AI portfolio guide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] bg-[#08090A]/75 flex justify-end"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#101113] border-l border-white/12 flex flex-col"
          >
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#A4A6AA]">
                  <Sparkles size={13} strokeWidth={1.5} aria-hidden="true" />
                  <span>ASK ESWAR.</span>
                </div>
                <p className="mt-1.5 text-xs text-[#74777C] leading-relaxed">
                  Automated AI portfolio guide grounded strictly in published portfolio data —
                  not Eswar personally.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Ask Eswar drawer"
                className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* Conversation Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-6 py-6 space-y-6"
            >
              {messages.length === 0 ? (
                <div className="space-y-5">
                  <p className="text-sm text-[#A4A6AA] leading-relaxed">
                    Ask about flagship projects, architecture decisions, hackathons, market study
                    frameworks, or how to collaborate. Unverified details are never invented.
                  </p>
                  <div className="border-t border-white/10 pt-5 space-y-2">
                    <p className="text-[11px] font-mono text-[#74777C] mb-3">
                      Suggested prompts
                    </p>
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => void ask(q)}
                        className="w-full text-left px-3.5 py-2.5 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] bg-[#151618] border border-white/10 hover:border-white/25 transition-colors cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={
                      msg.role === 'user'
                        ? 'pl-8 text-right'
                        : 'pr-4 text-left border-l border-white/15 pl-4'
                    }
                  >
                    <p className="text-[11px] font-mono text-[#74777C] mb-1.5">
                      {msg.role === 'user' ? 'You' : 'AI Portfolio Guide'}
                    </p>
                    <p
                      className={`text-sm leading-[1.7] whitespace-pre-wrap ${
                        msg.isError
                          ? 'text-[#A4A6AA]'
                          : msg.role === 'user'
                          ? 'text-[#F3F3F1]'
                          : 'text-[#F3F3F1]/90'
                      }`}
                    >
                      {msg.content}
                    </p>
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-white/[0.08] flex flex-wrap gap-x-4 gap-y-2">
                        {msg.sources.map((src) => (
                          <Link
                            key={src.id}
                            to={src.href}
                            onClick={onClose}
                            className="inline-flex items-center gap-1 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] nav-underline"
                          >
                            <span>{src.label}</span>
                            <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}

              {loading && (
                <div className="border-l border-white/15 pl-4">
                  <p className="text-[11px] font-mono text-[#74777C] mb-1">
                    AI Portfolio Guide
                  </p>
                  <p className="text-sm text-[#74777C]">Reading published portfolio data...</p>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-4 border-t border-white/10 bg-[#08090A] flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={600}
                placeholder="Ask about projects, hackathons, or focus..."
                aria-label="Ask a question about Eswar's portfolio"
                className="flex-1 bg-[#151618] border border-white/12 px-3.5 py-2.5 text-sm text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={loading || input.trim().length < 2}
                aria-label="Send question"
                className="inline-flex items-center justify-center w-10 h-10 bg-[#F3F3F1] text-[#08090A] hover:bg-white disabled:opacity-40 transition-colors cursor-pointer shrink-0"
              >
                <Send size={15} strokeWidth={1.6} />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
