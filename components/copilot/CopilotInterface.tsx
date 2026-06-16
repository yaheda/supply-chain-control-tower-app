'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Send, Bot, User, RotateCcw, Sparkles } from 'lucide-react';
import { copilotEntries, suggestedPrompts, type CopilotEntry } from '@/data/copilot';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  entry?: CopilotEntry;
  timestamp: Date;
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-[#9B5CF6] animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}

function ResponseBlock({ entry, locale }: { entry: CopilotEntry; locale: string }) {
  const r = entry.response[locale as 'en' | 'fr'];
  const t = useTranslations('copilot');

  const sections = [
    { key: 'summary', label: t('summary'), content: r.summary, color: 'text-[#EDF0F7]', borderColor: 'border-[#3B7EF6]', bg: 'bg-[#3B7EF6]/5' },
    { key: 'risks', label: t('risks'), content: r.risks, color: 'text-[#EF4444]', borderColor: 'border-[#EF4444]/40', bg: 'bg-[#EF4444]/5' },
    { key: 'opportunities', label: t('opportunities'), content: r.opportunities, color: 'text-[#22C55E]', borderColor: 'border-[#22C55E]/40', bg: 'bg-[#22C55E]/5' },
    { key: 'recommendations', label: t('recommendations'), content: r.recommendations, color: 'text-[#F0B429]', borderColor: 'border-[#F0B429]/40', bg: 'bg-[#F0B429]/5' },
    { key: 'financialImpact', label: t('financialImpact'), content: r.financialImpact, color: 'text-[#06D6D6]', borderColor: 'border-[#06D6D6]/40', bg: 'bg-[#06D6D6]/5' },
  ];

  return (
    <div className="space-y-3">
      {sections.map((section) => {
        const items = Array.isArray(section.content) ? section.content : null;
        const text = typeof section.content === 'string' ? section.content : null;

        return (
          <div key={section.key} className={`rounded-lg border ${section.borderColor} ${section.bg} p-3`}>
            <p className={`text-[11px] font-semibold uppercase tracking-wide mb-1.5 ${section.color}`}>
              {section.label}
            </p>
            {text && (
              <p className="text-[13px] text-[#C0C8D8] leading-relaxed whitespace-pre-line">{text}</p>
            )}
            {items && (
              <ul className="space-y-1">
                {items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-[13px] text-[#C0C8D8] leading-relaxed">
                    <span className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${section.color.replace('text-', 'bg-')}`} />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function CopilotInterface() {
  const t = useTranslations('copilot');
  const locale = useLocale();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const findEntry = useCallback((text: string): CopilotEntry | undefined => {
    const lower = text.toLowerCase();
    // Exact match first
    const exact = copilotEntries.find((e) =>
      e.prompt.en.toLowerCase() === lower || e.prompt.fr.toLowerCase() === lower
    );
    if (exact) return exact;

    // Fuzzy match by keywords
    return copilotEntries.find((e) => {
      const promptText = locale === 'fr' ? e.prompt.fr : e.prompt.en;
      const words = lower.split(' ').filter((w) => w.length > 3);
      return words.some((w) => promptText.toLowerCase().includes(w));
    });
  }, [locale]);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking time
    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 600));

    const entry = findEntry(text);
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'ai',
      content: text,
      entry,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  }, [isTyping, findEntry]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  function handleReset() {
    setMessages([]);
    setInput('');
    setIsTyping(false);
  }

  const suggestedInLocale = suggestedPrompts.slice(0, 8);

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Suggested prompts — shown when chat is empty */}
      {messages.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          {/* Welcome header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#9B5CF6] to-[#3B7EF6] flex items-center justify-center ai-glow">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-white">{t('title')}</h2>
              <p className="text-[12px] text-[#6B7A99]">{t('poweredBy')}</p>
            </div>
          </div>

          <p className="text-[12px] text-[#6B7A99] mb-3 uppercase tracking-wide font-medium">{t('suggestedPrompts')}</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {suggestedInLocale.map((sp) => (
              <button
                key={sp.id}
                onClick={() => sendMessage(locale === 'fr' ? sp.label.fr : sp.label.en)}
                className="flex items-center gap-2.5 p-3 bg-[#0F1117] border border-[#1E2330] rounded-xl text-left hover:border-[#3B7EF6]/40 hover:bg-[#161B26] transition-all duration-150 group"
              >
                <span className="text-base flex-shrink-0">{sp.icon}</span>
                <span className="text-[12px] text-[#C0C8D8] group-hover:text-white transition-colors leading-tight">
                  {locale === 'fr' ? sp.label.fr : sp.label.en}
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Messages */}
      {messages.length > 0 && (
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                {msg.role === 'user' ? (
                  <div className="flex justify-end">
                    <div className="max-w-lg flex items-start gap-2.5 flex-row-reverse">
                      <div className="w-7 h-7 rounded-full bg-[#3B7EF6] flex items-center justify-center flex-shrink-0">
                        <User className="w-3.5 h-3.5 text-white" />
                      </div>
                      <div className="bg-[#3B7EF6]/15 border border-[#3B7EF6]/30 rounded-2xl rounded-tr-sm px-4 py-3">
                        <p className="text-[13px] text-white">{msg.content}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#9B5CF6] to-[#3B7EF6] flex items-center justify-center flex-shrink-0 ai-glow mt-0.5">
                      <Bot className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="text-[11px] font-semibold text-[#9B5CF6]">{t('ai')}</p>
                        <div className="flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5 text-[#9B5CF6]" />
                        </div>
                      </div>
                      {msg.entry ? (
                        <ResponseBlock entry={msg.entry} locale={locale} />
                      ) : (
                        <div className="bg-[#0F1117] border border-[#1E2330] rounded-xl p-4">
                          <p className="text-[13px] text-[#C0C8D8] leading-relaxed">
                            {locale === 'fr'
                              ? 'Je n\'ai pas de réponse spécifique pour cette question. Essayez l\'une des questions suggérées ou reformulez votre question.'
                              : 'I don\'t have a specific answer for that question. Try one of the suggested prompts or rephrase your question.'}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2.5"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#9B5CF6] to-[#3B7EF6] flex items-center justify-center flex-shrink-0 ai-glow">
                <Bot className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="bg-[#0F1117] border border-[#1E2330] rounded-xl">
                <TypingIndicator />
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      )}

      {/* Input area */}
      <div className={cn('mt-auto', messages.length > 0 && 'sticky bottom-0 pt-3 bg-[#090B10]')}>
        {messages.length > 0 && (
          <div className="flex gap-2 mb-3 overflow-x-auto pb-1">
            {suggestedInLocale.slice(0, 6).map((sp) => (
              <button
                key={sp.id}
                onClick={() => sendMessage(locale === 'fr' ? sp.label.fr : sp.label.en)}
                className="flex-shrink-0 text-[11px] text-[#6B7A99] hover:text-white border border-[#1E2330] hover:border-[#3B7EF6]/40 rounded-full px-3 py-1 transition-all"
              >
                {sp.icon} {locale === 'fr' ? sp.label.fr : sp.label.en}
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-2 items-center">
          <button
            onClick={handleReset}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#161B26] border border-[#1E2330] text-[#6B7A99] hover:text-white hover:border-[#252D3D] transition-colors flex-shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <div className="flex-1 flex items-center gap-2 bg-[#0F1117] border border-[#1E2330] rounded-xl px-4 py-2.5 focus-within:border-[#3B7EF6]/50 transition-colors">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t('placeholder')}
              disabled={isTyping}
              className="flex-1 bg-transparent text-[13px] text-white placeholder-[#6B7A99] outline-none disabled:opacity-50"
            />
          </div>
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isTyping}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#3B7EF6] hover:bg-[#2d6de4] text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
        <p className="text-[10px] text-[#6B7A99]/50 text-center mt-2">{t('disclaimer')}</p>
      </div>
    </div>
  );
}
