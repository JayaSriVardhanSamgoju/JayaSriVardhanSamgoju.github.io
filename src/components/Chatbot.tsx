import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, X, MessageSquare, Copy, RotateCcw, Check } from 'lucide-react';
import { useMotion } from '../hooks/useMotion';

interface ChatMessage {
  id: number | string;
  text: string;
  sender: 'user' | 'bot';
  time: string;
  streaming?: boolean;
  sources?: string[];
  prompt?: string;
}

const NAV_ALLOWLIST = new Set([
  'hero',
  'about',
  'projects',
  'education',
  'skills',
  'certifications',
  'contact',
  'resume',
]);

const HISTORY_STORAGE_KEY = 'oc-ask-sri-history-v1';

const RobotSVG: React.FC = () => (
  <svg id="ask-sri-robot" className="robot--idle" viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg">
    <g id="robot-antenna" style={{ transformOrigin: '60px 30px' }}>
      <line x1="60" y1="30" x2="60" y2="15" stroke="currentColor" strokeWidth="2" />
      <circle id="antenna-tip" cx="60" cy="12" r="4" fill="var(--accent)" />
    </g>
    <g id="robot-head" style={{ transformOrigin: '60px 52px' }}>
      <rect x="30" y="28" width="60" height="48" rx="12" fill="var(--robot-body-color)" stroke="var(--line-strong)" strokeWidth="1.5" />
      <g id="robot-eyes">
        <rect id="eye-left" x="40" y="40" width="14" height="14" rx="3" fill="var(--accent)" />
        <rect id="eye-right" x="66" y="40" width="14" height="14" rx="3" fill="var(--accent)" />
        <circle cx="46" cy="44" r="2" fill="var(--accent-contrast)" opacity="0.65" />
        <circle cx="72" cy="44" r="2" fill="var(--accent-contrast)" opacity="0.65" />
      </g>
      <g id="robot-mouth" style={{ transformOrigin: '60px 64px' }}>
        <rect x="46" y="60" width="28" height="7" rx="3.5" fill="var(--accent)" opacity="0.85" />
      </g>
      <circle id="cheek-left" cx="37" cy="58" r="5" fill="var(--accent)" opacity="0" />
      <circle id="cheek-right" cx="83" cy="58" r="5" fill="var(--accent)" opacity="0" />
    </g>
    <g id="robot-body" style={{ transformOrigin: '60px 100px' }}>
      <rect x="28" y="80" width="64" height="52" rx="10" fill="var(--robot-body-color)" stroke="var(--line-strong)" strokeWidth="1.5" />
      <circle cx="60" cy="106" r="6" fill="var(--accent)" opacity="0.7" />
      <rect x="42" y="90" width="36" height="8" rx="3" fill="var(--line-strong)" opacity="0.5" />
    </g>
    <g id="robot-arm-left" style={{ transformOrigin: '28px 85px' }}>
      <rect x="12" y="82" width="16" height="40" rx="8" fill="var(--robot-body-color)" stroke="var(--line-strong)" strokeWidth="1.5" />
      <circle cx="20" cy="124" r="7" fill="var(--robot-body-color)" stroke="var(--line-strong)" strokeWidth="1.5" />
    </g>
    <g id="robot-arm-right" style={{ transformOrigin: '92px 85px' }}>
      <rect x="92" y="82" width="16" height="40" rx="8" fill="var(--robot-body-color)" stroke="var(--line-strong)" strokeWidth="1.5" />
      <circle cx="100" cy="124" r="7" fill="var(--robot-body-color)" stroke="var(--line-strong)" strokeWidth="1.5" />
    </g>
    <g id="thinking-dots" opacity="0">
      <circle className="dot" cx="50" cy="20" r="3" fill="var(--accent)" />
      <circle className="dot" cx="60" cy="14" r="3" fill="var(--accent)" />
      <circle className="dot" cx="70" cy="20" r="3" fill="var(--accent)" />
    </g>
    <g id="sparkles" opacity="0">
      <text x="18" y="32" fontSize="12" fill="var(--accent)">✦</text>
      <text x="90" y="28" fontSize="10" fill="var(--accent)">✦</text>
    </g>
    <text id="confused-mark" x="92" y="24" fontSize="18" fontWeight="bold" fill="var(--accent)" opacity="0" textAnchor="middle">?</text>
  </svg>
);

const ROBOT_STATES = ['idle', 'waving', 'thinking', 'talking', 'excited', 'confused'];

function setRobotState(state: string) {
  const robot = document.getElementById('ask-sri-robot');
  if (!robot) return;
  ROBOT_STATES.forEach((s) => robot.classList.remove(`robot--${s}`));
  robot.classList.add(`robot--${state}`);
}

function parseNavCommand(text: string): { cleanText: string; navTarget: string | null } {
  const match = text.match(/\[NAV:(\w+)\]\s*$/);
  if (match && NAV_ALLOWLIST.has(match[1].toLowerCase())) {
    return {
      cleanText: text.replace(/\[NAV:(\w+)\]\s*$/, '').trim(),
      navTarget: match[1].toLowerCase(),
    };
  }
  return { cleanText: text.replace(/\[NAV:\w+\]\s*$/, '').trim(), navTarget: null };
}

function formatResponse(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>')
    .replace(/•\s/g, '&bull; ');
}

function getSectionPrompts(section: string): string[] {
  switch (section) {
    case 'projects':
      return ['Explain IncidentLens v1.7', 'How does SynoptiQ retrieve docs?', 'Compare your ML projects'];
    case 'skills':
      return ['Strongest backend skills?', 'What retrieval tools do you use?'];
    case 'education':
      return ['Tell me about RGUKT Ongole', 'Relevant coursework?'];
    case 'certifications':
      return ['Tell me about NPTEL Deep Learning', 'See resume'];
    default:
      return ['Best project?', 'Top skills?', 'Education?', 'See resume'];
  }
}

const API_URL =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:3000/api/chat'
    : import.meta.env.VITE_ASK_SRI_API_URL || 'https://backend-one-beige-76.vercel.app/api/chat';

const WELCOME_MSG: ChatMessage = {
  id: 'welcome',
  text: "Hey! I'm Ask Sri — your guide to Sri's portfolio.\nAsk about IncidentLens, SynoptiQ, skills, education, or resume.",
  sender: 'bot',
  time: 'Now',
};

interface ChatbotProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  openSignal?: { seq: number; prefill?: string } | null;
}

const Chatbot: React.FC<ChatbotProps> = ({ onNavigate, activeSection, openSignal }) => {
  const { reduced } = useMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = sessionStorage.getItem(HISTORY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [WELCOME_MSG];
  });
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [copiedId, setCopiedId] = useState<number | string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const inactivityRef = useRef<number | null>(null);
  const popupTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(messages.slice(-20)));
    } catch {
      // ignore
    }
  }, [messages]);

  useEffect(() => {
    if (!openSignal) return;
    const t = window.setTimeout(() => {
      setIsOpen(true);
      setShowPopup(false);
      if (openSignal.prefill) {
        setInputValue(openSignal.prefill);
      }
    }, 0);
    return () => window.clearTimeout(t);
  }, [openSignal]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'end' });
  }, [messages, isStreaming, reduced]);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const t = window.setTimeout(() => inputRef.current?.focus(), 180);
      const onEsc = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setIsOpen(false);
      };
      window.addEventListener('keydown', onEsc);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener('keydown', onEsc);
      };
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      fabRef.current?.focus();
    }
  }, [isOpen]);

  // One-time tip bubble when scrolling into About
  useEffect(() => {
    const about = document.getElementById('about');
    if (!about) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !sessionStorage.getItem('askSriPopupShown')) {
          window.setTimeout(() => {
            setShowPopup(true);
            sessionStorage.setItem('askSriPopupShown', 'true');
            popupTimerRef.current = window.setTimeout(() => setShowPopup(false), 6000);
          }, 700);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(about);
    return () => {
      obs.disconnect();
      if (popupTimerRef.current) window.clearTimeout(popupTimerRef.current);
    };
  }, []);

  const startInactivity = useCallback(() => {
    if (inactivityRef.current) window.clearTimeout(inactivityRef.current);
    if (reduced) return;
    inactivityRef.current = window.setTimeout(() => {
      const robot = document.getElementById('ask-sri-robot');
      if (robot?.classList.contains('robot--idle')) {
        setRobotState('waving');
        window.setTimeout(() => setRobotState('idle'), 3000);
      }
    }, 8000);
  }, [reduced]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim().slice(0, 500);
      if (!trimmed || isStreaming) return;

      const userMsg: ChatMessage = { id: Date.now(), text: trimmed, sender: 'user', time: 'Now' };
      const botId = Date.now() + 1;
      const historyPayload = messages
        .filter((m) => m.id !== 'welcome')
        .slice(-10)
        .map((m) => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.text }));

      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: botId, text: '', sender: 'bot', time: 'Now', streaming: true, prompt: trimmed },
      ]);
      setInputValue('');
      setIsStreaming(true);
      setRobotState('thinking');

      let fullText = '';
      let sources: string[] = [];

      try {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            conversationHistory: [...historyPayload, { role: 'user', content: trimmed }].slice(-10),
          }),
        });

        if (res.status === 429) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === botId
                ? {
                    ...m,
                    text: 'Too many requests in a short window. Please wait a minute and try again.',
                    streaming: false,
                  }
                : m
            )
          );
          setRobotState('confused');
          window.setTimeout(() => setRobotState('idle'), 2000);
          return;
        }

        if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        setRobotState('talking');

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split('\n\n');
          buffer = events.pop() || '';

          for (const rawEvent of events) {
            const lines = rawEvent.split('\n');
            const eventLine = lines.find((l) => l.startsWith('event: '));
            const dataLine = lines.find((l) => l.startsWith('data: '));
            if (!dataLine) continue;

            const eventName = eventLine ? eventLine.slice(7).trim() : 'message';
            try {
              const payload = JSON.parse(dataLine.slice(6));
              if (eventName === 'sources' && Array.isArray(payload.sources)) {
                sources = payload.sources.filter((s: unknown): s is string => typeof s === 'string');
                continue;
              }
              if (payload.done) continue;
              if (payload.error) throw new Error('Stream error');
              if (typeof payload.text === 'string') {
                fullText += payload.text;
                setMessages((prev) =>
                  prev.map((m) => (m.id === botId ? { ...m, text: fullText } : m))
                );
              }
            } catch {
              // ignore malformed SSE chunk
            }
          }
        }

        const { cleanText, navTarget } = parseNavCommand(fullText);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botId ? { ...m, text: cleanText, sources, streaming: false } : m
          )
        );
        setRobotState(cleanText.toLowerCase().includes('incidentlens') || cleanText.toLowerCase().includes('synoptiq') ? 'excited' : 'idle');
        window.setTimeout(() => setRobotState('idle'), 1500);

        if (navTarget) {
          window.setTimeout(() => {
            if (navTarget === 'resume') {
              window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
            } else {
              onNavigate(navTarget);
            }
          }, 500);
        }
      } catch {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botId
              ? {
                  ...m,
                  text: "I couldn't reach the assistant right now. Please try again in a moment.",
                  streaming: false,
                }
              : m
          )
        );
        setRobotState('confused');
        window.setTimeout(() => setRobotState('idle'), 2000);
      } finally {
        setIsStreaming(false);
        startInactivity();
      }
    },
    [isStreaming, messages, onNavigate, startInactivity]
  );

  const handleCopyAnswer = (id: number | string, text: string) => {
    void navigator.clipboard?.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const suggested = getSectionPrompts(activeSection);

  return (
    <>
      <AnimatePresence>
        {showPopup && !isOpen && (
          <motion.div
            className="ask-sri-popup"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.28 }}
            onClick={() => {
              setShowPopup(false);
              setIsOpen(true);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setShowPopup(false);
                setIsOpen(true);
              }
            }}
          >
            <div className="popup-title">Ask Sri</div>
            <div className="popup-body">Questions about IncidentLens, SynoptiQ, or skills?</div>
            <button
              type="button"
              className="popup-close"
              onClick={(e) => {
                e.stopPropagation();
                setShowPopup(false);
              }}
              aria-label="Dismiss assistant tip"
            >
              <X size={13} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={fabRef}
        type="button"
        className="ask-sri-fab"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setShowPopup(false);
        }}
        whileHover={reduced ? undefined : { scale: 1.05 }}
        whileTap={reduced ? undefined : { scale: 0.95 }}
        aria-label={isOpen ? 'Close Ask Sri assistant' : 'Open Ask Sri chat assistant'}
        aria-expanded={isOpen}
        aria-controls="ask-sri-dialog"
      >
        {isOpen ? <X size={20} aria-hidden="true" /> : <MessageSquare size={20} aria-hidden="true" />}
        {showPopup && !isOpen && <span className="fab-notification-dot" aria-hidden="true" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ask-sri-dialog"
            className="ask-sri-panel"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: reduced ? 0.12 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Ask Sri — Portfolio Assistant"
          >
            <div className="robot-zone" aria-hidden="true">
              <RobotSVG />
            </div>

            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-name">Ask Sri</span>
                <span className="panel-title-status">
                  <span className="status-dot" aria-hidden="true" />
                  <span>Keyword RAG · BM25</span>
                </span>
              </div>
              <button
                type="button"
                className="panel-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>

            <div className="messages-area" id="ask-sri-messages" role="log" aria-live="polite" data-lenis-prevent>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`message ${msg.sender === 'user' ? 'message--user' : 'message--sri'} ${
                    msg.streaming ? 'message--streaming' : ''
                  }`}
                >
                  <div
                    className="message-bubble"
                    dangerouslySetInnerHTML={{ __html: formatResponse(msg.text || '') }}
                  />
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="message-sources" aria-label="Retrieved knowledge sources">
                      {msg.sources.map((src) => (
                        <span key={src} className="source-chip">
                          {src}
                        </span>
                      ))}
                    </div>
                  )}
                  {msg.sender === 'bot' && msg.id !== 'welcome' && !msg.streaming && (
                    <div className="message-actions">
                      <button
                        type="button"
                        className="msg-action-btn"
                        onClick={() => handleCopyAnswer(msg.id, msg.text)}
                        aria-label="Copy answer"
                      >
                        {copiedId === msg.id ? <Check size={12} /> : <Copy size={12} />}
                        <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                      </button>
                      {msg.prompt && (
                        <button
                          type="button"
                          className="msg-action-btn"
                          onClick={() => void sendMessage(msg.prompt!)}
                          aria-label="Regenerate answer"
                        >
                          <RotateCcw size={12} />
                          <span>Retry</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}

              <div className="suggestion-chips">
                {suggested.map((q) => (
                  <button key={q} type="button" className="chip" onClick={() => void sendMessage(q)}>
                    {q}
                  </button>
                ))}
              </div>
              <div ref={messagesEndRef} />
            </div>

            <div className="input-bar">
              <input
                ref={inputRef}
                type="text"
                className="ask-sri-input"
                placeholder="Ask me anything..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void sendMessage(inputValue);
                  }
                }}
                maxLength={500}
                disabled={isStreaming}
                aria-label="Type your message to Ask Sri"
              />
              <button
                type="button"
                className="send-button"
                onClick={() => void sendMessage(inputValue)}
                disabled={!inputValue.trim() || isStreaming}
                aria-label="Send message"
              >
                <Send size={15} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
