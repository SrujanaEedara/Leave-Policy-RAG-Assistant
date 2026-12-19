import React, { useState } from 'react';
import { Search } from 'lucide-react';

const TOPICS = [
  {
    id: 1,
    title: 'Earned Leave (EL)',
    snippet: '18 days/yr, 1.5 accrued/mo',
    prompt: 'How many earned leaves are permitted per financial year at Affine?',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
    time: '10 sec',
  },
  {
    id: 2,
    title: 'Sick Leave & Doctor Certs',
    snippet: '12 days/yr, cert mandatory >2 days',
    prompt: 'When is a doctor\'s certificate mandatory for taking sick leave?',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80',
    time: '3 min',
  },
  {
    id: 3,
    title: 'Carry Forward & Encashment',
    snippet: 'Max 10 EL carry forward cap',
    prompt: 'What is the maximum earned leave carry forward limit to the next year?',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    time: '10 min',
  },
  {
    id: 4,
    title: 'Sandwich Rule Policy',
    snippet: 'Not applicable at Affine',
    prompt: 'Is the sandwich rule applicable for leaves falling around weekends at Affine?',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    time: '1 hour',
  },
  {
    id: 5,
    title: 'Employee Transfer Payout',
    snippet: 'EL paid in F&F, SL lapses',
    prompt: 'What happens to accrued EL and SL balance during transfer to US or Singapore?',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    time: '2 days',
  },
  {
    id: 6,
    title: 'New Joiners Advance Leave',
    snippet: 'No advance EL in first 6 months',
    prompt: 'Can a new joiner take earned leaves in advance during the first 6 months?',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    time: '1 week',
  },
];

export default function TopicList({ onSelectTopic, selectedTopicId }) {
  const [search, setSearch] = useState('');

  const filtered = TOPICS.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.snippet.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="topic-column">
      <div className="search-box-header">
        <div className="search-input-wrapper">
          <Search size={15} style={{ position: 'absolute', left: 10, color: '#94A3B8' }} />
          <input
            type="text"
            className="search-input"
            placeholder="Search policy topic..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="topic-list">
        {filtered.map((item) => {
          const isActive = item.id === selectedTopicId;
          return (
            <div
              key={item.id}
              className={`topic-card ${isActive ? 'active' : ''}`}
              onClick={() => onSelectTopic(item)}
            >
              <img src={item.avatar} alt={item.title} className="topic-avatar" />
              <div className="topic-info">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div className="topic-title">{item.title}</div>
                  <span style={{ fontSize: '0.68rem', color: '#94A3B8' }}>{item.time}</span>
                </div>
                <div className="topic-snippet">{item.snippet}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
