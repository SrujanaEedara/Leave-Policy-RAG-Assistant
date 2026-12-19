import React from 'react';
import { ShieldCheck, Cpu, Database } from 'lucide-react';

export default function Navbar({ healthData }) {
  return (
    <header className="navbar">
      <div className="nav-brand">
        <div className="brand-icon-box">
          <ShieldCheck size={20} />
        </div>
        <div>
          <div className="brand-name">Affine Leave Policy RAG</div>
          <div style={{ fontSize: '0.72rem', color: '#A1A1AA' }}>
            Enterprise HR Intelligence Portal
          </div>
        </div>
      </div>

      <div className="nav-badges">
        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.78rem', color: '#A1A1AA' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Cpu size={13} color="#A1A1AA" /> Model: <strong style={{ color: '#FAFAFA' }}>Llama-3.3-70B</strong>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Database size={13} color="#A1A1AA" /> Vector DB: <strong style={{ color: '#FAFAFA' }}>ChromaDB</strong>
          </span>
        </div>

        <div className="status-tag">
          <div className="status-dot"></div>
          FastAPI Connected
        </div>
      </div>
    </header>
  );
}
