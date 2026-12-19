import React from 'react';
import { HelpCircle, Sliders, Info } from 'lucide-react';

const PROMPT_CATEGORIES = [
  {
    title: 'Earned Leave (EL)',
    items: [
      'How many earned leaves are permitted per financial year at Affine?',
      'Can a new joiner take earned leaves in advance during the first 6 months?',
    ],
  },
  {
    title: 'Sick Leave (SL)',
    items: [
      'When is a doctor\'s certificate mandatory for taking sick leave?',
      'What happens if an employee takes more than 2 sick leaves at a time?',
    ],
  },
  {
    title: 'Carry Forward & Encashment',
    items: [
      'What is the maximum earned leave carry forward limit to the next year?',
      'Can unused sick leaves be carried forward or encashed?',
    ],
  },
  {
    title: 'Special Rules',
    items: [
      'Is the sandwich rule applicable for leaves falling around weekends at Affine?',
      'What happens to accrued EL and SL balance during transfer to US or Singapore?',
    ],
  },
  {
    title: 'Policy Scope Check',
    items: [
      'What is the notice period duration for resignation at Affine?',
    ],
  },
];

export default function Sidebar({ onSelectPrompt, healthData }) {
  return (
    <aside className="sidebar">
      <div>
        <div className="section-label">Optimal RAG Config</div>
        <div className="card-panel" style={{ padding: '0.85rem', fontSize: '0.8rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ color: '#A1A1AA' }}>Chunk Size:</span>
            <strong style={{ color: '#FAFAFA' }}>{healthData?.optimal_chunk_size || 200} tokens</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ color: '#A1A1AA' }}>Chunk Overlap:</span>
            <strong style={{ color: '#22C55E' }}>{healthData?.optimal_chunk_overlap || 50} tokens</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#A1A1AA' }}>Top-K Chunks:</span>
            <strong style={{ color: '#FAFAFA' }}>6 chunks</strong>
          </div>
        </div>
      </div>

      <div>
        <div className="section-label">Example Test Prompts</div>
        {PROMPT_CATEGORIES.map((cat, cIdx) => (
          <div key={cIdx} style={{ marginBottom: '0.85rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#A1A1AA', marginBottom: '0.3rem' }}>
              {cat.title}
            </div>
            {cat.items.map((prompt, pIdx) => (
              <button
                key={pIdx}
                className="prompt-btn"
                onClick={() => onSelectPrompt(prompt)}
              >
                <HelpCircle size={13} style={{ marginTop: '2px', flexShrink: 0, color: '#71717A' }} />
                <span>{prompt}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </aside>
  );
}
