import React from 'react';
import { Info, ShieldCheck } from 'lucide-react';

export default function RightInfoPanel() {
  return (
    <div className="info-column">
      <div className="profile-card">
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #3B5998 0%, #2563EB 100%)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '0.75rem',
            boxShadow: '0 4px 14px rgba(59, 89, 152, 0.25)',
          }}
        >
          <ShieldCheck size={32} />
        </div>

        <div className="profile-name">Affine HR Assistant</div>
        <div className="profile-location">Offshore Policy AI Bot (India)</div>
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
          <span style={{ fontSize: '0.72rem', background: '#EBF1FF', color: '#3B5998', padding: '0.25rem 0.65rem', borderRadius: '12px', fontWeight: 700 }}>
            Ver 3.0 FY24
          </span>
          <span style={{ fontSize: '0.72rem', background: '#DCFCE7', color: '#166534', padding: '0.25rem 0.65rem', borderRadius: '12px', fontWeight: 700 }}>
            Llama-3.3-70B
          </span>
        </div>
      </div>

      <div>
        <div className="info-section-title">
          <Info size={14} /> POLICY INFORMATION
        </div>
        <div className="info-item-row">
          <span style={{ color: '#64748B' }}>Document Owner:</span>
          <strong style={{ color: '#1E293B' }}>Human Resources</strong>
        </div>
        <div className="info-item-row">
          <span style={{ color: '#64748B' }}>Target Audience:</span>
          <strong style={{ color: '#1E293B' }}>FTEs & Interns</strong>
        </div>
        <div className="info-item-row">
          <span style={{ color: '#64748B' }}>Effective Date:</span>
          <strong style={{ color: '#1E293B' }}>01-Apr-2023</strong>
        </div>
        <div className="info-item-row">
          <span style={{ color: '#64748B' }}>HR Support Mail:</span>
          <strong style={{ color: '#3B5998' }}>hr@affine.ai</strong>
        </div>
      </div>
    </div>
  );
}
