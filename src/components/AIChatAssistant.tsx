import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  X,
  Minus,
  RotateCcw,
  Sparkles,
  MessageCircle,
  AlertCircle,
  Loader2,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { AIChatMessage, AIKnowledgeBase, SiteSettings } from '../types';
import { WELCOME_AI_MESSAGE, SUGGESTED_AI_QUESTIONS } from '../data/aiKnowledgeBase';
import { formatWhatsAppUrl } from '../utils/whatsapp';
import { safeGetJSON, safeSetJSON } from '../utils/safeStorage';

interface AIChatAssistantProps {
  settings: SiteSettings;
  knowledgeBase: AIKnowledgeBase;
  availableCount: number;
  minPrice?: number;
  maxPrice?: number;
}

const CHAT_HISTORY_STORAGE_KEY = 'zp_ai_chat_history';

function formatMessageTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString('bn-BD', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

function createWelcomeMessage(): AIChatMessage {
  return {
    id: 'welcome_msg',
    role: 'assistant',
    content: WELCOME_AI_MESSAGE,
    timestamp: new Date().toISOString(),
  };
}

// Safely render **bold** spans without raw HTML injection
function renderFormattedLine(line: string, lineIdx: number): React.ReactNode {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return (
    <React.Fragment key={lineIdx}>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-bold text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </React.Fragment>
  );
}

function renderMessageContent(content: string): React.ReactNode {
  const lines = content.split('\n');
  return (
    <div className="space-y-1 break-words leading-relaxed">
      {lines.map((line, idx) => {
        if (!line.trim()) {
          return <div key={idx} className="h-1.5" />;
        }
        return <p key={idx}>{renderFormattedLine(line, idx)}</p>;
      })}
    </div>
  );
}

export const AIChatAssistant: React.FC<AIChatAssistantProps> = ({
  settings,
  knowledgeBase,
  availableCount,
  minPrice,
  maxPrice,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isButtonVisible, setIsButtonVisible] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);

  const [messages, setMessages] = useState<AIChatMessage[]>(() => {
    const saved = safeGetJSON<AIChatMessage[]>(CHAT_HISTORY_STORAGE_KEY, []);
    if (Array.isArray(saved) && saved.length > 0) {
      return saved.slice(-30);
    }
    return [createWelcomeMessage()];
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const logoSrc = settings.logoUrl || '/zero_point_logo.png';
  const adminWaUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    'আসসালামু আলাইকুম ZERO POINT FF, আমি Free Fire অ্যাকাউন্ট কেনাবেচা সম্পর্কে অ্যাডমিনের সাহায্য চাই।'
  );

  // Entrance timing aligned cleanly with FloatingWhatsApp
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsButtonVisible(true);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  // Persist chat history
  useEffect(() => {
    safeSetJSON(CHAT_HISTORY_STORAGE_KEY, messages.slice(-30));
  }, [messages]);

  // Auto-scroll to latest message when opened or updated
  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isSending, isOpen]);

  // Focus input on open (desktop only to avoid sudden mobile keyboard pop)
  useEffect(() => {
    if (isOpen && typeof window !== 'undefined' && window.innerWidth >= 640) {
      const t = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const handleResetChat = () => {
    const initial = [createWelcomeMessage()];
    setMessages(initial);
    setShowSuggestions(true);
    safeSetJSON(CHAT_HISTORY_STORAGE_KEY, initial);
  };

  const handleSendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? inputText).trim();
    if (!text || isSending) return;

    const userMsg: AIChatMessage = {
      id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };

    const historyPayload = messages
      .filter((m) => !m.isError && m.id !== 'welcome_msg')
      .slice(-10)
      .map((m) => ({
        role: m.role,
        content: m.content,
      }));

    setMessages((prev) => [...prev, userMsg]);
    if (!textOverride) {
      setInputText('');
    }
    setShowSuggestions(false);
    setIsSending(true);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 25000);

      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          message: text,
          history: historyPayload,
          knowledgeBase,
          siteContext: {
            whatsappNumber: settings.whatsappNumber,
            bkash: settings.bkash,
            nagad: settings.nagad,
            facebookPageUrl: settings.facebookPageUrl,
            availableCount,
            minPrice,
            maxPrice,
          },
        }),
      });

      clearTimeout(timeoutId);

      const data: any = await response.json().catch(() => ({}));

      if (!response.ok || !data?.success || !data?.reply) {
        const errorCode =
          data?.code === 'MISSING_API_KEY' || data?.code === 'INVALID_API_KEY'
            ? 'MISSING_API_KEY'
            : data?.code === 'RATE_LIMIT_EXCEEDED' || response.status === 429
            ? 'RATE_LIMIT_EXCEEDED'
            : 'API_ERROR';

        const errorMsg: AIChatMessage = {
          id: `err_${Date.now()}`,
          role: 'assistant',
          content:
            data?.error ||
            'দুঃখিত, এই মুহূর্তে উত্তর দিতে সমস্যা হচ্ছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন অথবা সরাসরি WhatsApp-এ অ্যাডমিনের সাথে যোগাযোগ করুন।',
          timestamp: new Date().toISOString(),
          isError: true,
          errorCode,
        };
        setMessages((prev) => [...prev, errorMsg]);
        return;
      }

      const aiMsg: AIChatMessage = {
        id: `a_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        role: 'assistant',
        content: String(data.reply).trim(),
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      const isAbort = err?.name === 'AbortError';
      const fallbackErr: AIChatMessage = {
        id: `err_${Date.now()}`,
        role: 'assistant',
        content: isAbort
          ? 'সার্ভার থেকে উত্তর আসতে বেশি সময় লাগছে। অনুগ্রহ করে আবার চেষ্টা করুন অথবা WhatsApp-এ অ্যাডমিনের সাথে যোগাযোগ করুন।'
          : 'ইন্টারনেট বা সার্ভার সংযোগে সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।',
        timestamp: new Date().toISOString(),
        isError: true,
        errorCode: 'API_ERROR',
      };
      setMessages((prev) => [...prev, fallbackErr]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage();
  };

  return (
    <>
      {/* Floating AI Chat Button (Bottom-Right, stacked cleanly above WhatsApp Helpline) */}
      {!isOpen && (
        <aside
          aria-label="ZERO POINT FF AI Assistant"
          style={{
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className={`fixed bottom-13 right-3 sm:bottom-15 sm:right-4 z-40 transition-all duration-700 ${
            isButtonVisible
              ? 'translate-x-0 translate-y-0 opacity-100 scale-100 pointer-events-auto'
              : 'translate-x-12 translate-y-12 opacity-0 scale-90 pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="ZERO POINT FF AI Assistant খুলুন"
            title="ZERO POINT FF AI Assistant - ফ্রি ফায়ার অ্যাকাউন্ট সাহায্য"
            className="group relative flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-full bg-gradient-to-r from-[#1a0a24]/95 via-[#2c0d35]/95 to-[#ff2a85]/95 backdrop-blur-md text-white shadow-[0_4px_18px_rgba(255,42,133,0.4),inset_0_1px_1px_rgba(255,255,255,0.28)] hover:shadow-[0_0_24px_rgba(255,42,133,0.75)] hover:scale-105 active:scale-95 transition-all duration-200 border border-[#ff2a85]/60 select-none cursor-pointer touch-manipulation"
          >
            {/* Glow backdrop */}
            <span className="absolute -inset-0.5 rounded-full bg-[#ff2a85] opacity-20 blur-sm group-hover:opacity-55 transition-opacity pointer-events-none" />

            {/* ZERO POINT FF Logo Container */}
            <div className="relative z-10 flex items-center justify-center shrink-0">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full overflow-hidden bg-black border border-[#ff2a85]/70 shadow-[0_1px_6px_rgba(255,42,133,0.4)] flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <img
                  src={logoSrc}
                  alt="ZERO POINT FF AI"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/zero_point_logo.png';
                  }}
                />
              </div>
              <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 border border-white" />
              </span>
            </div>

            {/* Label Details */}
            <span className="relative z-10 whitespace-nowrap font-bold tracking-wide text-[11px] sm:text-xs leading-tight text-white drop-shadow-sm flex items-center gap-1 pr-0.5">
              <span>AI Assistant</span>
              <Sparkles className="w-3 h-3 text-amber-300 shrink-0" />
            </span>
          </button>
        </aside>
      )}

      {/* AI Chat Window */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="ZERO POINT FF AI Assistant চ্যাট উইন্ডো"
          className="fixed inset-x-2.5 bottom-2.5 h-[78dvh] max-h-[600px] sm:inset-auto sm:bottom-4 sm:right-4 sm:w-[390px] sm:h-[560px] sm:max-h-[82vh] z-50 flex flex-col rounded-2xl overflow-hidden bg-[#12081b]/95 backdrop-blur-xl border border-[#ff2a85]/50 shadow-[0_20px_60px_rgba(0,0,0,0.85),0_0_30px_rgba(255,42,133,0.22)] animate-in fade-in slide-in-from-bottom-4 duration-200"
        >
          {/* Chat Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-[#240a2f] via-[#1c0925] to-[#2e0b2b] border-b border-[#ff2a85]/35 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative shrink-0">
                <img
                  src={logoSrc}
                  alt="ZERO POINT FF"
                  className="w-9 h-9 rounded-full object-cover border border-[#ff2a85]/70 shadow-[0_0_12px_rgba(255,42,133,0.45)]"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/zero_point_logo.png';
                  }}
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#1c0925]" />
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-white truncate flex items-center gap-1.5">
                  <span className="truncate">ZERO POINT FF AI Assistant</span>
                </h3>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-300 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="truncate">অনলাইন · Free Fire আইডি সাপোর্ট</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleResetChat}
                title="নতুন চ্যাট শুরু করুন"
                aria-label="নতুন চ্যাট শুরু করুন"
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="মিনিমাইজ করুন"
                aria-label="মিনিমাইজ করুন"
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="বন্ধ করুন"
                aria-label="বন্ধ করুন"
                className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/25 text-zinc-300 hover:text-red-300 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Safety Notice Strip */}
          <div className="px-3.5 py-1.5 bg-emerald-950/35 border-b border-emerald-500/20 flex items-center justify-between gap-2 text-[10px] text-emerald-200/90 shrink-0">
            <div className="flex items-center gap-1.5 truncate">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="truncate">কখনো কারও সাথে Password বা OTP শেয়ার করবেন না</span>
            </div>
            <button
              type="button"
              onClick={() => setShowSuggestions((v) => !v)}
              className="text-pink-300 hover:text-white font-bold flex items-center gap-0.5 shrink-0 cursor-pointer"
            >
              <span>প্রশ্নসমূহ</span>
              {showSuggestions ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          </div>

          {/* Collapsible Suggested Questions Bar */}
          {showSuggestions && (
            <div className="px-3 py-2.5 bg-black/45 border-b border-white/10 shrink-0">
              <p className="text-[10px] font-bold text-[#d8b4d8] mb-1.5">
                দ্রুত জিজ্ঞাসা করুন:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_AI_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={isSending}
                    onClick={() => handleSendMessage(q)}
                    className="text-left text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/[0.07] hover:bg-[#ff2a85]/25 border border-white/15 hover:border-[#ff2a85]/60 text-pink-100 hover:text-white transition-colors cursor-pointer disabled:opacity-50 active:scale-95"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat Messages History */}
          <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3 bg-gradient-to-b from-[#0f0717]/80 to-[#14091d]/90">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start items-end gap-2'}`}
                >
                  {!isUser && (
                    <img
                      src={logoSrc}
                      alt="AI"
                      className="w-6 h-6 rounded-full object-cover border border-[#ff2a85]/50 shrink-0 mb-1"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/zero_point_logo.png';
                      }}
                    />
                  )}

                  <div
                    className={`max-w-[84%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] shadow-md ${
                      isUser
                        ? 'bg-gradient-to-r from-[#ff2a85] to-[#e01972] text-white rounded-br-sm'
                        : msg.isError
                        ? 'bg-amber-950/75 border border-amber-500/45 text-amber-100 rounded-bl-sm'
                        : 'bg-white/[0.08] border border-white/12 text-zinc-100 rounded-bl-sm'
                    }`}
                  >
                    {msg.isError && (
                      <div className="flex items-center gap-1.5 font-bold text-amber-300 mb-1 text-[11px]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {msg.errorCode === 'MISSING_API_KEY'
                            ? 'সার্ভার সেটআপ প্রয়োজন'
                            : msg.errorCode === 'RATE_LIMIT_EXCEEDED'
                            ? 'সাময়িকভাবে ব্যস্ত'
                            : 'সংযোগ ত্রুটি'}
                        </span>
                      </div>
                    )}

                    {renderMessageContent(msg.content)}

                    {/* Helpful Vercel/Server Environment Setup Instructions if GEMINI_API_KEY is missing */}
                    {msg.isError && msg.errorCode === 'MISSING_API_KEY' && (
                      <div className="mt-2.5 p-2.5 rounded-xl bg-black/50 border border-amber-500/30 text-[11px] text-zinc-200 space-y-1">
                        <p className="font-bold text-amber-300">সেটআপ নির্দেশনা (ফ্রি):</p>
                        <p>১. Google AI Studio থেকে ফ্রি Gemini API Key তৈরি করুন।</p>
                        <p>২. সার্ভার / Vercel-এর Environment Variables-এ <code className="px-1 py-0.5 rounded bg-white/10 text-pink-300 font-mono">GEMINI_API_KEY</code> যুক্ত করে পুনরায় ডিপ্লয় করুন।</p>
                      </div>
                    )}

                    {/* Direct WhatsApp fallback inside error notices */}
                    {msg.isError && (
                      <a
                        href={adminWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>সরাসরি WhatsApp-এ অ্যাডমিনের সাথে কথা বলুন</span>
                      </a>
                    )}

                    <div
                      className={`text-[9px] mt-1.5 ${
                        isUser ? 'text-pink-100/80 text-right' : 'text-zinc-400'
                      }`}
                    >
                      {formatMessageTime(msg.timestamp)}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isSending && (
              <div className="flex justify-start items-end gap-2">
                <img
                  src={logoSrc}
                  alt="AI"
                  className="w-6 h-6 rounded-full object-cover border border-[#ff2a85]/50 shrink-0 mb-1"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/zero_point_logo.png';
                  }}
                />
                <div className="bg-white/[0.08] border border-white/12 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs text-pink-200 flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 text-[#ff2a85] animate-spin" />
                  <span>উত্তর প্রস্তুত করা হচ্ছে...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input Box & Direct WhatsApp Shortcut */}
          <div className="p-3 bg-[#100619] border-t border-white/10 shrink-0 space-y-2">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isSending}
                maxLength={1000}
                placeholder="Free Fire আইডি কেনাবেচা নিয়ে প্রশ্ন লিখুন..."
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 focus:border-[#ff2a85] text-white placeholder-zinc-400 text-xs sm:text-sm focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isSending || !inputText.trim()}
                aria-label="বার্তা পাঠান"
                className="p-2.5 rounded-xl bg-gradient-to-r from-[#ff2a85] to-[#ff1a53] hover:from-[#e01972] hover:to-[#e60f44] text-white shadow-[0_4px_14px_rgba(255,42,133,0.45)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0 transition-transform active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center justify-between text-[10px] text-zinc-400 px-0.5">
              <span>শুধুমাত্র Free Fire অ্যাকাউন্ট কেনাবেচার সহায়তা</span>
              <a
                href={adminWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1"
              >
                <MessageCircle className="w-3 h-3" />
                <span>অ্যাডমিন WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      )}
    </>
  );
};
