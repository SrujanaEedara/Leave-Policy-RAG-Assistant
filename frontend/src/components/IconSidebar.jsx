import React from 'react';
import { Home, Edit3, Users, MessageSquare, FileText, Settings, BarChart2 } from 'lucide-react';

export default function IconSidebar({ activeView, setActiveView }) {
  return (
    <div className="icon-rail">
      <div
        className={`rail-icon ${activeView === 'chat' ? 'active' : ''}`}
        onClick={() => setActiveView('chat')}
        title="Chat Workspace"
      >
        <MessageSquare size={20} />
      </div>

      <div
        className={`rail-icon ${activeView === 'optimization' ? 'active' : ''}`}
        onClick={() => setActiveView('optimization')}
        title="Retrieval Optimization Matrix"
      >
        <BarChart2 size={20} />
      </div>

      <div
        className={`rail-icon ${activeView === 'evaluation' ? 'active' : ''}`}
        onClick={() => setActiveView('evaluation')}
        title="RAG Metric Evaluation"
      >
        <FileText size={20} />
      </div>

      <div
        className={`rail-icon ${activeView === 'document' ? 'active' : ''}`}
        onClick={() => setActiveView('document')}
        title="Policy Document Explorer"
      >
        <Edit3 size={20} />
      </div>

      <div className="rail-icon" style={{ marginTop: 'auto' }} title="Settings">
        <Settings size={20} />
      </div>
    </div>
  );
}
