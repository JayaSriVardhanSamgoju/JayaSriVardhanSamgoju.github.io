import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Send, X, MessageSquare } from 'lucide-react';

/* ═══════════════════════════════════════════
   ROBOT SVG — Token-driven, 6 CSS states
   ═══════════════════════════════════════════ */
const RobotSVG = () => (
  <svg id="ask-sri-robot" className="robot--idle" viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg">
    <g id="robot-antenna" style={{ transformOrigin: '60px 30px' }}>
      <line x1="60" y1="30" x2="60" y2="15" stroke="currentColor" strokeWidth="2" />
      <circle id="antenna-tip" cx="60" cy="12" r="4" fill="var(--accent, #FF7F50)" />
    </g>
    <g id="robot-head" style={{ transformOrigin: '60px 52px' }}>
      <rect x="30" y="28" width="60" height="48" rx="12" fill="var(--robot-body-color, #15251D)" stroke="var(--line, #233529)" strokeWidth="1.5" />
      <g id="robot-eyes">
        <rect id="eye-left" x="40" y="40" width="14" height="14" rx="3" fill="var(--accent, #FF7F50)" />
        <rect id="eye-right" x="66" y="40" width="14" height="14" rx="3" fill="var(--accent, #FF7F50)" />
        <circle cx="46" cy="44" r="2" fill="#F3EADB" opacity="0.8" />
        <circle cx="72" cy="44" r="2" fill="#F3EADB" opacity="0.8" />
      </g>
      <g id="robot-mouth" style={{ transformOrigin: '60px 64px' }}>
        <rect x="46" y="60" width="28" height="7" rx="3.5" fill="var(--accent, #FF7F50)" opacity="0.85" />
      </g>
      <circle id="cheek-left" cx="37" cy="58" r="5" fill="#FF7F50" opacity="0" />
      <circle id="cheek-right" cx="83" cy="58" r="5" fill="#FF7F50" opacity="0" />
    </g>
    <g id="robot-body" style={{ transformOrigin: '60px 100px' }}>
      <rect x="28" y="80" width="64" height="52" rx="10" fill="var(--robot-body-color, #15251D)" stroke="var(--line, #233529)" strokeWidth="1.5" />
      <circle cx="60" cy="106" r="6" fill="var(--accent, #FF7F50)" opacity="0.7" />
      <rect x="42" y="90" width="36" height="8" rx="3" fill="var(--sage, #7E9A84)" opacity="0.35" />
    </g>
    <g id="robot-arm-left" style={{ transformOrigin: '28px 85px' }}>
      <rect x="12" y="82" width="16" height="40" rx="8" fill="var(--robot-body-color, #15251D)" stroke="var(--line, #233529)" strokeWidth="1.5" />
      <circle cx="20" cy="124" r="7" fill="var(--robot-body-color, #15251D)" stroke="var(--line, #233529)" strokeWidth="1.5" />
    </g>
    <g id="robot-arm-right" style={{ transformOrigin: '92px 85px' }}>
      <rect x="92" y="82" width="16" height="40" rx="8" fill="var(--robot-body-color, #15251D)" stroke="var(--line, #233529)" strokeWidth="1.5" />
      <circle cx="100" cy="124" r="7" fill="var(--robot-body-color, #15251D)" stroke="var(--line, #233529)" strokeWidth="1.5" />
    </g>
    <g id="thinking-dots" opacity="0">
      <circle className="dot" cx="50" cy="20" r="3" fill="var(--accent, #FF7F50)" />
      <circle className="dot" cx="60" cy="14" r="3" fill="var(--accent, #FF7F50)" />
      <circle className="dot" cx="70" cy="20" r="3" fill="var(--accent, #FF7F50)" />
    </g>
    <g id="sparkles" opacity="0">
      <text x="18" y="32" fontSize="12" fill="var(--accent, #FF7F50)">✦</text>
      <text x="90" y="28" fontSize="10" fill="var(--accent, #FF7F50)">✦</text>
      <text x="10" y="55" fontSize="8" fill="var(--accent, #FF7F50)">·</text>
    </g>
    <text id="confused-mark" x="92" y="24" fontSize="18" fontWeight="bold" fill="var(--accent, #FF7F50)" opacity="0" textAnchor="middle">?</text>
  </svg>
);

const robotStates = ['idle', 'waving', 'thinking', 'talking', 'excited', 'confused'];

function setRobotState(state) {
  const robot = document.getElementById('ask-sri-robot');
  if (!robot) return;
  robotStates.forEach((s) => robot.classList.remove(`robot--${s}`));
  robot.classList.add(`robot--${state}`);
}

const NAV_PATTERN = /\[NAV:(\w+)\]\s*$/;

function parseNavCommand(text) {
  const match = text.match(NAV_PATTERN);
  if (match) {
    return {
      cleanText: text.replace(NAV_PATTERN, '').trim(),
      navTarget: match[1],
    };
  }
  return { cleanText: text, navTarget: null };
}

const EXCITED_KEYWORDS = ['project', 'synoptiq', 'visionix', 'industrial', 'cloudpulse', 'built', 'achievement', 'skill', 'best', 'impressive', 'amazing'];
const CONFUSED_KEYWORDS = ["don't have", 'not sure', 'outside', "can't answer", 'hmm'];

function detectMood(text) {
  const lower = text.toLowerCase();
  if (CONFUSED_KEYWORDS.some((kw) => lower.includes(kw))) return 'confused';
  if (EXCITED_KEYWORDS.some((kw) => lower.includes(kw))) return 'excited';
  return null;
}

function formatResponse(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>')
    .replace(/•\s/g, '&bull; ');
}

const API_URL =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:3000/api/chat'
    : import.meta.env.VITE_ASK_SRI_API_URL || 'https://backend-one-beige-76.vercel.app/api/chat';

const Chatbot = ({ onNavigate, phase }) => {
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      text: "Hey! I'm Ask Sri — your guide to Sri's portfolio.\nAsk about his skills, projects, education, or resume.",
      sender: 'bot',
      time: 'Just now',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [conversationHistory, setConversationHistory] = useState([]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const fabRef = useRef(null);
  const inactivityTimerRef = useRef(null);
  const popupTimerRef = useRef(null);
  const wasOpenRef = useRef(false);

  const suggestedQuestions = [
    'Best project?',
    'Top skills?',
    'Education?',
    'See resume',
  ];

  // Auto-scroll smoothly inside the panel without hijacking Lenis
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'end' });
  }, [messages, isStreaming, prefersReduced]);

  // Focus input on open; Escape closes and returns focus to launcher FAB
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const timer = window.setTimeout(() => inputRef.current?.focus(), 220);
      const handleEsc = (e) => {
        if (e.key === 'Escape') {
          setIsOpen(false);
        }
      };
      window.addEventListener('keydown', handleEsc);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener('keydown', handleEsc);
      };
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      fabRef.current?.focus();
    }
  }, [isOpen]);

  const startInactivityWatch = useCallback(() => {
    clearTimeout(inactivityTimerRef.current);
    if (prefersReduced) return;
    inactivityTimerRef.current = setTimeout(() => {
      const robot = document.getElementById('ask-sri-robot');
      if (robot && robot.classList.contains('robot--idle')) {
        setRobotState('waving');
        setTimeout(() => setRobotState('idle'), 3500);
      }
    }, 8000);
  }, [prefersReduced]);

  useEffect(() => {
    if (isOpen && !isStreaming) {
      setRobotState('idle');
      startInactivityWatch();
    }
    return () => clearTimeout(inactivityTimerRef.current);
  }, [isOpen, isStreaming, startInactivityWatch]);

  // About section popup trigger
  useEffect(() => {
    if (phase !== 'SCROLLABLE') return;

    const aboutSection = document.getElementById('about');
    if (!aboutSection) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !sessionStorage.getItem('askSriPopupShown')) {
            setTimeout(() => {
              setShowPopup(true);
              sessionStorage.setItem('askSriPopupShown', 'true');
              popupTimerRef.current = setTimeout(() => setShowPopup(false), 6000);
            }, 800);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(aboutSection);
    return () => {
      observer.disconnect();
      clearTimeout(popupTimerRef.current);
    };
  }, [phase]);

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim() || isStreaming) return;

      const trimmed = text.trim();
      const userMsg = { id: Date.now(), text: trimmed, sender: 'user', time: 'Now' };
      setMessages((prev) => [...prev, userMsg]);
      setInputValue('');
      setIsStreaming(true);
      setShowSuggestions(false);

      const newHistory = [...conversationHistory, { role: 'user', content: trimmed }];
      setConversationHistory(newHistory);

      setRobotState('thinking');

      const botMsgId = Date.now() + 1;
      setMessages((prev) => [
        ...prev,
        { id: botMsgId, text: '', sender: 'bot', time: 'Now', streaming: true },
      ]);

      let fullResponse = '';

      try {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            conversationHistory: newHistory.slice(-10),
          }),
        });

        if (!response.ok) {
          throw new Error(`API returned ${response.status}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        setRobotState('talking');

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            try {
              const data = JSON.parse(line.slice(6));
              if (data.done) break;
              if (data.error) throw new Error('Stream error');
              if (data.text) {
                fullResponse += data.text;
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === botMsgId ? { ...msg, text: fullResponse } : msg
                  )
                );
              }
            } catch {
              // Skip malformed chunk lines
            }
          }
        }

        const { cleanText, navTarget } = parseNavCommand(fullResponse);

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === botMsgId ? { ...msg, text: cleanText, streaming: false } : msg
          )
        );
        setConversationHistory((prev) => [...prev, { role: 'assistant', content: cleanText }]);

        const mood = detectMood(cleanText);
        if (mood === 'excited') {
          setRobotState('excited');
          setTimeout(() => setRobotState('idle'), 1500);
        } else if (mood === 'confused') {
          setRobotState('confused');
          setTimeout(() => setRobotState('idle'), 2000);
        } else {
          setRobotState('idle');
        }

        if (navTarget && onNavigate) {
          setTimeout(() => {
            if (navTarget === 'resume') {
              window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
            } else {
              onNavigate(navTarget);
            }
          }, 600);
        }
      } catch (error) {
        console.error('Ask Sri Error:', error);
        const errorText = "Oops! I couldn't reach the assistant right now. Please try again in a moment.";
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === botMsgId ? { ...msg, text: errorText, streaming: false } : msg
          )
        );
        setRobotState('confused');
        setTimeout(() => setRobotState('idle'), 2000);
      } finally {
        setIsStreaming(false);
        startInactivityWatch();
      }
    },
    [isStreaming, conversationHistory, onNavigate, startInactivityWatch]
  );

  const handleSend = useCallback(() => {
    sendMessage(inputValue);
  }, [inputValue, sendMessage]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <AnimatePresence>
        {showPopup && !isOpen && (
          <motion.div
            className="ask-sri-popup"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => {
              setShowPopup(false);
              clearTimeout(popupTimerRef.current);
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
            <div className="popup-body">Questions about Sri&apos;s projects, skills, or resume?</div>
            <button
              type="button"
              className="popup-close"
              onClick={(e) => {
                e.stopPropagation();
                setShowPopup(false);
                clearTimeout(popupTimerRef.current);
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
          clearTimeout(popupTimerRef.current);
        }}
        whileHover={prefersReduced ? undefined : { scale: 1.06 }}
        whileTap={prefersReduced ? undefined : { scale: 0.95 }}
        aria-label={isOpen ? 'Close Ask Sri assistant' : 'Open Ask Sri chat assistant'}
        aria-expanded={isOpen}
        aria-controls="ask-sri-dialog"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fab-icon-wrap"
            >
              <X size={20} aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fab-icon-wrap"
            >
              <MessageSquare size={20} aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
        {showPopup && !isOpen && <span className="fab-notification-dot visible" aria-hidden="true" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ask-sri-dialog"
            className="ask-sri-panel"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: prefersReduced ? 0.15 : 0.3, ease: [0.16, 1, 0.3, 1] }}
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
                  <span>Online</span>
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

            <div
              className="messages-area"
              id="ask-sri-messages"
              role="log"
              aria-live="polite"
              data-lenis-prevent
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`message ${msg.sender === 'user' ? 'message--user' : 'message--sri'} ${
                    msg.streaming ? 'message--streaming' : ''
                  }`}
                >
                  <div
                    className="message-bubble"
                    dangerouslySetInnerHTML={{
                      __html: formatResponse(msg.text || ''),
                    }}
                  />
                  <span className="message-time">{msg.time}</span>
                </div>
              ))}

              {isStreaming && messages[messages.length - 1]?.text === '' && (
                <div className="thinking-indicator visible" aria-label="Thinking">
                  <div className="thinking-bubble">
                    <span className="thinking-dot" />
                    <span className="thinking-dot" />
                    <span className="thinking-dot" />
                  </div>
                </div>
              )}

              {showSuggestions && messages.length <= 1 && (
                <div className="suggestion-chips">
                  {suggestedQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="chip"
                      onClick={() => sendMessage(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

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
                onKeyDown={handleKeyDown}
                autoComplete="off"
                autoCorrect="on"
                maxLength={500}
                disabled={isStreaming}
                aria-label="Type your message to Ask Sri"
              />
              <button
                type="button"
                className="send-button"
                onClick={handleSend}
                disabled={!inputValue.trim() || isStreaming}
                aria-label="Send message"
              >
                <Send size={15} aria-hidden="true" />
              </button>
            </div>

            <div className="panel-footer">
              <span>Ask Sri · Portfolio AI Assistant</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
