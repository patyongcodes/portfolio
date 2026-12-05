import { useState, useRef, useEffect } from 'react';
import profilePhoto from '../../assets/images/patyong.png';
import { sendMessageToPatrick } from '../../services/chatService';
import './HeroChat.css';

const SUGGESTIONS = [
  'What is your tech stack?',
  'Are you available for work?',
  'Tell me about your AI projects',
  'What services do you offer?',
];

const formatText = (text) => {
  if (!text) return '';
  return text
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/—|--/g, ', ')
    .replace(/\s+,/g, ',')
    .trim();
};

export default function HeroChat() {
  const [messages, setMessages] = useState([
    {
      sender: 'patrick',
      text: "Hi, I'm Patrick! Ask me anything about my AI/ML systems, software projects, or availability.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const chatMessagesRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const messagesElement = chatMessagesRef.current;
    messagesElement?.scrollTo({
      top: messagesElement.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 180);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSend = async (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query || isLoading) return;

    const updatedMessages = [...messages, { sender: 'user', text: query }];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      const rawReply = await sendMessageToPatrick(query, messages);
      const cleanedReply = formatText(rawReply);
      setMessages([...updatedMessages, { sender: 'patrick', text: cleanedReply }]);
    } catch (err) {
      console.error('Chat execution error:', err);
      setMessages([
        ...updatedMessages,
        {
          sender: 'patrick',
          text: 'Something went wrong fetching a reply. Please try again in a moment.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="hero-chat-wrapper">
      {/* FLOATING CHAT PANEL */}
      <section
        className={`hero-chat-container ${isOpen ? 'open' : ''}`}
        aria-label="Chat with Patrick AI"
        aria-hidden={!isOpen}
      >
        {/* GLOWING HEADER MATCHING HERO AURA */}
        <header className="chat-header">
          <div className="chat-header-glow" aria-hidden="true" />

          <div className="chat-header-info">
            <div className="chat-avatar-wrapper">
              <img src={profilePhoto} alt="Patrick Carpio" className="chat-header-avatar-img" />
              <span className="chat-status-dot" aria-hidden="true" />
            </div>
            <div className="chat-header-text">
              <span className="chat-title">Patrick AI</span>
              <span className="chat-subtitle">Software Dev &amp; AI/ML &bull; Online</span>
            </div>
          </div>

          <button
            type="button"
            className="chat-close-btn"
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>

        {/* MESSAGES STREAM */}
        <div className="chat-messages" ref={chatMessagesRef} aria-live="polite">
          {messages.map((msg, index) => (
            <div key={index} className={`chat-message-row ${msg.sender}`}>
              {msg.sender === 'patrick' && (
                <span className="chat-avatar-badge patrick" aria-hidden="true">
                  <img src={profilePhoto} alt="" />
                </span>
              )}
              <div className="chat-bubble">{formatText(msg.text)}</div>
            </div>
          ))}

          {isLoading && (
            <div className="chat-message-row patrick">
              <span className="chat-avatar-badge patrick" aria-hidden="true">
                <img src={profilePhoto} alt="" />
              </span>
              <div className="chat-bubble loading" aria-label="Patrick is typing">
                <div className="typing-dots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* CAPSULE SUGGESTION PILLS */}
        <div className="chat-suggestions" aria-label="Suggested questions">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              className="chip-btn"
              onClick={() => handleSend(suggestion)}
              disabled={isLoading}
            >
              {suggestion}
            </button>
          ))}
        </div>

        {/* EMBEDDED PILL INPUT BAR */}
        <form
          className="chat-input-area"
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
        >
          <div className="chat-input-pill">
            <input
              ref={inputRef}
              type="text"
              placeholder="Ask about projects, AI, or hiring..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="submit"
              className="send-btn"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </button>
          </div>
        </form>
      </section>

      {/* FLOATING HERO-STYLE PILL TRIGGER */}
      <button
        type="button"
        className={`hero-chat-fab ${isOpen ? 'hidden' : ''}`}
        onClick={() => setIsOpen(true)}
        aria-label="Ask Patrick AI"
        aria-expanded={isOpen}
      >
        <span className="hero-chat-fab-label">Ask Patrick AI</span>
        <span className="hero-chat-fab-circle" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </span>
      </button>
    </div>
  );
}
