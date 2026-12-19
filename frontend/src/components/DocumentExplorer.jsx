import React, { useState } from 'react';
import { FileText, Search, BookOpen, Layers } from 'lucide-react';

export default function DocumentExplorer({ data }) {
  const [selectedPage, setSelectedPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  if (!data || !data.pages) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8' }}>
        Loading document pages...
      </div>
    );
  }

  const pages = data.pages;
  const currentPageContent = pages.find((p) => p.page === selectedPage)?.content || '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <FileText size={24} color="#3B82F6" />
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F8FAFC' }}>{data.file_name}</h3>
            <div style={{ fontSize: '0.78rem', color: '#64748B' }}>Total Document Pages: {data.total_pages}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {pages.map((p) => (
            <button
              key={p.page}
              onClick={() => setSelectedPage(p.page)}
              className="tab-button"
              style={{
                background: selectedPage === p.page ? '#3B82F6' : 'rgba(255,255,255,0.05)',
                color: '#fff',
                padding: '0.4rem 0.85rem',
                fontSize: '0.82rem',
              }}
            >
              Page {p.page}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#94A3B8' }}>
            Page {selectedPage} Document Text View
          </h4>

          <div style={{ position: 'relative', width: 260 }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: '#64748B' }} />
            <input
              type="text"
              placeholder="Highlight keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '0.4rem 0.75rem 0.4rem 2rem',
                borderRadius: 8,
                background: 'rgba(15,23,42,0.8)',
                border: '1px solid var(--border-color)',
                color: '#fff',
                fontSize: '0.82rem',
                outline: 'none',
              }}
            />
          </div>
        </div>

        <pre
          style={{
            fontFamily: 'monospace',
            fontSize: '0.88rem',
            lineHeight: 1.7,
            color: '#E2E8F0',
            whiteSpace: 'pre-wrap',
            background: 'rgba(11,15,25,0.8)',
            padding: '1.25rem',
            borderRadius: 12,
            border: '1px solid var(--border-color)',
            maxHeight: 500,
            overflowY: 'auto',
          }}
        >
          {currentPageContent}
        </pre>
      </div>
    </div>
  );
}
