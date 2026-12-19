import React, { useState, useRef, useEffect } from 'react';
import { Send, BookOpen, ChevronDown, ChevronUp, Loader2, Sparkles, MessageSquare, BarChart2, FileText, Bot, User } from 'lucide-react';

const SUGGESTED_PROMPTS = [
  'How prior should I inform my manager if I want to take a leave?',
  'How many earned leaves are permitted per financial year?',
  'When is a doctor\'s certificate mandatory for sick leave?',
  'What is the maximum earned leave carry forward limit?',
  'Is the sandwich rule applicable for leaves at Affine?',
  'What happens to leave balances during transfer to US or Singapore?',
];

function FormattedMessage({ content }) {
  if (!content) return null;

  const lines = content.split('\n');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', color: 'inherit' }}>
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} style={{ height: '0.2rem' }} />;

        // Section Headers (### or ##)
        if (trimmed.startsWith('#')) {
          const headerText = trimmed.replace(/^#+\s*/, '');
          return (
            <div key={idx} style={{ fontSize: '0.92rem', fontWeight: 700, color: '#1E293B', marginTop: '0.45rem', marginBottom: '0.15rem' }}>
              {renderBoldText(headerText)}
            </div>
          );
        }

        // Bullet Points (- or * or •)
        if (/^[-*•]\s+/.test(trimmed)) {
          const bulletText = trimmed.replace(/^[-*•]\s+/, '');
          return (
            <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', paddingLeft: '0.4rem' }}>
              <span style={{ color: '#3B5998', fontWeight: 800, fontSize: '0.85rem', lineHeight: '1.4' }}>•</span>
              <div style={{ flex: 1 }}>{renderBoldText(bulletText)}</div>
            </div>
          );
        }

        // Sub-bullets (indented bullets like  •)
        if (/^\s+[•\-*]\s+/.test(line)) {
          const subText = line.trim().replace(/^[-*•]\s+/, '');
          return (
            <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem', paddingLeft: '1.25rem' }}>
              <span style={{ color: '#64748B', fontSize: '0.75rem', lineHeight: '1.4' }}>▫</span>
              <div style={{ flex: 1 }}>{renderBoldText(subText)}</div>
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

export default function ChatPanel({ messages, onSendMessage, loading, activeTab, setActiveTab }) {
  const [input, setInput] = useState('');
  const [expandedSources, setExpandedSources] = useState({});
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const handlePromptClick = (promptText) => {
    onSendMessage(promptText);
  };

  const toggleSource = (idx) => {
    setExpandedSources((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <div>
          <div className="chat-header-title">Affine HR Policy Assistant</div>
          <div style={{ fontSize: '0.74rem', color: '#94A3B8', marginTop: '2px' }}>
            Offshore Leave Policy FY24 RAG Engine
          </div>
        </div>

        {/* Top Header View Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <MessageSquare size={14} /> Chat Workspace
          </button>

          <button
            className={`tab-btn ${activeTab === 'optimization' ? 'active' : ''}`}
            onClick={() => setActiveTab('optimization')}
          >
            <BarChart2 size={14} /> Benchmark Matrix
          </button>

          <button
            className={`tab-btn ${activeTab === 'evaluation' ? 'active' : ''}`}
            onClick={() => setActiveTab('evaluation')}
          >
            <FileText size={14} /> RAG Metrics
          </button>
        </div>
      </div>

      <div className="chat-messages-area">
        {messages.map((msg, idx) => (
          <div key={idx} className={`msg-row ${msg.role}`}>
            <div className={`msg-avatar-icon ${msg.role}`}>
              {msg.role === 'bot' ? <Bot size={18} /> : <User size={18} />}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="msg-bubble">
                <FormattedMessage content={msg.content} />
              </div>

              {msg.role === 'bot' && msg.contexts && msg.contexts.length > 0 && (
                <div style={{ marginTop: '0.4rem' }}>
                  <button
                    onClick={() => toggleSource(idx)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#3B5998',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                    }}
                  >
                    <BookOpen size={12} />
                    {expandedSources[idx] ? 'Hide Policy Context' : `View ${msg.contexts.length} Verified Document Chunks`}
                    {expandedSources[idx] ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                  </button>

                  {expandedSources[idx] && (
                    <div
                      style={{
                        marginTop: '0.5rem',
                        padding: '0.75rem',
                        background: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        borderRadius: '10px',
                        fontSize: '0.8rem',
                        color: '#475569',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                      }}
                    >
                      <div style={{ fontWeight: 700, marginBottom: '0.35rem', color: '#1E293B' }}>
                        Source Policy Passages (ChromaDB Vector Store):
                      </div>
                      {msg.contexts.map((ctx, cIdx) => (
                        <div key={cIdx} style={{ marginBottom: '0.4rem', background: '#F8FAFC', padding: '0.4rem', borderRadius: '6px' }}>
                          <span style={{ fontWeight: 700, color: '#3B5998' }}>[Passage {cIdx + 1}]</span> {ctx}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="msg-timestamp">
                {msg.latency ? `⚡ Latency: ${msg.latency}s` : 'Just now'}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="msg-row bot">
            <div className="msg-avatar-icon bot">
              <Bot size={18} />
            </div>
            <div className="msg-bubble" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748B' }}>
              <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Searching leave policy document...
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      <div className="chat-input-bar">
        {/* Quick Suggested Prompt Chips */}
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.6rem', marginBottom: '0.4rem' }}>
          {SUGGESTED_PROMPTS.map((prompt, pIdx) => (
            <button
              key={pIdx}
              onClick={() => handlePromptClick(prompt)}
              disabled={loading}
              style={{
                fontSize: '0.76rem',
                padding: '0.35rem 0.75rem',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                background: '#F8FAFC',
                color: '#334155',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <Sparkles size={11} color="#3B5998" />
              <span>{prompt}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="input-box-card">
          <input
            type="text"
            className="input-field-custom"
            placeholder="Type your question about Affine Leave Policy..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button type="submit" className="send-round-btn" disabled={loading || !input.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
