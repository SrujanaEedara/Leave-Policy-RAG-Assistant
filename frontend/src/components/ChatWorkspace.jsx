import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, BookOpen, ChevronDown, ChevronUp, Loader2, Clock } from 'lucide-react';

function FormattedMessage({ content }) {
  if (!content) return null;

  const lines = content.split('\n');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', color: 'inherit' }}>
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} style={{ height: '0.2rem' }} />;

        if (trimmed.startsWith('#')) {
          const headerText = trimmed.replace(/^#+\s*/, '');
          return (
            <div key={idx} style={{ fontSize: '0.92rem', fontWeight: 700, color: '#1E293B', marginTop: '0.45rem', marginBottom: '0.15rem' }}>
              {renderBoldText(headerText)}
            </div>
          );
        }

        if (/^[-*•]\s+/.test(trimmed)) {
          const bulletText = trimmed.replace(/^[-*•]\s+/, '');
          return (
            <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', paddingLeft: '0.4rem' }}>
              <span style={{ color: '#3B5998', fontWeight: 800, fontSize: '0.85rem', lineHeight: '1.4' }}>•</span>
              <div style={{ flex: 1 }}>{renderBoldText(bulletText)}</div>
            </div>
          );
        }

        return (
          <div key={idx}>
            {renderBoldText(trimmed)}
          </div>
        );
      })}
    </div>
  );
}

function renderBoldText(str) {
  if (!str) return '';
  const parts = str.split(/(\*\*.*?\*\*|\*.*?\*)/g);
  return parts.map((part, i) => {
    if ((part.startsWith('**') && part.endsWith('**')) || (part.startsWith('*') && part.endsWith('*'))) {
      const clean = part.replace(/^\*+|\*+$/g, '');
      return <strong key={i} style={{ fontWeight: 700, color: '#0F172A' }}>{clean}</strong>;
    }
    return part;
  });
}

export default function ChatWorkspace({ messages, onSendMessage, loading }) {
  const [input, setInput] = useState('');
  const [expandedSources, setExpandedSources] = useState({});
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const toggleSource = (index) => {
    setExpandedSources((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="chat-wrapper">
      <div className="chat-feed">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message-row ${msg.role}`}>
            <div className={`msg-avatar ${msg.role}`}>
              {msg.role === 'bot' ? <Bot size={18} /> : <User size={18} />}
            </div>

            <div style={{ flex: 1 }}>
              <div className="msg-box">
                <FormattedMessage content={msg.content} />
              </div>

              {msg.role === 'bot' && msg.contexts && msg.contexts.length > 0 && (
                <div style={{ marginTop: '0.35rem' }}>
                  <button
                    onClick={() => toggleSource(idx)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#A1A1AA',
                      fontSize: '0.76rem',
                      fontWeight: 500,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      padding: '0.2rem 0',
                    }}
                  >
                    <BookOpen size={12} />
                    {expandedSources[idx] ? 'Hide Source Context' : `View ${msg.contexts.length} Source Chunks`}
                    {expandedSources[idx] ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                  </button>

                  {expandedSources[idx] && (
                    <div className="context-box">
                      <div style={{ fontWeight: 600, marginBottom: '0.35rem', color: '#FAFAFA' }}>
                        Retrieved Context Chunks (Top-{msg.contexts.length}):
                      </div>
                      {msg.contexts.map((ctx, cIdx) => (
                        <div key={cIdx} style={{ marginBottom: '0.4rem', background: 'rgba(255,255,255,0.03)', padding: '0.45rem', borderRadius: '6px' }}>
                          <span style={{ fontWeight: 600, color: '#A1A1AA' }}>[Chunk {cIdx + 1}]</span> {ctx}
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.latency && (
                    <div style={{ fontSize: '0.72rem', color: '#71717A', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock size={11} color="#A1A1AA" /> Latency: <strong>{msg.latency}s</strong>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="message-row bot">
            <div className="msg-avatar bot">
              <Bot size={18} />
            </div>
            <div className="msg-box" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#A1A1AA' }}>
              <Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} /> Processing query against policy document...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="chat-input-wrapper">
        <input
          type="text"
          className="chat-field"
          placeholder="Ask any question about Affine Offshore Leave Policy..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button type="submit" className="submit-btn" disabled={loading || !input.trim()}>
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
